'use strict';
// Run from the repo root: node --test   (or: node --test scripts/guard-timescale.test.js)

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');

const guard = require('./guard-timescale.js');

const SCRIPT = path.join(__dirname, 'guard-timescale.js');

const write = (filePath, content) => ({ tool_name: 'Write', tool_input: { file_path: filePath, content } });
const edit = (filePath, newString) => ({
  tool_name: 'Edit',
  tool_input: { file_path: filePath, old_string: 'x', new_string: newString },
});
const code = (payload, env = {}) => guard.check(payload, env).code;

test('blocks Godot GDScript Engine.time_scale', () => {
  assert.equal(code(write('res/player/melee.gd', 'func hit():\n\tEngine.time_scale = 0.05\n')), 2);
});

test('blocks Godot setter and C# property', () => {
  assert.equal(code(edit('src/Hit.gd', 'Engine.set_time_scale(0.1)')), 2);
  assert.equal(code(edit('src/Hit.cs', 'Engine.TimeScale = 0.1;')), 2);
});

test('blocks Unity Time.timeScale, including compound assignment', () => {
  assert.equal(code(edit('Assets/Scripts/Sword.cs', '    Time.timeScale = 0f;')), 2);
  assert.equal(code(edit('Assets/Scripts/Sword.cs', 'Time.timeScale *= 0.5f;')), 2);
});

test('blocks Unreal global time dilation', () => {
  assert.equal(code(edit('Source/Game/Weapon.cpp', 'UGameplayStatics::SetGlobalTimeDilation(GetWorld(), 0.1f);')), 2);
  assert.equal(code(edit('Source/Game/Weapon.cpp', 'GetWorldSettings()->SetTimeDilation(0.2f);')), 2);
});

test('blocks Phaser global time scales', () => {
  assert.equal(code(edit('src/scenes/Game.ts', 'this.time.timeScale = 0.2;')), 2);
  assert.equal(code(edit('src/scenes/Game.js', 'this.physics.world.timeScale = 3;')), 2);
  assert.equal(code(edit('src/scenes/Game.js', 'this.tweens.timeScale = 0.5;')), 2);
});

test('blocks Bevy virtual time speed', () => {
  assert.equal(code(edit('src/combat.rs', 'time.set_relative_speed(0.1);')), 2);
});

test('handles Windows backslash paths', () => {
  assert.equal(code(edit('C:\\Games\\my.proj\\Assets\\Hit.cs', 'Time.timeScale = 0;')), 2);
  assert.equal(code(edit('C:\\Games\\Assets\\UI\\PauseMenu.cs', 'Time.timeScale = 0;')), 0);
});

test('also reads an edits[] array if a tool sends one', () => {
  const payload = { tool_name: 'MultiEdit', tool_input: { file_path: 'Assets/Hit.cs',
    edits: [{ new_string: 'var a = 1;' }, { new_string: 'Time.timeScale = 0;' }] } };
  assert.equal(code(payload), 2);
});

test('block message explains local hitstop and the escape hatches', () => {
  const { code: rc, message } = guard.check(edit('Assets/Hit.cs', 'Time.timeScale = 0;'), {});
  assert.equal(rc, 2);
  for (const s of ['local hitstop', 'feel-ok', 'GAME_FEEL_ALLOW_TIMESCALE', 'Assets/Hit.cs']) {
    assert.ok(message.includes(s), `message should mention ${s}`);
  }
});

test('allows killcam, replay, pause and menu paths', () => {
  for (const p of ['Assets/UI/PauseMenu.cs', 'src/killcam/KillCam.gd', 'game/kill_cam.gd',
    'Source/Replay/ReplayDirector.cpp', 'scenes/main_menu.gd']) {
    assert.equal(code(edit(p, 'Time.timeScale = 0;')), 0, p);
  }
});

test('allows lines with a feel-ok marker, and only those lines', () => {
  assert.equal(code(edit('Assets/Boss.cs', 'Time.timeScale = 0.3f; // feel-ok single-player finisher')), 0);
  assert.equal(code(edit('game/boss.gd', 'Engine.time_scale = 0.3  # feel-ok')), 0);
  assert.equal(code(write('Assets/Boss.cs', 'Time.timeScale = 0.3f; // feel-ok\nTime.timeScale = 0f;\n')), 2);
});

test('allows reads, comparisons and comment lines', () => {
  const text = 'if (Time.timeScale == 0f) return;\nif (Time.timeScale != 1f) Log();\n'
    + 'float s = Time.timeScale;\nvar e = Engine.time_scale\n'
    + '// never do Time.timeScale = 0 here\n# Engine.time_scale = 0 is banned\n';
  assert.equal(code(write('Assets/Hud.cs', text)), 0);
});

test('allows local hitstop code', () => {
  assert.equal(code(write('Assets/Hit.cs', 'animator.speed = 0f;\nhitstopTimer = 0.06f;\n')), 0);
  assert.equal(code(write('game/hit.gd', 'anim_player.speed_scale = 0.0\n')), 0);
});

test('ignores non-code files and other tools', () => {
  assert.equal(code(write('docs/feel.md', 'Do not write Time.timeScale = 0;')), 0);
  assert.equal(code(write('config.json', '{"x": "Engine.time_scale = 0"}')), 0);
  assert.equal(code({ tool_name: 'Bash', tool_input: { command: 'echo Time.timeScale = 0' } }), 0);
});

test('env var opt-out', () => {
  const payload = edit('Assets/Hit.cs', 'Time.timeScale = 0;');
  assert.equal(code(payload, { GAME_FEEL_ALLOW_TIMESCALE: '1' }), 0);
  assert.equal(code(payload, { GAME_FEEL_ALLOW_TIMESCALE: '0' }), 2);
});

test('missing fields never block', () => {
  assert.equal(code({}), 0);
  assert.equal(code(null), 0);
  assert.equal(code({ tool_name: 'Edit' }), 0);
  assert.equal(code({ tool_name: 'Edit', tool_input: { file_path: 'a.cs' } }), 0);
});

function runScript(stdin, extraEnv = {}) {
  const env = { ...process.env, ...extraEnv };
  if (!(guard.ENV_OPT_OUT in extraEnv)) delete env[guard.ENV_OPT_OUT];
  return spawnSync(process.execPath, [SCRIPT], { input: stdin, encoding: 'utf8', env, timeout: 30000 });
}

test('end to end: blocks with exit 2 and stderr', () => {
  const r = runScript(JSON.stringify(edit('Assets/Hit.cs', 'Time.timeScale = 0;')));
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Blocked/);
});

test('end to end: allows with exit 0 and no output', () => {
  const r = runScript(JSON.stringify(edit('Assets/Hit.cs', 'animator.speed = 0f;')));
  assert.equal(r.status, 0);
  assert.equal(r.stderr, '');
});

test('end to end: env opt-out', () => {
  const r = runScript(JSON.stringify(edit('Assets/Hit.cs', 'Time.timeScale = 0;')), { GAME_FEEL_ALLOW_TIMESCALE: '1' });
  assert.equal(r.status, 0);
});

test('end to end: malformed and empty input are allowed', () => {
  assert.equal(runScript('not json').status, 0);
  assert.equal(runScript('').status, 0);
});

test('hooks.json points at this script', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'hooks', 'hooks.json'), 'utf8'));
  const entry = data.hooks.PreToolUse[0];
  assert.equal(entry.matcher, 'Edit|Write');
  assert.equal(entry.hooks[0].type, 'command');
  assert.ok(entry.hooks[0].command.includes('${CLAUDE_PLUGIN_ROOT}/scripts/guard-timescale.js'));
});
