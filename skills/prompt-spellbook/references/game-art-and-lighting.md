# Game art, lighting and rendering vocabulary

Definitions in plain words, with typical values and engine names. Values are starting points unless
a source is given. Always name the lighting path **per platform**: what runs on a high-end PC will not
run on a phone.

## Lighting

| Term | What it is | Typical values / notes | Engine names |
|---|---|---|---|
| Direct lighting | Light that travels straight from a light source to a surface | One dominant key light keeps scenes readable | all |
| Global illumination (GI) | Indirect light: light that bounces off surfaces and lights other surfaces (red wall tints the floor) | The single biggest "realism" lever; choose baked, probe-based or real-time | Lumen (UE), SDFGI / VoxelGI / LightmapGI (Godot), APV / lightmaps (Unity) |
| Baked GI / lightmaps | GI precomputed offline into textures for static geometry | Cheapest at runtime, highest quality; no moving lights or geometry. Texel density 5–20 per metre (*start*) | Lightmass / GPU Lightmass (UE), LightmapGI (Godot), Progressive Lightmapper (Unity) |
| Real-time GI | GI computed every frame, reacts to moving lights and objects | Expensive; PC/console high tiers | Lumen (UE), SDFGI (Godot Forward+), SSGI / RTGI |
| Light probes | Points that store incoming light so dynamic objects can be lit by baked GI | Place denser where light changes (doorways, under trees) | Light Probe Groups / Adaptive Probe Volumes (Unity), volumetric lightmap (UE), LightmapGI probes (Godot) |
| Irradiance volume | A 3D grid of probes covering a space | Grid spacing 1–4 m (*start*) | APV (Unity), DDGI implementations |
| DDGI | Dynamic diffuse GI: probe grid updated in real time with ray tracing | Mid-cost real-time GI | RTXGI, custom |
| Reflection probes | Captured cubemaps for reflections on shiny surfaces | One per room or zone; box projection indoors | all |
| Screen-space reflections (SSR) | Reflections from what is already on screen | Cheap, but disappears at screen edges | all |
| Ray-traced reflections / shadows | Physically traced; accurate but costly | High-end PC only | UE, Unity HDRP |
| Shadow cascades (CSM) | Directional-light shadows split into distance bands for sharpness near the camera | 2–4 cascades; mobile 1–2 | all |
| Contact shadows | Short screen-space shadows that ground objects where they touch | Big grounding win for small cost | UE, Godot, Unity HDRP |
| Colour temperature | Light colour in kelvin | Candle 1900 K, tungsten 3200 K, noon sun 5500 K, overcast 6500–7500 K | all |
| Three-point lighting | Key, fill and rim lights | Rim light separates characters from background | all |
| Volumetric fog / god rays | Light scattering in air, visible shafts | Use sparingly; costly on mobile | all |
| Light cookie / gobo | A texture mask projected by a light (window frames, leaves) | Cheap way to add detail | all |
| Emissive | Surfaces that glow by themselves | Needs bloom (HDR) to read as bright | all |

## Materials and surfaces

| Term | What it is | Typical values / notes |
|---|---|---|
| PBR | Physically based rendering: materials described by measurable properties so they react plausibly to any light | Metallic/roughness workflow is the common standard |
| Albedo / base colour | Surface colour with no lighting baked in | Keep in roughly 30–240 sRGB; no pure black or pure white |
| Metallic | Metal (1) or not (0); rarely in between | Use 0 or 1; blend only at transitions like rust |
| Roughness | Micro-surface roughness: 0 mirror, 1 matte | Variation in roughness maps sells realism more than colour detail |
| Normal map | Texture that fakes small surface detail by bending lighting | Watch green-channel convention (DirectX vs OpenGL) |
| Ambient occlusion (AO) map | Baked darkening in crevices | Multiply into indirect light only |
| Height / parallax / displacement | Real or faked depth from a height map | Parallax occlusion for close-up ground; tessellation is costly |
| Subsurface scattering (SSS) | Light passing under the surface (skin, wax, leaves) | Essential for believable skin |
| Texel density | Texture pixels per metre of surface | Keep consistent across assets (for example 512 px/m mid-range) |
| Trim sheets / atlases | Shared textures reused across many meshes | Fewer materials, fewer draw calls |
| Decals | Projected textures for dirt, cracks, signage | Break up tiling |
| Triplanar mapping | Projects textures from three axes, no UVs needed | Terrain, rocks |

## Post-processing and colour

