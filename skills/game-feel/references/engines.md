# Engine snippets

Idiomatic, minimal implementations of the five most-requested techniques, per engine:

1. **Local hitstop on two actors**: pauses animation on the attacker and victim only; never global time.
2. **Trauma screen shake**: Eiserloh's model: `trauma` in 0–1, shake = trauma², smooth noise, decay.
3. **Hit flash**: short colour flash on the hit target, fading out.
4. **Coyote time + jump buffer** (plus variable jump and fall gravity).
5. **FOV kick**: quick widen, eased return.

Every value is a named constant so it can move into a tuning file. Values are starting points from
[techniques.md](techniques.md). Adapt names (input actions, node paths, module names) to the project.

Contents: [Godot 4](#godot-4-gdscript) · [Unity 6](#unity-6-c) · [Unreal Engine 5](#unreal-engine-5-c) ·
[Bevy](#bevy-rust) · [Web: three.js](#web-threejs) · [Web: Phaser 3](#web-phaser-3)

**Global time is off limits in gameplay code**: `Engine.time_scale`, `Time.timeScale`,
`UGameplayStatics::SetGlobalTimeDilation`, `Time<Virtual>::set_relative_speed`, Phaser
`this.time.timeScale` / `this.physics.world.timeScale`. Use them only in pause menus, killcams and
replays (mark such lines `feel-ok` for the plugin's guard hook).

---

## Godot 4 (GDScript)

### Local hitstop (autoload `HitStop`)

```gdscript
# hit_stop.gd: add as an autoload named HitStop.
# Pauses AnimationPlayer / AnimatedSprite2D / AnimatedSprite3D under the given actors.
# Physics, input and netcode keep running. Overlapping calls are reference-counted.
extends Node

func freeze(actors: Array[Node], duration: float) -> void:
	var frozen: Array[Node] = []
	for actor in actors:
		if not is_instance_valid(actor):
			continue
		for anim in actor.find_children("*", "", true, false):
			if anim is AnimationPlayer or anim is AnimatedSprite2D or anim is AnimatedSprite3D:
				var depth: int = anim.get_meta("hitstop_depth", 0)
				if depth == 0:
					anim.set_meta("hitstop_speed", anim.speed_scale)
					anim.speed_scale = 0.0
				anim.set_meta("hitstop_depth", depth + 1)
				frozen.append(anim)
		if actor.has_method("on_hitstop"):
			actor.on_hitstop(duration)  # optional: let the actor shake its sprite, etc.
	# process_always = true, ignore_time_scale = true: unaffected by pause menus and time scale.
	await get_tree().create_timer(duration, true, false, true).timeout
	for anim in frozen:
		if not is_instance_valid(anim):
			continue
		var depth: int = anim.get_meta("hitstop_depth", 1) - 1
		anim.set_meta("hitstop_depth", depth)
		if depth <= 0:
			anim.speed_scale = anim.get_meta("hitstop_speed", 1.0)
```

```gdscript
# On a confirmed hit (attacker and victim are Nodes):
const HITSTOP_LIGHT := 0.06
const HITSTOP_HEAVY := 0.10
HitStop.freeze([attacker, victim], HITSTOP_HEAVY if is_heavy else HITSTOP_LIGHT)
```

For `AnimationTree`, set its `active = false` for the duration instead (or scale a TimeScale node).
In single-player you may also skip the actors' movement while frozen (check a `hitstop_until`
timestamp in `_physics_process`). In online games keep movement running: freeze presentation only.

### Trauma screen shake (Camera2D)

```gdscript
# trauma_camera_2d.gd
extends Camera2D

@export var decay := 0.8                    # trauma lost per second
@export var max_offset := Vector2(20, 20)   # px at full trauma (Bevy example values)
@export var max_roll := 0.1745              # radians (10 degrees) at full trauma
@export var noise_speed := 20.0

var trauma := 0.0
var _time := 0.0
var _noise := FastNoiseLite.new()

func _ready() -> void:
	ignore_rotation = false
	_noise.noise_type = FastNoiseLite.TYPE_PERLIN
	_noise.seed = randi()

func add_trauma(amount: float) -> void:
	trauma = minf(trauma + amount, 1.0)

func _process(delta: float) -> void:
	trauma = maxf(trauma - decay * delta, 0.0)
	_time += delta * noise_speed
	var shake := trauma * trauma
	offset = Vector2(
		max_offset.x * shake * _noise.get_noise_2d(1.0, _time),
		max_offset.y * shake * _noise.get_noise_2d(2.0, _time))
	rotation = max_roll * shake * _noise.get_noise_2d(3.0, _time)
```

3D first person: put a `ShakePivot` Node3D between the head and the `Camera3D`, and set
`pivot.rotation = Vector3(pitch, yaw, roll) * max_angle * shake` with `max_angle` around 0.026 rad
(1.5 degrees) and no translation. Multiply by the player's shake setting (0–1).

### Hit flash (canvas_item shader + tween)

```glsl
// hit_flash.gdshader
shader_type canvas_item;
uniform float flash : hint_range(0.0, 1.0) = 0.0;
uniform vec4 flash_color : source_color = vec4(1.0);

void fragment() {
	COLOR.rgb = mix(COLOR.rgb, flash_color.rgb, flash);
}
```

```gdscript
# On the enemy. Enable "Local To Scene" on the ShaderMaterial so instances don't share it.
const FLASH_TIME := 0.08
var _flash_tween: Tween

func flash(color := Color.WHITE) -> void:
	var mat := $Sprite2D.material as ShaderMaterial
	mat.set_shader_parameter("flash_color", color)
	if _flash_tween:
		_flash_tween.kill()
	_flash_tween = create_tween()
	_flash_tween.tween_method(
		func(v: float): mat.set_shader_parameter("flash", v), 1.0, 0.0, FLASH_TIME)
```

3D: create one `ShaderMaterial` per character at spawn (not per hit) with an unshaded, additive
spatial shader (`render_mode unshaded, blend_add; ALBEDO = flash_color.rgb * flash;`), assign it to
`material_overlay` only while flashing, and set it back to `null` afterwards.

### Coyote time, jump buffer, variable jump (CharacterBody2D)

```gdscript
extends CharacterBody2D

const MAX_SPEED := 220.0
const ACCEL := 2000.0
const DECEL := 800.0            # Celeste-style ratio: accel = 2.5 x decel
const AIR_MULT := 0.65
const JUMP_VELOCITY := -420.0
const FALL_GRAVITY_MULT := 1.8
const JUMP_CUT := 0.5           # velocity kept when jump is released early
const COYOTE_TIME := 0.1        # Celeste JumpGraceTime
const JUMP_BUFFER := 0.12

var gravity: float = ProjectSettings.get_setting("physics/2d/default_gravity")
var _coyote := 0.0
var _buffer := 0.0

func _physics_process(delta: float) -> void:
	_coyote = COYOTE_TIME if is_on_floor() else _coyote - delta
	_buffer = JUMP_BUFFER if Input.is_action_just_pressed("jump") else _buffer - delta

	if not is_on_floor():
		velocity.y += gravity * (FALL_GRAVITY_MULT if velocity.y > 0.0 else 1.0) * delta

	if _buffer > 0.0 and _coyote > 0.0:
		velocity.y = JUMP_VELOCITY
		_buffer = 0.0
		_coyote = 0.0   # prevents a second coyote jump

	if Input.is_action_just_released("jump") and velocity.y < 0.0:
		velocity.y *= JUMP_CUT

	var dir := Input.get_axis("move_left", "move_right")
	var rate := ACCEL if dir != 0.0 else DECEL
	if not is_on_floor():
		rate *= AIR_MULT
	velocity.x = move_toward(velocity.x, dir * MAX_SPEED, rate * delta)
	move_and_slide()
```

### FOV kick (Camera3D)

```gdscript
extends Camera3D

@export var base_fov := 75.0       # read from the player's settings
const KICK_OUT_TIME := 0.05
const KICK_BACK_TIME := 0.25
var _kick: Tween

func fov_kick(amount_deg := 6.0) -> void:
	if _kick:
		_kick.kill()
	_kick = create_tween()
	_kick.tween_property(self, "fov", base_fov + amount_deg, KICK_OUT_TIME) \
		.set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_OUT)
	_kick.tween_property(self, "fov", base_fov, KICK_BACK_TIME) \
		.set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
```

---

## Unity 6 (C#)

### Local hitstop

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

/// Pauses Animators on the given actors only. Never touches Time.timeScale.
public class HitStop : MonoBehaviour
{
    public static HitStop Instance { get; private set; }

    readonly Dictionary<Animator, (int depth, float speed)> frozen = new();

    void Awake() => Instance = this;

    public void Freeze(float seconds, params Animator[] animators) =>
        StartCoroutine(FreezeRoutine(seconds, animators));

    IEnumerator FreezeRoutine(float seconds, Animator[] animators)
    {
        foreach (var a in animators)
        {
            if (!a) continue;
            if (frozen.TryGetValue(a, out var s)) frozen[a] = (s.depth + 1, s.speed);
            else { frozen[a] = (1, a.speed); a.speed = 0f; }
        }

        yield return new WaitForSecondsRealtime(seconds);

        foreach (var a in animators)
        {
            if (!a || !frozen.TryGetValue(a, out var s)) continue;
            if (s.depth <= 1) { a.speed = s.speed; frozen.Remove(a); }
            else frozen[a] = (s.depth - 1, s.speed);
        }
    }
}

// Usage on a confirmed hit:
// HitStop.Instance.Freeze(isHeavy ? 0.10f : 0.06f, attackerAnimator, victimAnimator);
```

### Trauma screen shake

Put this on an empty child between the camera rig and the `Camera` (or use Cinemachine Impulse,
which is the built-in equivalent).

```csharp
using UnityEngine;

public class TraumaShake : MonoBehaviour
{
    [SerializeField] float decay = 0.8f;       // per second
    [SerializeField] float maxAngle = 10f;     // degrees at full trauma; ~1.5 for first person
    [SerializeField] float maxOffset = 0.3f;   // metres at full trauma; 0 for first person
    [SerializeField] float frequency = 20f;
    [Range(0, 1)] public float userScale = 1f; // settings slider

    float trauma, seed;

    void Awake() => seed = Random.value * 100f;

    public void AddTrauma(float amount) => trauma = Mathf.Clamp01(trauma + amount);

    void LateUpdate()
    {
        trauma = Mathf.Max(0f, trauma - decay * Time.deltaTime);
        float shake = trauma * trauma * userScale;
        float t = Time.time * frequency;

        transform.localRotation = Quaternion.Euler(
            maxAngle * shake * Noise(1f, t),
            maxAngle * shake * Noise(2f, t),
            maxAngle * shake * Noise(3f, t));
        transform.localPosition = new Vector3(Noise(4f, t), Noise(5f, t), 0f) * (maxOffset * shake);
    }

    float Noise(float channel, float t) => Mathf.PerlinNoise(seed + channel * 10f, t) * 2f - 1f;
}
```

### Hit flash (MaterialPropertyBlock)

Needs a shader (Shader Graph or HLSL) exposing `_FlashAmount` (float) and `_FlashColor` (color),
lerping the final colour toward `_FlashColor`. A property block avoids creating material copies.

```csharp
using System.Collections;
using UnityEngine;

public class HitFlash : MonoBehaviour
{
    static readonly int FlashAmount = Shader.PropertyToID("_FlashAmount");
    static readonly int FlashColor = Shader.PropertyToID("_FlashColor");

    [SerializeField] Renderer[] renderers;
    [SerializeField] float duration = 0.08f;

    MaterialPropertyBlock block;
    Coroutine running;

    void Awake() => block = new MaterialPropertyBlock();

    public void Flash(Color color)
    {
        if (running != null) StopCoroutine(running);
        running = StartCoroutine(FlashRoutine(color));
    }

    IEnumerator FlashRoutine(Color color)
    {
        for (float t = 0f; t < duration; t += Time.deltaTime)
        {
            Apply(1f - t / duration, color);
            yield return null;
        }
        Apply(0f, color);
        running = null;
    }

    void Apply(float amount, Color color)
    {
        foreach (var r in renderers)
        {
            r.GetPropertyBlock(block);
            block.SetFloat(FlashAmount, amount);
            block.SetColor(FlashColor, color);
            r.SetPropertyBlock(block);
        }
    }
}
```

### Coyote time and jump buffer (CharacterController + Input System)

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(CharacterController))]
public class FeelJump : MonoBehaviour
{
    [SerializeField] float jumpHeight = 2f;
    [SerializeField] float gravity = -25f;
    [SerializeField] float fallGravityMult = 1.8f;
    [SerializeField] float jumpCut = 0.5f;
    [SerializeField] float coyoteTime = 0.1f;   // Celeste JumpGraceTime
    [SerializeField] float jumpBuffer = 0.12f;

    CharacterController cc;
    InputAction jump;
    float verticalVelocity, coyote, buffer;

    void Awake()
    {
        cc = GetComponent<CharacterController>();
        jump = InputSystem.actions.FindAction("Jump"); // project-wide actions (Input System 1.8+)
    }

    void Update()
    {
        float dt = Time.deltaTime;

        if (cc.isGrounded)
        {
            coyote = coyoteTime;
            if (verticalVelocity < 0f) verticalVelocity = -2f; // keep grounded
        }
        else coyote -= dt;

        buffer = jump.WasPressedThisFrame() ? jumpBuffer : buffer - dt;

        if (buffer > 0f && coyote > 0f)
        {
            verticalVelocity = Mathf.Sqrt(jumpHeight * -2f * gravity);
            buffer = 0f;
            coyote = 0f;
        }

        if (jump.WasReleasedThisFrame() && verticalVelocity > 0f)
            verticalVelocity *= jumpCut;

        verticalVelocity += gravity * (verticalVelocity < 0f ? fallGravityMult : 1f) * dt;
        cc.Move(new Vector3(0f, verticalVelocity, 0f) * dt); // combine with horizontal movement
    }
}
```

### FOV kick

```csharp
using System.Collections;
using UnityEngine;

public class FovKick : MonoBehaviour
{
    [SerializeField] Camera cam;
    [SerializeField] float baseFov = 75f;     // from player settings
    [SerializeField] float outTime = 0.05f, backTime = 0.25f;
    Coroutine running;

    public void Kick(float amountDeg = 6f)
    {
        if (running != null) StopCoroutine(running);
        running = StartCoroutine(KickRoutine(amountDeg));
    }

    IEnumerator KickRoutine(float amount)
    {
        float start = cam.fieldOfView, peak = baseFov + amount;
        for (float t = 0f; t < outTime; t += Time.deltaTime)
        { cam.fieldOfView = Mathf.Lerp(start, peak, 1f - (1f - t / outTime) * (1f - t / outTime)); yield return null; }
        for (float t = 0f; t < backTime; t += Time.deltaTime)
        { float k = 1f - Mathf.Pow(1f - t / backTime, 3f); cam.fieldOfView = Mathf.Lerp(peak, baseFov, k); yield return null; }
        cam.fieldOfView = baseFov;
        running = null;
    }
}
```

With Cinemachine 3, write to `CinemachineCamera.Lens.FieldOfView` instead.

---

## Unreal Engine 5 (C++)

Replace `YOURGAME_API` with your module's API macro.

### Local hitstop (component on each actor)

```cpp
// HitStopComponent.h
#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "HitStopComponent.generated.h"

UCLASS(ClassGroup=(Feel), meta=(BlueprintSpawnableComponent))
class YOURGAME_API UHitStopComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    /** Pauses this actor's skeletal mesh animation only. Never global time dilation. */
    UFUNCTION(BlueprintCallable, Category="Feel")
    void Freeze(float Duration);

private:
    FTimerHandle RestoreHandle;
    float SavedRate = 1.f;
    bool bFrozen = false;
};
```

```cpp
// HitStopComponent.cpp
#include "HitStopComponent.h"
#include "Components/SkeletalMeshComponent.h"
#include "TimerManager.h"

void UHitStopComponent::Freeze(float Duration)
{
    USkeletalMeshComponent* Mesh = GetOwner()->FindComponentByClass<USkeletalMeshComponent>();
    if (!Mesh || Duration <= 0.f) return;

    if (!bFrozen)
    {
        SavedRate = Mesh->GlobalAnimRateScale;
        Mesh->GlobalAnimRateScale = 0.f;
        bFrozen = true;
    }

    TWeakObjectPtr<USkeletalMeshComponent> WeakMesh = Mesh;
    // Re-arming the same handle extends the freeze when hits overlap.
    GetWorld()->GetTimerManager().SetTimer(RestoreHandle,
        FTimerDelegate::CreateWeakLambda(this, [this, WeakMesh]()
        {
            if (WeakMesh.IsValid()) WeakMesh->GlobalAnimRateScale = SavedRate;
            bFrozen = false;
        }),
        Duration, false);
}

// On a confirmed hit, on each client, for presentation only:
// Attacker->FindComponentByClass<UHitStopComponent>()->Freeze(0.08f);
// Victim->FindComponentByClass<UHitStopComponent>()->Freeze(0.08f);
```

`AActor::CustomTimeDilation = 0` also freezes one actor, including its movement tick: fine in
single-player, but on a predicted pawn it desyncs client and server, so prefer the animation rate.

### Trauma screen shake (component driving a camera)

The engine's `UCameraShakeBase` with a Perlin noise pattern is the stock option; this component gives
the trauma model directly.

```cpp
// TraumaShakeComponent.h
#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "TraumaShakeComponent.generated.h"

class UCameraComponent;

UCLASS(ClassGroup=(Feel), meta=(BlueprintSpawnableComponent))
class YOURGAME_API UTraumaShakeComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UTraumaShakeComponent() { PrimaryComponentTick.bCanEverTick = true; }

    UFUNCTION(BlueprintCallable, Category="Feel")
    void AddTrauma(float Amount) { Trauma = FMath::Clamp(Trauma + Amount, 0.f, 1.f); }

    UPROPERTY(EditAnywhere, Category="Feel") float Decay = 0.8f;
    UPROPERTY(EditAnywhere, Category="Feel") float MaxAngle = 1.5f;  // degrees; first person
    UPROPERTY(EditAnywhere, Category="Feel") float Frequency = 20.f;
    UPROPERTY(EditAnywhere, Category="Feel") float UserScale = 1.f;  // settings slider

protected:
    virtual void BeginPlay() override;
    virtual void TickComponent(float DeltaTime, ELevelTick TickType,
                               FActorComponentTickFunction* ThisTickFunction) override;
private:
    UPROPERTY() TObjectPtr<UCameraComponent> Camera;
    FRotator BaseRotation;
    float Trauma = 0.f;
    float Time = 0.f;
};
```

```cpp
// TraumaShakeComponent.cpp
#include "TraumaShakeComponent.h"
#include "Camera/CameraComponent.h"

void UTraumaShakeComponent::BeginPlay()
{
    Super::BeginPlay();
    Camera = GetOwner()->FindComponentByClass<UCameraComponent>();
    if (Camera) BaseRotation = Camera->GetRelativeRotation();
}

void UTraumaShakeComponent::TickComponent(float DeltaTime, ELevelTick TickType,
                                          FActorComponentTickFunction* ThisTickFunction)
{
    Super::TickComponent(DeltaTime, TickType, ThisTickFunction);
    if (!Camera) return;

    Trauma = FMath::Max(0.f, Trauma - Decay * DeltaTime);
    Time += DeltaTime * Frequency;
    const float Shake = Trauma * Trauma * UserScale * MaxAngle;

    const FRotator Offset(
        Shake * FMath::PerlinNoise1D(Time + 11.f),   // pitch
        Shake * FMath::PerlinNoise1D(Time + 37.f),   // yaw
        Shake * FMath::PerlinNoise1D(Time + 73.f));  // roll
    Camera->SetRelativeRotation(BaseRotation + Offset);
}
```

If the camera uses `bUsePawnControlRotation`, apply the offset in a custom `APlayerCameraManager`
(`UpdateViewTarget`) instead, since relative rotation is overridden by control rotation.

### Hit flash (custom primitive data, no material instance per hit)

In the material, read Custom Primitive Data index 0 as `HitFlash` and lerp emissive or base colour
toward white by it. Then:

```cpp
// In a component with ticking enabled:
void UHitFlashComponent::Flash() { FlashRemaining = FlashDuration; } // FlashDuration = 0.08f

void UHitFlashComponent::TickComponent(float DeltaTime, ELevelTick TickType,
                                       FActorComponentTickFunction* ThisTickFunction)
{
    Super::TickComponent(DeltaTime, TickType, ThisTickFunction);
    if (FlashRemaining <= 0.f || !Mesh) return;
    FlashRemaining = FMath::Max(0.f, FlashRemaining - DeltaTime);
    Mesh->SetCustomPrimitiveDataFloat(0, FlashRemaining / FlashDuration);
}
```

### Coyote time and jump buffer (ACharacter subclass)

```cpp
// FeelCharacter.h (excerpt)
UCLASS()
class YOURGAME_API AFeelCharacter : public ACharacter
{
    GENERATED_BODY()
public:
    AFeelCharacter() { PrimaryActorTick.bCanEverTick = true; }
    virtual void Tick(float DeltaSeconds) override;
    virtual void Jump() override;
    virtual void Landed(const FHitResult& Hit) override;

protected:
    virtual bool CanJumpInternal_Implementation() const override;
    virtual void OnJumped_Implementation() override;

    UPROPERTY(EditAnywhere, Category="Feel") float CoyoteTime = 0.1f;
    UPROPERTY(EditAnywhere, Category="Feel") float JumpBufferTime = 0.12f;

private:
    double LastGroundedTime = -1000.0;
    double BufferedJumpTime = -1000.0;
    bool bJumpedSinceGrounded = false;
};
```

```cpp
// FeelCharacter.cpp (excerpt)
#include "FeelCharacter.h"
#include "GameFramework/CharacterMovementComponent.h"

void AFeelCharacter::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    if (GetCharacterMovement()->IsMovingOnGround())
    {
        LastGroundedTime = GetWorld()->GetTimeSeconds();
        bJumpedSinceGrounded = false;
    }
}

bool AFeelCharacter::CanJumpInternal_Implementation() const
{
    // ACharacter counts a jump started while falling as already used, so allow it explicitly
    // inside the grace window, but only if we have not jumped since leaving the ground.
    const bool bCoyote = GetCharacterMovement()->IsFalling() && !bJumpedSinceGrounded &&
        (GetWorld()->GetTimeSeconds() - LastGroundedTime) <= CoyoteTime;
    return bCoyote || Super::CanJumpInternal_Implementation();
}

void AFeelCharacter::OnJumped_Implementation()
{
    Super::OnJumped_Implementation();
    bJumpedSinceGrounded = true;
}

void AFeelCharacter::Jump()
{
    if (!CanJump()) BufferedJumpTime = GetWorld()->GetTimeSeconds();
    Super::Jump();
}

void AFeelCharacter::Landed(const FHitResult& Hit)
{
    Super::Landed(Hit);
    if (GetWorld()->GetTimeSeconds() - BufferedJumpTime <= JumpBufferTime)
    {
        BufferedJumpTime = -1000.0;
        StopJumping();   // reset state, then jump on the next movement update
        Jump();
    }
}
```

The character movement component runs on server and owning client; both track grounded time, so the
server accepts the same grace. Variable height: `JumpMaxHoldTime` (for example 0.2 s) on the
character. Fall gravity: raise `GravityScale` while `Velocity.Z < 0`.

### FOV kick

```cpp
// In the pawn or a camera component; call Kick(6.f) on dash.
void AFeelCharacter::Kick(float AmountDeg) { FovKick = FMath::Max(FovKick, AmountDeg); }

// In Tick:
FovKick = FMath::FInterpTo(FovKick, 0.f, DeltaSeconds, /*InterpSpeed*/ 8.f); // ~0.25 s return
Camera->SetFieldOfView(BaseFov + FovKick);
```

---

## Bevy (Rust)

Written for Bevy 0.16. In 0.17+ buffered events are called messages (`Message`, `MessageReader`);
rename accordingly.

### Local hitstop

```rust
use bevy::prelude::*;

#[derive(Event)]
pub struct HitEvent { pub attacker: Entity, pub victim: Entity, pub heavy: bool }

#[derive(Component)]
pub struct HitStop(pub Timer);

const HITSTOP_LIGHT: f32 = 0.06;
const HITSTOP_HEAVY: f32 = 0.10;

fn start_hitstop(mut commands: Commands, mut hits: EventReader<HitEvent>) {
    for hit in hits.read() {
        let secs = if hit.heavy { HITSTOP_HEAVY } else { HITSTOP_LIGHT };
        for e in [hit.attacker, hit.victim] {
            commands.entity(e).insert(HitStop(Timer::from_seconds(secs, TimerMode::Once)));
        }
    }
}

// Real time, so it is independent of any virtual-time changes.
fn tick_hitstop(mut commands: Commands, time: Res<Time<Real>>, mut q: Query<(Entity, &mut HitStop)>) {
    for (e, mut stop) in &mut q {
        if stop.0.tick(time.delta()).finished() {
            commands.entity(e).remove::<HitStop>();
        }
    }
}

// Presentation systems skip frozen entities. Movement and netcode systems do not filter.
fn animate_sprites(time: Res<Time>, mut q: Query<(&mut SpriteAnim, &mut Sprite), Without<HitStop>>) {
    for (mut anim, mut sprite) in &mut q {
        anim.advance(time.delta_secs(), &mut sprite); // your sprite-animation logic
    }
}

pub struct HitStopPlugin;
impl Plugin for HitStopPlugin {
    fn build(&self, app: &mut App) {
        app.add_event::<HitEvent>()
            .add_systems(Update, (start_hitstop, tick_hitstop, animate_sprites).chain());
    }
}
```

For 3D skeletal animation, call `AnimationPlayer::pause_all()` on insert and `resume_all()` on removal.

### Trauma screen shake (based on the official 2D example)

```rust
#[derive(Component, Default)]
pub struct Shake { pub trauma: f32, pub base: Option<Transform> }

impl Shake {
    pub fn add(&mut self, amount: f32) { self.trauma = (self.trauma + amount).min(1.0); }
}

const DECAY: f32 = 0.5;            // per second (Bevy example)
const MAX_OFFSET: f32 = 20.0;      // px
const MAX_ROLL: f32 = 0.1745;      // 10 degrees
const NOISE_SPEED: f32 = 20.0;

fn hash(n: f32) -> f32 { ((n * 127.1).sin() * 43_758.547).fract().abs() }
fn noise1(x: f32) -> f32 {
    let i = x.floor();
    let f = x - i;
    let u = f * f * (3.0 - 2.0 * f);
    (hash(i) + (hash(i + 1.0) - hash(i)) * u) * 2.0 - 1.0
}

fn shake_camera(time: Res<Time>, mut q: Query<(&mut Shake, &mut Transform), With<Camera2d>>) {
    let t = time.elapsed_secs() * NOISE_SPEED;
    for (mut shake, mut tf) in &mut q {
        // If a follow system moves the camera, have it write into `shake.base` instead.
        let base = *shake.base.get_or_insert(*tf);
        shake.trauma = (shake.trauma - DECAY * time.delta_secs()).max(0.0);
        let s = shake.trauma * shake.trauma;
        tf.translation = base.translation
            + Vec3::new(MAX_OFFSET * s * noise1(t + 11.0), MAX_OFFSET * s * noise1(t + 37.0), 0.0);
        tf.rotation = base.rotation * Quat::from_rotation_z(MAX_ROLL * s * noise1(t + 73.0));
    }
}
```

### Hit flash (3D, emissive pulse)

```rust
#[derive(Component)]
pub struct HitFlash(pub Timer);   // insert with Timer::from_seconds(0.08, TimerMode::Once)

// Each flashing entity needs its own material handle (clone the material once at spawn).
fn hit_flash(
    mut commands: Commands,
    time: Res<Time>,
    mut materials: ResMut<Assets<StandardMaterial>>,
    mut q: Query<(Entity, &mut HitFlash, &MeshMaterial3d<StandardMaterial>)>,
) {
    for (e, mut flash, mat) in &mut q {
        flash.0.tick(time.delta());
        let k = 1.0 - flash.0.fraction();               // 1 → 0
        if let Some(m) = materials.get_mut(&mat.0) {
            m.emissive = LinearRgba::WHITE * (k * 4.0);
        }
        if flash.0.finished() { commands.entity(e).remove::<HitFlash>(); }
    }
}
```

For 2D sprites, a white flash needs a small `Material2d` shader (sprite colour multiplies, so it can
tint but not whiten).

### Coyote time and jump buffer

```rust
#[derive(Component, Default)]
pub struct Jumper { pub velocity: Vec2, pub grounded: bool, coyote: f32, buffer: f32 }

const GRAVITY: f32 = -1800.0;
const FALL_MULT: f32 = 1.8;
const JUMP_SPEED: f32 = 620.0;
const JUMP_CUT: f32 = 0.5;
const COYOTE_TIME: f32 = 0.1;
const JUMP_BUFFER: f32 = 0.12;

fn jump(time: Res<Time>, keys: Res<ButtonInput<KeyCode>>, mut q: Query<&mut Jumper>) {
    let dt = time.delta_secs();
    for mut j in &mut q {
        // `grounded` is set by your collision system (or physics crate) before this runs.
        j.coyote = if j.grounded { COYOTE_TIME } else { j.coyote - dt };
        j.buffer = if keys.just_pressed(KeyCode::Space) { JUMP_BUFFER } else { j.buffer - dt };

        if j.buffer > 0.0 && j.coyote > 0.0 {
            j.velocity.y = JUMP_SPEED;
            j.buffer = 0.0;
            j.coyote = 0.0;
        }
        if keys.just_released(KeyCode::Space) && j.velocity.y > 0.0 {
            j.velocity.y *= JUMP_CUT;
        }
        let g = if j.velocity.y < 0.0 { GRAVITY * FALL_MULT } else { GRAVITY };
        if !j.grounded { j.velocity.y += g * dt; }
    }
}
```

### FOV kick

```rust
#[derive(Component)]
pub struct FovKick { pub base: f32, pub kick: f32 }   // radians

fn fov_kick(time: Res<Time>, mut q: Query<(&mut FovKick, &mut Projection), With<Camera3d>>) {
    for (mut k, mut proj) in &mut q {
        k.kick *= (-8.0 * time.delta_secs()).exp();     // frame-rate-independent decay
        if let Projection::Perspective(p) = proj.as_mut() {
            p.fov = k.base + k.kick;
        }
    }
}
// On dash: kick.kick = 6f32.to_radians();
```

---

## Web: three.js

```js
import * as THREE from 'three';

// --- Local hitstop: per-actor AnimationMixer time scale ---
export function hitstop(actors, ms) {
  for (const a of actors) {
    a.hitstopDepth = (a.hitstopDepth ?? 0) + 1;
    a.mixer.timeScale = 0;          // a.mixer is that actor's THREE.AnimationMixer
  }
  setTimeout(() => {
    for (const a of actors) {
      if (--a.hitstopDepth <= 0) a.mixer.timeScale = 1;
    }
  }, ms);
}
// hitstop([attacker, victim], heavy ? 100 : 60);

// --- Trauma shake applied after controls/follow each frame ---
const shake = { trauma: 0, decay: 0.8, maxAngle: THREE.MathUtils.degToRad(1.5), speed: 20, t: 0 };
const hash = (n) => Math.abs((Math.sin(n * 127.1) * 43758.5453) % 1);
const noise1 = (x) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return (hash(i) + (hash(i + 1) - hash(i)) * u) * 2 - 1;
};
export const addTrauma = (a) => { shake.trauma = Math.min(1, shake.trauma + a); };

function applyShake(camera, dt) {
  shake.trauma = Math.max(0, shake.trauma - shake.decay * dt);
  shake.t += dt * shake.speed;
  const s = shake.trauma * shake.trauma * shake.maxAngle;
  camera.rotation.x += s * noise1(shake.t + 11);
  camera.rotation.y += s * noise1(shake.t + 37);
  camera.rotation.z += s * noise1(shake.t + 73);
}

// --- Hit flash: emissive pulse (give each enemy its own material clone at spawn) ---
export function hitFlash(mesh, ms = 80) {
  mesh.userData.flashUntil = performance.now() + ms;
  mesh.userData.flashMs = ms;
}
function updateFlash(mesh) {
  const left = (mesh.userData.flashUntil ?? 0) - performance.now();
  const k = Math.max(0, left / (mesh.userData.flashMs ?? 1));
  mesh.material.emissive.setScalar(k);   // MeshStandardMaterial
}

// --- FOV kick with exponential return ---
const fov = { base: 75, kick: 0 };
export const fovKick = (deg = 6) => { fov.kick = Math.max(fov.kick, deg); };
function updateFov(camera, dt) {
  fov.kick *= Math.exp(-8 * dt);
  camera.fov = fov.base + fov.kick;
  camera.updateProjectionMatrix();
}

// --- Main loop: restore the un-shaken camera, update, then shake last ---
const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.1);
  camera.rotation.copy(baseRotation);    // baseRotation written by your controls/follow code
  for (const a of actors) a.mixer.update(dt);
  for (const e of enemies) updateFlash(e.mesh);
  updateFov(camera, dt);
  applyShake(camera, dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
```

### Coyote time and jump buffer (any JS game loop)

```js
const COYOTE = 0.1, BUFFER = 0.12, JUMP_SPEED = 9, GRAVITY = -25, FALL_MULT = 1.8, JUMP_CUT = 0.5;
const p = { vy: 0, grounded: false, coyote: 0, buffer: 0 };

function updateJump(dt, input) {          // input.pressed / input.released are per-frame edges
  p.coyote = p.grounded ? COYOTE : p.coyote - dt;
  p.buffer = input.pressed ? BUFFER : p.buffer - dt;
  if (p.buffer > 0 && p.coyote > 0) { p.vy = JUMP_SPEED; p.buffer = 0; p.coyote = 0; }
  if (input.released && p.vy > 0) p.vy *= JUMP_CUT;
  if (!p.grounded) p.vy += GRAVITY * (p.vy < 0 ? FALL_MULT : 1) * dt;
}
```

---

## Web: Phaser 3

```js
// --- Local hitstop: pause the two sprites only (Phaser 3.60+, Arcade Physics) ---
function hitstop(scene, sprites, ms) {
  for (const s of sprites) {
    s.anims.pause();
    s.setData('savedVelocity', s.body.velocity.clone());
    s.body.moves = false;              // single-player only; online, keep bodies moving
  }
  scene.time.delayedCall(ms, () => {
    for (const s of sprites) {
      if (!s.active) continue;
      s.anims.resume();
      s.body.moves = true;
      s.body.velocity.copy(s.getData('savedVelocity'));
    }
  });
}

// --- Hit flash ---
function hitFlash(scene, sprite, ms = 80, color = 0xffffff) {
  sprite.setTintFill(color);
  scene.time.delayedCall(ms, () => sprite.active && sprite.clearTint());
}

// --- Trauma shake on the main camera ---
class TraumaShake {
  constructor(camera, { decay = 0.8, maxOffset = 20, maxRoll = 0.1745 } = {}) {
    Object.assign(this, { camera, decay, maxOffset, maxRoll, trauma: 0, t: 0 });
  }
  add(a) { this.trauma = Math.min(1, this.trauma + a); }
  update(dt) {                         // call from scene.update with delta / 1000
    this.trauma = Math.max(0, this.trauma - this.decay * dt);
    this.t += dt * 20;
    const s = this.trauma * this.trauma;
    const n = (o) => Math.sin(this.t * 1.7 + o) * Math.cos(this.t * 1.3 + o * 2); // cheap smooth noise
    this.camera.setFollowOffset(this.maxOffset * s * n(1), this.maxOffset * s * n(2));
    this.camera.setRotation(this.maxRoll * s * n(3));
  }
}
// Built-in alternative for one-off hits: scene.cameras.main.shake(120, 0.005);

// --- Coyote time and jump buffer (Arcade Physics) ---
// in update(time, delta):
//   const dt = delta / 1000, onFloor = player.body.blocked.down;
//   coyote = onFloor ? 0.1 : coyote - dt;
//   buffer = Phaser.Input.Keyboard.JustDown(jumpKey) ? 0.12 : buffer - dt;
//   if (buffer > 0 && coyote > 0) { player.setVelocityY(-420); buffer = 0; coyote = 0; }
//   if (Phaser.Input.Keyboard.JustUp(jumpKey) && player.body.velocity.y < 0)
//     player.setVelocityY(player.body.velocity.y * 0.5);

// --- FOV kick equivalent in 2D: zoom punch ---
function zoomPunch(scene, amount = 0.05, ms = 250) {
  const cam = scene.cameras.main;
  cam.setZoom(1 + amount);
  scene.tweens.add({ targets: cam, zoom: 1, duration: ms, ease: 'Cubic.easeOut' });
}
```

`setFollowOffset` only applies when the camera follows a target (`cam.startFollow(player)`); for a
static camera, offset `scrollX` / `scrollY` from a stored base each frame instead.
