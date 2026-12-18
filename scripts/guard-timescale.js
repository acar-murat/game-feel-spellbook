#!/usr/bin/env node
/*
 * PreToolUse guard: block global time-scale changes in gameplay code.
 *
 * When asked for hitstop or slow motion, coding agents often reach for the
 * engine's global clock (Engine.time_scale, Time.timeScale,
 * SetGlobalTimeDilation, ...). In a multiplayer game that freezes or slows the
 * whole simulation for one client, which desyncs it from the server; even in
 * single-player it stalls timers, audio and UI that should keep running.
 *
 * Reads the Claude Code hook payload (JSON) from stdin, looks at the text an
 * Edit or Write call is about to write, and exits with code 2 (block, message
 * on stderr) when it finds a global time-scale write outside an allowed place.
 *
 * Allowed:
 *   - files whose path contains killcam, replay, pause or menu
 *   - lines with a "feel-ok" marker comment (// feel-ok, # feel-ok, -- feel-ok)
 *   - comment lines, comparisons and plain reads (Time.timeScale == 0)
 *   - non-code files (Markdown, JSON, YAML, ...)
 *   - everything, when GAME_FEEL_ALLOW_TIMESCALE=1 is set
 *
 * No dependencies.
 */
'use strict';

// Assignment operators: =, +=, -=, *=, /= but not ==.
const ASSIGN = String.raw`\s*[-+*/]?=(?!=)`;

const PATTERNS = [
  ['Godot Engine.time_scale', new RegExp(String.raw`\bEngine\s*\.\s*time_scale` + ASSIGN)],
  ['Godot Engine.set_time_scale()', /\bEngine\s*\.\s*set_time_scale\s*\(/],
  ['Godot C# Engine.TimeScale', new RegExp(String.raw`\bEngine\s*\.\s*TimeScale` + ASSIGN)],
  ['Unity Time.timeScale / Phaser time.timeScale', new RegExp(String.raw`\b[Tt]ime\s*\.\s*timeScale` + ASSIGN)],
  ['Phaser physics world timeScale', new RegExp(String.raw`\bworld\s*\.\s*timeScale` + ASSIGN)],
  ['Phaser tweens/anims global time scale',
    new RegExp(String.raw`\b(?:tweens|anims)\s*\.\s*(?:timeScale|globalTimeScale)` + ASSIGN)],
  ['Unreal SetGlobalTimeDilation()', /\bSetGlobalTimeDilation\s*\(/],
  ['Unreal WorldSettings time dilation',
    new RegExp(String.raw`WorldSettings\s*(?:\(\s*\))?\s*->\s*(?:TimeDilation` + ASSIGN + String.raw`|SetTimeDilation\s*\()`)],
  ['Bevy Time<Virtual> set_relative_speed()', /\bset_relative_speed\s*\(/],
];

const ALLOWED_PATH = /kill[-_]?cam|replay|pause|menu/i;
const MARKER = /(?:\/\/|#|--)\s*feel-ok\b/i;
const COMMENT_START = ['//', '#', '--', '/*', '*'];

const CODE_EXTENSIONS = new Set([
  '.gd', '.cs', '.c', '.cc', '.cpp', '.cxx', '.h', '.hh', '.hpp', '.hxx',
  '.inl', '.js', '.mjs', '.cjs', '.ts', '.mts', '.cts', '.jsx', '.tsx',
  '.lua', '.luau', '.py', '.hx', '.rs', '.go', '.java', '.kt', '.kts',
  '.swift', '.m', '.mm', '.dart', '.vue', '.svelte',
]);

const ENV_OPT_OUT = 'GAME_FEEL_ALLOW_TIMESCALE';

const ADVICE = `Blocked: this edit changes the engine's GLOBAL time scale in gameplay code.

Why: a global clock change pauses or slows everything for this client
(physics, timers, network ticks, audio, UI). In multiplayer it desyncs the
client from the server; in single-player it still stalls things that should
keep running. It is the usual wrong way to build hitstop or slow motion.

Do this instead (local hitstop):
  * Freeze only the attacker and the victim for a few frames
    (e.g. 3-6 frames / 40-100 ms): pause their animation players or set a
    per-entity time multiplier, then restore it with a real-time timer.
  * Keep the simulation, input and network tick running at normal speed.
  * In multiplayer, treat hitstop, shake and flashes as local, cosmetic
    feedback that never changes authoritative state.

Allowed places: files whose path contains killcam, replay, pause or menu.
If this line really must touch the global clock, add a "feel-ok" marker
comment on that line (// feel-ok or # feel-ok), or set
GAME_FEEL_ALLOW_TIMESCALE=1 to turn this guard off.
`;

/** All text the tool call is about to write. */
function collectNewText(toolInput) {
  const parts = [];
  for (const key of ['content', 'new_string']) {
    if (typeof toolInput[key] === 'string') parts.push(toolInput[key]);
  }
  if (Array.isArray(toolInput.edits)) {
    for (const e of toolInput.edits) {
      if (e && typeof e.new_string === 'string') parts.push(e.new_string);
    }
  }
  return parts.join('\n');
}

function normalisePath(p) {
  return String(p || '').replace(/\\/g, '/');
}

function isCodeFile(p) {
  const base = normalisePath(p).split('/').pop();
  const dot = base.lastIndexOf('.');
  return dot > 0 && CODE_EXTENSIONS.has(base.slice(dot).toLowerCase());
}

/** [{line, label, code}] for each offending line. */
function findViolations(text) {
  const hits = [];
  text.split(/\r?\n/).forEach((line, i) => {
    const stripped = line.trim();
    if (!stripped || COMMENT_START.some((c) => stripped.startsWith(c))) return;
    if (MARKER.test(line)) return;
    for (const [label, re] of PATTERNS) {
      if (re.test(line)) {
        hits.push({ line: i + 1, label, code: stripped });
        break;
      }
    }
  });
  return hits;
}

/** Decide on one hook payload. Returns {code, message}. */
function check(payload, env = process.env) {
  const ok = { code: 0, message: '' };
  if (['1', 'true', 'yes'].includes(String(env[ENV_OPT_OUT] || '').trim().toLowerCase())) return ok;
  if (!payload || typeof payload !== 'object') return ok;
  if (!['Edit', 'Write', 'MultiEdit'].includes(payload.tool_name)) return ok;
  const toolInput = payload.tool_input;
  if (!toolInput || typeof toolInput !== 'object') return ok;
  const filePath = String(toolInput.file_path || '');
  const norm = normalisePath(filePath);
  if (!norm || !isCodeFile(norm) || ALLOWED_PATH.test(norm)) return ok;
  const hits = findViolations(collectNewText(toolInput));
  if (hits.length === 0) return ok;
  const lines = hits.map((h) => `  ${filePath} (new text line ${h.line}): ${h.code}   [${h.label}]`);
  return { code: 2, message: `${ADVICE}\nFound:\n${lines.join('\n')}\n` };
}

function main() {
  let raw = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => { raw += chunk; });
  process.stdin.on('end', () => {
    let payload = {};
    try {
      payload = raw.trim() ? JSON.parse(raw) : {};
    } catch {
      process.exit(0); // never break the session on a malformed payload
    }
    const { code, message } = check(payload);
    if (message) process.stderr.write(message);
    process.exit(code);
  });
}

module.exports = { check, findViolations, collectNewText, isCodeFile, ENV_OPT_OUT };

if (require.main === module) main();