| Term | What it is | Typical values / notes |
|---|---|---|
| HDR rendering | Computing light in high dynamic range before mapping to the screen | Needed for bloom and tonemapping to work |
| Tonemapping | Compresses HDR values to displayable range | ACES or AgX filmic for natural; neutral for stylised. Never "none" with bright lights |
| Exposure / eye adaptation | Overall brightness; auto-exposure adapts to scene | Clamp min/max so interiors do not blow out |
| Colour grading / LUT | Global colour adjustments, often via a lookup table | Grade after tonemapping; keep skin tones natural |
| Bloom | Glow around bright pixels | Threshold above 1.0 so only true highlights glow; low intensity |
| SSAO / GTAO | Screen-space ambient occlusion: darkens contact areas in real time | Radius 0.3–1 m (*start*); halos mean radius too big |
| Depth of field | Blur outside the focus distance | Cutscenes and photo modes; usually off in gameplay |
| Motion blur | Blur from camera or object motion | Option; many players disable it |
| Vignette | Darkened edges | Subtle (0.2–0.3) or none |
| Chromatic aberration / film grain / lens dirt | Simulated lens flaws | Easy to overdo; signal "cheap cinematic" when heavy |
| Anti-aliasing | Smoothing jagged edges: MSAA, FXAA, SMAA, TAA, DLSS/FSR/XeSS | TAA or an upscaler for modern deferred renderers; FXAA on low end |
| Upscaling | Render at lower resolution, reconstruct to output | DLSS, FSR, XeSS, TSR (UE) |

## Performance and LOD

| Term | What it is | Typical values / notes |
|---|---|---|
| LOD (level of detail) | Lower-poly versions of a mesh swapped in with distance | 3–4 levels, each about 50 % of the previous triangle count (*start*) |
| HLOD / impostors | Merged or billboard stand-ins for distant groups | Forests, cities |
| Nanite / virtualised geometry | UE5's automatic fine-grained LOD | Not for skinned meshes on all versions; check platform support |
| Occlusion culling | Skipping objects hidden behind others | Bake or GPU-driven |
| Frustum culling | Skipping objects outside the camera view | Automatic in engines |
| Draw calls / batching / instancing | Number of render submissions; combining identical meshes | GPU instancing for grass, rocks, crowds |
| Overdraw | Pixels shaded several times (transparent particles) | Main mobile killer; keep particles small and few |
| Frame budget | Time per frame | 16.6 ms at 60 fps, 33.3 ms at 30 fps, 8.3 ms at 120 fps |
| Quality tiers / graceful degradation | Settings presets that drop expensive features first | Drop GI, SSR, volumetrics, shadows distance, particle counts, in that order (*start*) |
| Texture streaming / mipmaps | Loading lower-resolution versions at distance | Always generate mipmaps for 3D textures |

## Art direction and composition

| Term | What it is | Use it to say |
|---|---|---|
| Value structure | Distribution of light and dark, independent of colour | "Squint test: player, enemies and path must read in greyscale" |
| Silhouette readability | Characters and props recognisable from outline alone | "Each enemy type distinct in silhouette at 20 m" |
| Shape language | Round = friendly, square = sturdy, triangle = dangerous | "Enemies use sharp triangular shapes" |
| Colour script | Planned palette shifts across a level or story | "Warm palette at start, cold and desaturated in the final area" |
| Atmospheric perspective | Distant things lighter, less saturated, bluer | Height fog, distance fog |
| Leading lines / landmarks | Geometry and light that guide the eye | "Light the goal door brightest; a tall landmark visible from the start" |
| Stylised vs realistic | Deliberate simplification vs photographic fidelity | Name the reference game, not just the word |
| Toon / cel shading | Banded lighting with hard steps, often outlines | Number of bands (2–3), outline width in px |
| Rim light / fresnel | Edge highlight that separates objects from background | Characters against busy backgrounds |
| Palette | Limited set of colours | Give hex values or a palette image |

## The twelve-word realism ladder

"Make it realistic" tells an agent almost nothing. A reel by the creator
[ali.builds.things](https://www.instagram.com/reel/DhVKMwOzeMP/) (24 Dec 2026; not part of the xQc
streams) shows the alternative on a three.js desert racer built with Opus 5.6 and Blender: twelve
named techniques added one at a time to **one race, one camera and the same car**, so each word's
effect is visible on its own. The twelve words and the one-line effect each one is credited with:

| # | Technique | What it fixes (from the reel) | Starting values | three.js | Done when |
|---|---|---|---|---|---|
| 1 | Procedural noise | "Turns flat orange into sand" | 3–5 octaves of fBm (simplex or Perlin), lacunarity 2, gain 0.5; one large scale for dunes, one small for grain (*start*) | noise in the material shader (`onBeforeCompile`, or TSL `mx_noise_float`); or bake it in Blender | the ground reads as sand with no visible tiling at the race camera |
| 2 | Normal mapping | "Cuts cracks in the boulders" | tangent-space normal map baked from a high-poly sculpt; `normalScale` 0.5–1.5 (*start*) | `MeshStandardMaterial.normalMap`, `normalScale` | cracks catch light and shade as the sun moves, with no extra geometry |
| 3 | Roughness map | "Splits chrome from rust" | chrome: metalness 1, roughness 0.05–0.2; rust and paint: metalness 0, roughness 0.6–0.9 (*start*) | `roughnessMap` (green channel), `metalnessMap` (blue); pack AO, roughness, metalness into one ORM texture | chrome reflects the sky while rust stays matte on the same car |
| 4 | Ambient occlusion | "Darkens every gap" | baked AO in the texture for fixed creases; screen-space AO radius 0.3–1 m for contact (*start*) | `aoMap`, plus a post pass (`GTAOPass`, or the N8AO library) | wheel wells, grilles and rock seams darken; no halo around the car |
| 5 | Soft directional shadows | "Put the cars on the ground" | one sun; shadow map 2048²; tight shadow camera that follows the player; small negative bias and a normal bias to stop acne (*start*) | `renderer.shadowMap.type = PCFSoftShadowMap` (or `VSMShadowMap`), `light.shadow.mapSize`, `.radius`, `.bias`, `.normalBias` | cars cast soft-edged shadows that touch their tyres; no flicker or stripes |
| 6 | Subsurface scattering | "Lights the flag from behind" | for thin cloth and leaves, back-lit translucency: add light from behind scaled by thickness (*start*) | `MeshPhysicalMaterial` with `transmission` and a low `thickness`, or a custom translucency term | the flag glows warm when the sun is behind it |
| 7 | Planar reflection | "Gives you the race twice" | a mirrored second render of the scene for flat water; render it at half resolution (*start*) | `Reflector` (examples `objects/Reflector.js`), `textureWidth` / `textureHeight` | cars and cliffs reflect in the water, and the frame time stays in budget |
| 8 | Water caustics | "Ripple over the sunken rocks" | two caustic textures scrolling at different speeds and scales, projected onto surfaces below the waterline, fading with depth (*start*) | custom shader using world position below the water height, or a light cookie | moving light ripples on the rocks under water, none above it |
| 9 | Fresnel rim light | "Traces every spike" | rim = (1 − N·V)^p, p 2–5, coloured to match the sun or sky, low intensity (*start*) | custom term in the material (`onBeforeCompile` or TSL) | silhouettes of spikes and roll cages stand out against the cliffs |
| 10 | Volumetric fog | "Buries the cliffs in dust" | height fog thickest near the ground; density low enough that the next landmark stays visible (*start*) | built-in `Fog` / `FogExp2` is distance fog only; true volumetrics need a ray-marched pass; add god rays as a post effect | distant cliffs fade into warm dust; the track ahead stays readable |
| 11 | Emissive bloom | "Now it burns" | emissive intensity above 1 on exhaust flames only; bloom threshold ~1.0 so only true highlights glow, strength 0.3–1 (*start*) | `emissive`, `emissiveIntensity`, `UnrealBloomPass` (or selective bloom) | the nitro flames glow; the sand and the sky do not |
| 12 | ACES filmic tone mapping | "Balances it all" | ACES or AgX; exposure tuned to the sun, about 1.0 (*start*) | `renderer.toneMapping = THREE.ACESFilmicToneMapping` (or `AgXToneMapping`), `toneMappingExposure`; with `EffectComposer`, end on an `OutputPass` | no clipped white sky, no crushed black shadows, colours look natural |

How to use it:

- **Cast one word at a time, and keep the test fixed.** The reel's real lesson is the method: the same
  race, camera path and car for every step, so a change in the picture can only come from the new word.
  For an agent, that means a fixed seed, a recorded input replay or a fixed camera path, and a capture
  at the same moments after each step.
- **Order.** Surface detail first (1 to 3), then contact and occlusion (4, 5), then special light paths
  (6 to 9), then atmosphere and glow (10, 11). The reel adds tone mapping last for the reveal. In a real
  project, switch it on **first**, so every later step is judged under the final curve.
- **Only the words that fit the scene.** Water caustics and planar reflection need water; subsurface
  scattering needs cloth, leaves, skin or wax. A ladder for a night city would swap them for wet-road
  reflections and light cookies.
- **Watch the frame budget at every step.** Planar reflection renders the scene twice, and volumetric fog
  and AO are full-screen passes. On phones, use the "runs on phones" spell below instead.

## Ready-made spells

```text
"realistic outdoor":  baked GI + light probes; 1 sun 5000-5600 K; HDRI sky light; PBR materials with
                      roughness variation; ACES/AgX tonemapping; height fog; contact shadows.
"moody interior":     low key, one warm practical light 2700-3200 K, cool fill from windows 6500 K,
                      volumetric shafts through windows, strong value contrast, SSAO.
"clean stylised":     toon shading with 2 bands, 2 px outline, flat albedo palette of 8 hex colours,
                      no SSR, mild bloom, neutral tonemap.
"realistic desert racer" (the twelve-word ladder, one word per capture at a fixed race replay):
                      procedural noise sand; normal-mapped rocks; roughness map chrome vs rust; AO;
                      soft directional shadows; flag translucency; planar reflection and caustics in
                      the water; fresnel rim light; height fog; emissive bloom on the flames only;
                      ACES filmic tone mapping switched on first.
"runs on phones":     baked lighting only, 1-2 shadow cascades or blob shadows, no SSR/SSAO/volumetrics,
                      LODs on everything, particle overdraw budget, 30 or 60 fps cap per tier.
```
