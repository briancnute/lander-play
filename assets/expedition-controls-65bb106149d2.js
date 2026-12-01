//#region apollo11/controls.ts
var APOLLO_CONTROL_TUNING = Object.freeze({
	stoppedMps: .08,
	hopChordSeconds: .12
});
function newApolloControls() {
	return {
		brakeWasDown: false,
		reverseEngaged: false,
		brakeTrick: false,
		leftWasDown: false,
		rightWasDown: false,
		leftDownAt: -Infinity,
		rightDownAt: -Infinity,
		hopConsumed: false
	};
}
function resetApolloControls(state) {
	Object.assign(state, newApolloControls());
}
/** Called on native edges and while polling. Context changes never create a
* fresh press: braking through a stop or landing with Shift held cannot reverse.
* A hop needs a new close-together chord, then BOTH arrows released to rearm. */
function routeApolloControls(state, b, c, time) {
	const directionHeld = b.left || b.right, freshBrake = b.brake && !state.brakeWasDown;
	if (!b.brake || b.gas || !c.grounded) state.reverseEngaged = false;
	if (freshBrake) state.reverseEngaged = c.grounded && !b.gas && c.speed <= APOLLO_CONTROL_TUNING.stoppedMps;
	if (!b.brake || c.grounded) state.brakeTrick = false;
	if (freshBrake && !c.grounded && directionHeld && (state.leftWasDown || state.rightWasDown)) state.brakeTrick = true;
	const freshAirBrake = freshBrake && !c.grounded && !state.brakeTrick && !b.trick && !b.reverse;
	const newLeft = b.left && !state.leftWasDown, newRight = b.right && !state.rightWasDown;
	if (newLeft) state.leftDownAt = time;
	if (newRight) state.rightDownAt = time;
	if (!directionHeld) state.hopConsumed = false;
	let hop = false;
	if (b.left && b.right && (newLeft || newRight) && !state.hopConsumed) {
		state.hopConsumed = true;
		hop = c.scooter && c.grounded && !b.brake && Math.abs(state.leftDownAt - state.rightDownAt) <= APOLLO_CONTROL_TUNING.hopChordSeconds;
	}
	state.brakeWasDown = b.brake;
	state.leftWasDown = b.left;
	state.rightWasDown = b.right;
	const reverse = !!b.reverse || state.reverseEngaged;
	const special = !!b.trick || !c.grounded && b.brake && state.brakeTrick;
	const airBrakeEligible = !c.grounded && !special && !reverse;
	return {
		gas: b.gas,
		steer: Number(b.right) - Number(b.left),
		both: b.left && b.right,
		left: b.left,
		right: b.right,
		reverse,
		special,
		brakeHeld: b.brake,
		brake: b.brake && !reverse && (c.grounded || airBrakeEligible),
		airBrakeEligible,
		directionHeld,
		hop,
		freshAirBrake
	};
}
var expeditionRoverInput = (c) => ({
	...c,
	rawBrake: c.brakeHeld,
	trickIntent: c.special
});
var expeditionScooterInput = (c) => ({
	gas: c.gas,
	brake: c.brakeHeld,
	reverse: c.reverse,
	trickIntent: c.special
});
//#endregion
//#region apollo11/braking.ts
/** Extra surface adhesion while braking, without changing airborne gravity. */
var BRAKE_GRIP = Object.freeze({
	accelerationMultiplier: 3,
	microRangeM: .6
});
/** Shared Moon/Mars expedition controls. Speeds and clearance are in SI units. */
var BRAKE_TUNING = Object.freeze({
	tapSeconds: .22,
	doubleTapSeconds: .33,
	groundInitial: 20,
	groundRamp: 60,
	groundMaximum: 80,
	airDescentMps: 6,
	airHeldMps: 12,
	airAcceleration: 8,
	slamMinimumMps: 60,
	slamSeconds: .35
});
function newBrakes() {
	return {
		held: false,
		grounded: true,
		downAt: 0,
		lastRelease: -Infinity,
		eligible: false,
		pendingLower: false,
		slam: false,
		driveLocked: false,
		heldSeconds: 0
	};
}
function contact(s, input) {
	if (input.grounded !== s.grounded) {
		s.lastRelease = -Infinity;
		s.eligible = false;
		s.pendingLower = false;
		s.heldSeconds = 0;
		s.slam = false;
		s.grounded = input.grounded;
	}
	if (!s.slam && !input.gas) s.driveLocked = false;
	if (input.reverse || input.trickIntent) {
		s.lastRelease = -Infinity;
		s.eligible = false;
		s.pendingLower = false;
	}
}
function brakeEdge(s, input, time) {
	contact(s, input);
	const { brake, grounded } = input, eligible = !grounded && !input.reverse && !input.trickIntent;
	if (brake && !s.held) {
		s.downAt = time;
		s.heldSeconds = 0;
		s.eligible = eligible;
		if (eligible) {
			s.pendingLower = true;
			if (time >= s.lastRelease && time - s.lastRelease <= BRAKE_TUNING.doubleTapSeconds) {
				s.slam = true;
				s.driveLocked = true;
			}
		}
		s.lastRelease = -Infinity;
	} else if (!brake && s.held) {
		s.lastRelease = s.eligible && eligible && time - s.downAt >= 0 && time - s.downAt <= BRAKE_TUNING.tapSeconds ? time : -Infinity;
		s.eligible = false;
		s.heldSeconds = 0;
	}
	s.held = brake;
}
function stepBrakes(s, input, dt) {
	const none = {
		braking: false,
		downthrust: false,
		descentImpulse: 0,
		descentAcceleration: 0,
		brakeDeceleration: 0,
		slam: false,
		stopDrive: false
	};
	if (!Number.isFinite(dt) || dt <= 0) return none;
	contact(s, input);
	const braking = input.grounded && (input.brake || s.driveLocked) && !input.reverse;
	const descending = !input.grounded && input.brake && !input.trickIntent && !input.reverse;
	const lower = !input.grounded && s.pendingLower;
	s.pendingLower = false;
	const elapsed = Math.min(.25, dt), mid = s.heldSeconds + elapsed / 2;
	if (braking || descending) s.heldSeconds += elapsed;
	else s.heldSeconds = 0;
	return {
		braking,
		downthrust: descending || lower || s.slam,
		descentImpulse: lower ? BRAKE_TUNING.airDescentMps : 0,
		descentAcceleration: descending ? BRAKE_TUNING.airAcceleration : 0,
		brakeDeceleration: braking ? Math.min(BRAKE_TUNING.groundMaximum, BRAKE_TUNING.groundInitial + BRAKE_TUNING.groundRamp * mid) : 0,
		slam: s.slam,
		stopDrive: s.slam || s.driveLocked
	};
}
/** Slam arrests horizontal motion before integration and scales descent to actual
* ground clearance. Normal terrain contact still owns the landing; no teleport.
* A released double tap remains committed until touchdown. */
function applyBrakes(k, action, dt, baseGroundDeceleration = 0, clearance = 0) {
	if (!Number.isFinite(dt) || dt <= 0) return;
	if (!k.grounded) {
		if (action.slam) {
			k.vx = k.vz = 0;
			k.vy = Math.min(k.vy, -Math.max(BRAKE_TUNING.slamMinimumMps, Math.max(0, clearance) / BRAKE_TUNING.slamSeconds));
			return;
		}
		if (action.descentImpulse) k.vy = Math.min(k.vy, -action.descentImpulse);
		if (action.descentAcceleration && k.vy > -BRAKE_TUNING.airHeldMps) k.vy = Math.max(-BRAKE_TUNING.airHeldMps, k.vy - action.descentAcceleration * dt);
		return;
	}
	if (!action.braking) return;
	const speed = Math.hypot(k.vx, k.vz), next = Math.max(0, speed - Math.max(0, action.brakeDeceleration - baseGroundDeceleration) * dt);
	const factor = speed > 0 ? next / speed : 0;
	k.vx *= factor;
	k.vz *= factor;
}
//#endregion
//#region apollo11/tricks.ts
var APOLLO_TRICK_TUNING = Object.freeze({
	tapWindow: .28,
	rotationSeconds: .9,
	barrelRollSeconds: 1.05,
	supermanSeconds: 1.25,
	maxQueuedInputs: 64,
	landingMargin: .12,
	recoverySeconds: .22
});
var tau = Math.PI * 2;
var clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
var smooth = (n) => {
	const p = clamp(n);
	return p * p * (3 - 2 * p);
};
var direction = (steer) => steer < -.1 ? -1 : steer > .1 ? 1 : 0;
var neutralPose = () => ({
	yaw: 0,
	roll: 0,
	deckYaw: 0,
	bodyPitch: 0,
	bodyY: 0,
	bodyZ: 0,
	legExtension: 0,
	preparation: 0,
	jetYaw: 0,
	jetRoll: 0,
	jetDeck: 0
});
var neutralFrame = () => ({
	active: false,
	kind: null,
	label: "",
	taps: 0,
	sign: 1,
	progress: 0,
	pose: neutralPose()
});
var kindFor = (taps) => taps === 1 ? "rotation" : taps === 2 ? "barrel-roll" : "superman";
var duration = (kind) => kind === "rotation" ? APOLLO_TRICK_TUNING.rotationSeconds : kind === "barrel-roll" ? APOLLO_TRICK_TUNING.barrelRollSeconds : APOLLO_TRICK_TUNING.supermanSeconds;
var makeMove = (sign, time, taps = 1, repeat = false) => ({
	kind: kindFor(taps),
	taps,
	sign,
	age: 0,
	wait: repeat ? 0 : APOLLO_TRICK_TUNING.tapWindow,
	preparation: 0,
	committed: repeat,
	lastPress: time,
	continuous: repeat,
	repeat
});
function newApolloTricks(vehicle = "scooter") {
	return {
		vehicle,
		inputQueue: [],
		held: false,
		steer: 0,
		awaitRelease: false,
		lastInputTime: -Infinity,
		active: null,
		recovery: null,
		frame: neutralFrame(),
		completed: 0
	};
}
/** Call when controls are cleared by pause, map, photo, travel or vehicle switch.
* If the native button remains held, pass true: a release/repress is then needed. */
function resetApolloTricks(state, held = false, vehicle = state.vehicle) {
	state.vehicle = vehicle;
	state.inputQueue.length = 0;
	state.held = held;
	state.steer = 0;
	state.awaitRelease = held;
	state.lastInputTime = -Infinity;
	state.active = null;
	state.recovery = null;
	state.frame = neutralFrame();
}
/** Queue native key/pointer snapshots, including releases and steering changes.
* Do not manufacture events from frame polling: a complete tap may occur between
* frames, and keyboard repeat/extra fingers must not count as extra presses. */
function queueApolloTrickInput(state, event) {
	if (!Number.isFinite(event.time) || event.time < state.lastInputTime || !Number.isFinite(event.steer)) return false;
	state.lastInputTime = event.time;
	if (state.inputQueue.length >= APOLLO_TRICK_TUNING.maxQueuedInputs) {
		state.inputQueue.length = 0;
		state.held = event.held;
		state.steer = clamp(event.steer, -1, 1);
		state.awaitRelease = event.held;
		state.active = null;
		state.recovery = null;
		state.frame = neutralFrame();
		return false;
	}
	state.inputQueue.push({
		...event,
		held: !!event.held,
		steer: clamp(event.steer, -1, 1)
	});
	return true;
}
function consume(state, event, airborne) {
	const pressed = event.held && !state.held;
	state.held = event.held;
	state.steer = event.steer;
	if (!event.held) state.awaitRelease = false;
	if (!airborne || event.grounded) {
		state.active = null;
		state.recovery = null;
		state.awaitRelease = event.held;
		return;
	}
	const sign = direction(event.steer);
	if (state.recovery || state.awaitRelease || !pressed || !sign) return;
	const move = state.active;
	if (!move) {
		state.active = makeMove(sign, event.time);
		return;
	}
	if (move.committed) return;
	if (move.sign !== sign || event.time - move.lastPress > APOLLO_TRICK_TUNING.tapWindow) {
		state.active = makeMove(sign, event.time);
		return;
	}
	const max = state.vehicle === "lrv" ? 2 : 3;
	if (move.taps >= max) return;
	move.taps++;
	move.kind = kindFor(move.taps);
	move.lastPress = event.time;
	move.wait = APOLLO_TRICK_TUNING.tapWindow;
}
function frameFor(move, held = false) {
	const p = clamp(move.age / duration(move.kind)), turn = (move.continuous ? p : smooth(p)) * tau;
	const pose = neutralPose();
	pose.preparation = move.committed ? move.preparation * (1 - smooth(p * 6)) : move.preparation;
	pose.bodyY = -.035 * pose.preparation;
	pose.bodyPitch = .07 * pose.preparation;
	if (move.committed) {
		if (move.kind === "rotation") {
			pose.yaw = -turn * move.sign;
			pose.jetYaw = -move.sign;
		}
		if (move.kind === "barrel-roll") {
			pose.roll = turn * move.sign;
			pose.jetRoll = move.sign;
		}
		if (move.kind === "superman") {
			const extension = move.continuous && held ? move.repeat ? 1 : smooth(p / .22) : smooth(p / .22) * (1 - smooth((p - .76) / .24));
			pose.deckYaw = -turn * move.sign;
			pose.jetDeck = -move.sign;
			pose.bodyPitch = extension * Math.PI / 2;
			pose.bodyY = extension * .82;
			pose.bodyZ = -extension * .55;
			pose.legExtension = extension;
		}
	}
	return {
		active: true,
		kind: move.kind,
		label: move.kind === "rotation" ? "SPIN" : move.kind === "barrel-roll" ? "BARREL ROLL" : "SUPERMAN",
		taps: move.taps,
		sign: move.sign,
		progress: p,
		pose
	};
}
function beginRecovery(state, seconds) {
	const pose = { ...state.frame.pose };
	for (const key of [
		"yaw",
		"roll",
		"deckYaw"
	]) pose[key] = Math.atan2(Math.sin(pose[key]), Math.cos(pose[key]));
	pose.jetYaw = -Math.sign(pose.yaw);
	pose.jetRoll = -Math.sign(pose.roll);
	pose.jetDeck = -Math.sign(pose.deckYaw);
	state.recovery = {
		pose,
		age: 0,
		seconds
	};
	state.active = null;
	state.awaitRelease = state.held;
}
/** Conservative ballistic look-ahead along actual horizontal motion. Sampling
* the path catches uphill landings that a height-only timer would miss. */
function apolloTrickLandingSeconds(k, height, rideHeight = .56, gravity = 1.62) {
	if (k.grounded) return 0;
	const step = .05;
	for (let t = step; t <= 3.00000001; t += step) {
		const floor = height(k.x + k.vx * t, k.z + k.vz * t) + rideHeight;
		if (k.y + k.vy * t - .5 * gravity * t * t <= floor) return Math.max(0, t - step);
	}
	return Infinity;
}
/** Advance only during active play. Grounding cancels every pose but remembers
* held input, so landing and hopping again cannot resurrect an old command. */
function stepApolloTricks(state, dt, airborne, landingSeconds = Infinity) {
	if (!airborne) {
		state.active = null;
		state.recovery = null;
	}
	for (const event of state.inputQueue) consume(state, event, airborne);
	state.inputQueue.length = 0;
	if (!airborne) state.awaitRelease = state.held;
	if (!airborne) return state.frame = neutralFrame();
	const safeTime = Math.max(0, landingSeconds - APOLLO_TRICK_TUNING.landingMargin);
	if (state.active?.kind === "superman" && state.active.continuous && !state.held) beginRecovery(state, Math.min(APOLLO_TRICK_TUNING.recoverySeconds, safeTime));
	if (state.active) {
		const move = state.active;
		if (safeTime < move.wait + duration(move.kind) - move.age) if (move.committed) beginRecovery(state, Math.min(APOLLO_TRICK_TUNING.recoverySeconds, safeTime));
		else {
			state.active = null;
			state.awaitRelease = state.held;
		}
	}
	if (state.recovery) {
		const recovery = state.recovery;
		recovery.seconds = Math.min(recovery.seconds, recovery.age + safeTime);
		recovery.age += Number.isFinite(dt) ? clamp(dt, 0, 1) : 0;
		const weight = 1 - smooth(recovery.age / Math.max(.001, recovery.seconds));
		if (weight <= 0) {
			state.recovery = null;
			return state.frame = neutralFrame();
		}
		const pose = { ...recovery.pose };
		for (const key of Object.keys(pose)) pose[key] *= weight;
		return state.frame = {
			...state.frame,
			active: true,
			label: "LANDING",
			pose
		};
	}
	if (!state.active) return state.frame = neutralFrame();
	let remaining = Number.isFinite(dt) ? clamp(dt, 0, 1) : 0;
	while (state.active) {
		const move = state.active;
		if (!move.committed) {
			const used = Math.min(move.wait, remaining);
			move.wait -= used;
			remaining -= used;
			move.preparation = Math.min(1, move.preparation + used / .12);
			if (move.wait > 1e-9) break;
			move.committed = true;
			move.continuous = state.held;
		}
		const used = Math.min(duration(move.kind) - move.age, remaining);
		move.age += used;
		remaining -= used;
		if (move.age < duration(move.kind) - 1e-9) break;
		state.completed++;
		const sign = direction(state.steer) || move.sign;
		state.active = state.held && safeTime >= duration(move.kind) + remaining ? makeMove(sign, -Infinity, move.taps, true) : null;
		if (!state.active && state.held) state.awaitRelease = true;
		if (!state.active && move.kind === "superman" && move.continuous) {
			state.frame = frameFor(move, true);
			beginRecovery(state, Math.min(APOLLO_TRICK_TUNING.recoverySeconds, safeTime));
		}
		if (remaining <= 1e-9) break;
	}
	return state.frame = state.active ? frameFor(state.active, state.held) : state.recovery ? {
		...state.frame,
		label: "LANDING"
	} : neutralFrame();
}
//#endregion
//#region tools/prototypes/shared/rover-physics.js
/** Shared SI driving engine. Rocket speeds and airborne corrections are
* deliberate game abilities, not historical rover hardware performance. */
var ROVER_DESCENT = Object.freeze({
	lowerMps: 3,
	slamMps: 9,
	heldAcceleration: 6
});
var DEFAULT_ROVER_TUNING = Object.freeze({
	bodyLengthM: 3.0988,
	bodyWidthM: 2.0574,
	collisionLengthM: 3.14,
	collisionWidthM: 2.44,
	wheelbaseM: 2.286,
	wheelTrackM: 1.8288,
	wheelRadiusM: .4064,
	rideHeightM: .55,
	gravity: 1.62,
	speedMps: 44.704,
	reverseMps: 5,
	acceleration: 10,
	boostAcceleration: 14,
	brakeAcceleration: 16,
	rollingResistance: .3,
	steeringRadians: .48,
	steeringYawRate: .85,
	steeringResponse: 7,
	steeringReturnResponse: 32,
	boostMultiplier: 1.35,
	doubleBoostMultiplier: 1.7,
	boostSeconds: 4,
	doubleBoostSeconds: 2,
	rechargeSeconds: 6,
	tapSeconds: .22,
	doubleTapSeconds: .33,
	rocketMps: 111.76,
	rocketAcceleration: 32,
	rocketSeconds: 8,
	rocketRunoutDeceleration: 32,
	rocketMaxSeconds: 60,
	rocketFastRechargeSeconds: 2,
	rocketFastRechargeDistanceM: 6e3,
	rocketMinTripM: 600,
	rocketApproachM: 300,
	rocketEdgeStartM: 400,
	rocketEdgeCutoffM: 250,
	maxAirPitchRadians: Math.PI / 15,
	airPitchRate: .24,
	airStrafeAcceleration: 3,
	airStrafeMps: 8,
	airTurnRate: .8,
	airBrakeTurnRate: 1.2,
	airDownAcceleration: ROVER_DESCENT.heldAcceleration,
	airBrakeSeconds: 4,
	airBrakeDeceleration: 16.764,
	adhesionAcceleration: 16.2,
	adhesionMaxSlope: .32,
	adhesionRangeM: 1.35,
	adhesionMicroRangeM: .32,
	adhesionMaxDropM: 2,
	adhesionLookSeconds: .18,
	adhesionMinLookM: 4,
	adhesionMaxLookM: 9
});
function createRoverPhysics(overrides = {}) {
	const LRV_TUNING = Object.freeze({
		...DEFAULT_ROVER_TUNING,
		...overrides
	});
	function newLRVDriving() {
		return {
			speedMps: 0,
			boostLevel: 0,
			boostRemaining: 0,
			boostEnergy: 1,
			grounded: true,
			pitch: 0,
			roll: 0,
			airPitch: 0,
			airYawRate: 0,
			steeringAngle: 0,
			wheelSpin: 0,
			wheelHeights: [
				0,
				0,
				0,
				0
			],
			wheelOffsets: [
				0,
				0,
				0,
				0
			],
			contactHeight: 0,
			airTime: 0,
			clock: 0,
			gasWasDown: false,
			gasDownAt: 0,
			lastShortRelease: -Infinity,
			triggerPress: false,
			inputQueue: [],
			usesQueuedInput: false,
			lastInputTime: -Infinity,
			inputGas: false,
			inputReverse: false,
			inputBrake: false,
			inputRawBrake: false,
			inputAirBrakeEligible: void 0,
			inputTrickIntent: false,
			inputGrounded: void 0,
			airBrakeRemaining: 0,
			brakeWasDown: false,
			brakeDownAt: 0,
			lastBrakeRelease: -Infinity,
			brakePressEligible: false,
			parked: true,
			initialized: false,
			airYaw: 0,
			takeoffPitch: 0,
			takeoffRoll: 0,
			rocketAvailable: false,
			rocketBoost: false,
			rocketCoasting: false,
			rocketThrust: 0,
			boostDurationSeconds: LRV_TUNING.boostSeconds,
			rocketReadySeconds: LRV_TUNING.rocketSeconds,
			rechargeSeconds: LRV_TUNING.rechargeSeconds
		};
	}
	/** The caller clears held controls and mutable pose velocity when changing mode,
	* vehicle, photo or map. No armed tap or boost survives this reset. */
	function resetLRVDriving(state) {
		const { pitch, roll, wheelSpin, wheelHeights, wheelOffsets, contactHeight, grounded, boostEnergy, rocketCoasting, rocketReadySeconds, rechargeSeconds } = state;
		Object.assign(state, newLRVDriving(), {
			pitch,
			roll,
			wheelSpin,
			wheelHeights: [...wheelHeights],
			wheelOffsets: [...wheelOffsets],
			contactHeight,
			grounded,
			boostEnergy,
			rocketCoasting,
			rocketReadySeconds,
			rechargeSeconds,
			takeoffPitch: pitch,
			takeoffRoll: roll
		});
	}
	const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
	const toward = (v, target, amount) => v < target ? Math.min(target, v + amount) : Math.max(target, v - amount);
	const angleDifference = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
	const burstDuration = (state) => state.rocketBoost ? state.boostDurationSeconds : state.boostLevel === 2 ? LRV_TUNING.doubleBoostSeconds : LRV_TUNING.boostSeconds;
	/** One reserve/timer contract for physics and the compact HUD. */
	function lrvTurboStatus(state) {
		const c = LRV_TUNING, energy = clamp(state.boostEnergy, 0, 1);
		if (state.boostLevel) {
			const duration = burstDuration(state), seconds = Math.max(0, Math.min(state.boostRemaining, energy * duration));
			if (seconds > 1e-9) return {
				phase: "active",
				level: state.boostLevel,
				seconds,
				fraction: seconds / duration
			};
		}
		return energy >= .999999999 ? {
			phase: "ready",
			level: 0,
			seconds: state.rocketAvailable ? state.rocketReadySeconds : c.boostSeconds,
			fraction: 1
		} : {
			phase: "charging",
			level: 0,
			seconds: (1 - energy) * state.rechargeSeconds,
			fraction: energy
		};
	}
	/** Long expedition legs get a useful single burn, rather than repeated short
	* pulses across kilometres. Free Ride retains its ordinary fixed reserve.
	* The approach/edge cutoffs still stop the engine independently of this budget. */
	function lrvTravelTiming(k, travel) {
		const c = LRV_TUNING, target = travel?.target;
		const distance = target ? Math.hypot(target.x - k.x, target.z - k.z) : 0;
		if (!Number.isFinite(distance) || distance < c.rocketMinTripM) return {
			rocketSeconds: c.rocketSeconds,
			rechargeSeconds: c.rechargeSeconds
		};
		const far = clamp((distance - c.rocketMinTripM) / (c.rocketFastRechargeDistanceM - c.rocketMinTripM), 0, 1);
		return {
			rocketSeconds: clamp((distance - c.rocketApproachM) / c.rocketMps + 2, c.rocketSeconds, c.rocketMaxSeconds),
			rechargeSeconds: c.rechargeSeconds + (c.rocketFastRechargeSeconds - c.rechargeSeconds) * far
		};
	}
	function updateTravel(state, k, travel) {
		const access = lrvRocketAccess(k, travel), timing = lrvTravelTiming(k, travel);
		state.rocketAvailable = access.available;
		state.rocketReadySeconds = timing.rocketSeconds;
		state.rechargeSeconds = timing.rechargeSeconds;
		return access;
	}
	/** Opt-in travel context keeps ordinary turbo independent of route guidance.
	* A wider start threshold avoids changing boost type near an approach. */
	function lrvRocketAccess(k, travel) {
		if (!travel) return {
			available: false,
			approaching: true
		};
		const c = LRV_TUNING, b = travel.bounds;
		const edge = Math.min(k.x - b.west, b.east - k.x, -k.z - b.south, b.north + k.z);
		const distance = travel.target ? Math.hypot(travel.target.x - k.x, travel.target.z - k.z) : Infinity;
		return {
			available: distance >= c.rocketMinTripM && edge >= c.rocketEdgeStartM,
			approaching: distance <= c.rocketApproachM || edge <= c.rocketEdgeCutoffM
		};
	}
	function cancelBoost(state) {
		state.boostLevel = 0;
		state.boostRemaining = 0;
		state.rocketBoost = false;
		state.rocketThrust = 0;
	}
	function clearBrakeGesture(state) {
		state.lastBrakeRelease = -Infinity;
		state.brakePressEligible = false;
	}
	/** Capture edges independently of rendering. Short native taps must survive even
	* when down/up/down all arrive before the next physics frame. Repeats and extra
	* fingers leave the aggregate held state unchanged and cannot manufacture taps. */
	function queueLRVInput(state, input) {
		if (!Number.isFinite(input.time) || input.time < 0 || input.time < state.lastInputTime) return false;
		if (!state.usesQueuedInput) {
			state.inputGas = state.gasWasDown;
			state.lastShortRelease = -Infinity;
			state.triggerPress = true;
			state.inputRawBrake = state.brakeWasDown;
			clearBrakeGesture(state);
		}
		state.lastInputTime = input.time;
		state.usesQueuedInput = true;
		const rawBrake = input.rawBrake ?? input.brake, trickIntent = !!input.trickIntent;
		if (input.gas === state.inputGas && input.reverse === state.inputReverse && input.brake === state.inputBrake && rawBrake === state.inputRawBrake && input.airBrakeEligible === state.inputAirBrakeEligible && trickIntent === state.inputTrickIntent && input.grounded === state.inputGrounded) return false;
		state.inputGas = input.gas;
		state.inputReverse = input.reverse;
		state.inputBrake = input.brake;
		state.inputRawBrake = rawBrake;
		state.inputAirBrakeEligible = input.airBrakeEligible;
		state.inputTrickIntent = trickIntent;
		state.inputGrounded = input.grounded;
		if (state.inputQueue.length >= 64) {
			state.inputQueue.length = 0;
			state.gasWasDown = input.gas;
			state.gasDownAt = input.time;
			state.lastShortRelease = -Infinity;
			state.triggerPress = true;
			cancelBoost(state);
			state.brakeWasDown = rawBrake;
			state.airBrakeRemaining = 0;
			clearBrakeGesture(state);
			return false;
		}
		state.inputQueue.push({ ...input });
		return true;
	}
	/** Only physical Brake edges count. Changing direction while Brake is held
	* may change its routed meaning, but cannot invent a release and second tap. */
	function airBrakeEdges(state, controls, grounded, time = state.clock) {
		let downSpeed = 0;
		const c = LRV_TUNING, held = controls.rawBrake ?? controls.brake;
		const trick = !!controls.trickIntent || held && !!controls.steer;
		const eligible = !grounded && !trick && !controls.reverse && (controls.airBrakeEligible ?? true);
		const freshGo = controls.gas && !state.gasWasDown;
		if (grounded || trick || controls.reverse || freshGo) {
			state.airBrakeRemaining = 0;
			clearBrakeGesture(state);
		} else if (!eligible) clearBrakeGesture(state);
		if (held && !state.brakeWasDown) {
			state.brakeDownAt = time;
			state.brakePressEligible = eligible && !freshGo;
			if (eligible) downSpeed = ROVER_DESCENT.lowerMps;
			if (state.brakePressEligible && time - state.lastBrakeRelease <= c.doubleTapSeconds) {
				if (state.airBrakeRemaining <= 0) {
					state.airBrakeRemaining = c.airBrakeSeconds;
					cancelBoost(state);
					downSpeed = ROVER_DESCENT.slamMps;
				}
				state.brakePressEligible = false;
			}
			state.lastBrakeRelease = -Infinity;
		} else if (!held && state.brakeWasDown) {
			state.lastBrakeRelease = eligible && state.brakePressEligible && time - state.brakeDownAt <= c.tapSeconds ? time : -Infinity;
			state.brakePressEligible = false;
		}
		state.brakeWasDown = held;
		return downSpeed;
	}
	function boostEdges(state, controls, time = state.clock) {
		const c = LRV_TUNING, gas = controls.gas, blocked = controls.brake || controls.reverse;
		if (blocked) {
			cancelBoost(state);
			state.lastShortRelease = -Infinity;
			state.triggerPress = true;
		}
		if (gas && !state.gasWasDown) {
			state.gasDownAt = time;
			state.triggerPress = blocked;
			if (!blocked && time - state.lastShortRelease <= c.doubleTapSeconds) {
				if (state.boostLevel === 0 && state.boostEnergy >= .999999999) {
					state.boostLevel = 1;
					state.rocketBoost = state.rocketAvailable;
					state.boostDurationSeconds = state.rocketBoost ? state.rocketReadySeconds : c.boostSeconds;
					state.boostRemaining = state.boostDurationSeconds;
					if (state.rocketBoost) state.rocketCoasting = true;
				} else if (state.boostLevel === 1 && !state.rocketBoost && state.boostEnergy > 0) {
					state.boostLevel = 2;
					state.boostRemaining = Math.min(state.boostRemaining, c.doubleBoostSeconds);
				}
				state.triggerPress = true;
			}
			state.lastShortRelease = -Infinity;
		} else if (!gas && state.gasWasDown) {
			state.lastShortRelease = !state.triggerPress && !blocked && time - state.gasDownAt <= c.tapSeconds ? time : -Infinity;
			state.triggerPress = false;
		}
		state.gasWasDown = gas;
	}
	function support(surface, x, z, heading) {
		const c = LRV_TUNING, f = {
			x: Math.sin(heading),
			z: Math.cos(heading)
		}, r = {
			x: Math.cos(heading),
			z: -Math.sin(heading)
		};
		const halfLength = c.wheelbaseM / 2, halfTrack = c.wheelTrackM / 2;
		const positions = [
			[-halfTrack, halfLength],
			[halfTrack, halfLength],
			[-halfTrack, -halfLength],
			[halfTrack, -halfLength]
		];
		const heights = positions.map(([u, v]) => surface.height(x + r.x * u + f.x * v, z + r.z * u + f.z * v));
		if (!heights.every(Number.isFinite)) throw Error("LRV wheel contact requires finite terrain.");
		const mean = heights.reduce((sum, h) => sum + h, 0) / 4;
		const forwardSlope = (heights[0] + heights[1] - heights[2] - heights[3]) / (2 * c.wheelbaseM);
		const rightSlope = (heights[1] + heights[3] - heights[0] - heights[2]) / (2 * c.wheelTrackM);
		const residuals = heights.map((h, i) => h - mean - positions[i][0] * rightSlope - positions[i][1] * forwardSlope);
		const lift = Math.max(0, ...residuals.map((h) => h - .18));
		return {
			height: mean + lift + c.rideHeightM,
			pitch: Math.atan(forwardSlope),
			roll: Math.atan(rightSlope),
			forwardSlope,
			rightSlope,
			heights,
			offsets: residuals.map((h) => clamp(h - lift, -.18, .18))
		};
	}
	/** Swept oriented rectangle against solid boxes or convex footprints. The final orientation is used
	* at both endpoints; overlap resolution also catches turning into a flag. */
	function collideLRV(k, from, surface) {
		const c = LRV_TUNING, f = {
			x: Math.sin(k.heading),
			z: Math.cos(k.heading)
		}, r = {
			x: Math.cos(k.heading),
			z: -Math.sin(k.heading)
		};
		const axes = [
			{
				x: 1,
				z: 0
			},
			{
				x: 0,
				z: 1
			},
			f,
			r
		], dx = k.x - from.x, dz = k.z - from.z;
		let earliest = Infinity, hit, normal = {
			x: 0,
			z: 0
		}, overlapDepth = 0;
		for (const solid of surface.solids) {
			if (solid.y !== void 0 && solid.hy !== void 0 && (Math.min(k.y, from.y) - c.rideHeightM > solid.y + solid.hy || Math.max(k.y, from.y) + 1.4 < solid.y - solid.hy)) continue;
			let enter = -Infinity, leave = Infinity, entryNormal = {
				x: 0,
				z: 0
			}, inside = true, minDepth = Infinity, pushNormal = {
				x: 0,
				z: 0
			}, valid = true;
			const solidAxes = solid.polygon ? [...axes, ...solid.polygon.map((p, i) => {
				const q = solid.polygon[(i + 1) % solid.polygon.length], dx = q.x - p.x, dz = q.z - p.z, length = Math.hypot(dx, dz) || 1;
				return {
					x: -dz / length,
					z: dx / length
				};
			})] : axes;
			for (const axis of solidAxes) {
				let half = c.collisionLengthM / 2 * Math.abs(axis.x * f.x + axis.z * f.z) + c.collisionWidthM / 2 * Math.abs(axis.x * r.x + axis.z * r.z) + solid.hx * Math.abs(axis.x) + solid.hz * Math.abs(axis.z);
				let start = (from.x - solid.x) * axis.x + (from.z - solid.z) * axis.z;
				const delta = dx * axis.x + dz * axis.z;
				if (solid.polygon) {
					const projected = solid.polygon.map((p) => p.x * axis.x + p.z * axis.z), lo = Math.min(...projected), hi = Math.max(...projected);
					half = c.collisionLengthM / 2 * Math.abs(axis.x * f.x + axis.z * f.z) + c.collisionWidthM / 2 * Math.abs(axis.x * r.x + axis.z * r.z) + (hi - lo) / 2;
					start = from.x * axis.x + from.z * axis.z - (hi + lo) / 2;
				}
				if (Math.abs(start) >= half) inside = false;
				const depth = half - Math.abs(start);
				if (depth < minDepth) {
					minDepth = depth;
					const sign = start >= 0 ? 1 : -1;
					pushNormal = {
						x: axis.x * sign,
						z: axis.z * sign
					};
				}
				if (Math.abs(delta) < 1e-12) {
					if (Math.abs(start) > half) {
						valid = false;
						break;
					}
				} else {
					const a = (-half - start) / delta, b = (half - start) / delta, t = Math.min(a, b);
					if (t > enter) {
						enter = t;
						const sign = delta > 0 ? -1 : 1;
						entryNormal = {
							x: axis.x * sign,
							z: axis.z * sign
						};
					}
					leave = Math.min(leave, Math.max(a, b));
					if (enter > leave) {
						valid = false;
						break;
					}
				}
			}
			if (!valid) continue;
			if (inside && minDepth > 0) {
				earliest = 0;
				hit = solid;
				normal = pushNormal;
				overlapDepth = minDepth;
				break;
			}
			if (enter >= -1e-8 && enter <= 1 && leave >= 0 && enter < earliest) {
				earliest = Math.max(0, enter);
				hit = solid;
				normal = entryNormal;
				overlapDepth = 0;
			}
		}
		if (!hit) return false;
		k.x = from.x + dx * earliest + normal.x * (overlapDepth + 1e-5);
		k.z = from.z + dz * earliest + normal.z * (overlapDepth + 1e-5);
		const inward = k.vx * normal.x + k.vz * normal.z;
		if (inward < 0) {
			k.vx -= inward * normal.x;
			k.vz -= inward * normal.z;
		}
		k.lastHit = hit.id ?? "solid";
		return true;
	}
	/** Keep wheel lock within the useful yaw range before smoothing. Otherwise a
	* high-speed tap stores excess angle behind the yaw cap and keeps turning at
	* full rate after release. Neutral/countersteering responds faster than turn-in.
	* Airborne wheels use the same limit so touchdown cannot restore excess lock. */
	function updateSteering(state, k, steer, speed, dt) {
		const c = LRV_TUNING;
		const limit = Math.min(c.steeringRadians, Math.atan(c.steeringYawRate * c.wheelbaseM / Math.max(.001, Math.abs(speed))));
		state.steeringAngle = clamp(state.steeringAngle, -limit, limit);
		const target = steer * limit;
		const response = target * state.steeringAngle < 0 || Math.abs(target) < Math.abs(state.steeringAngle) ? c.steeringReturnResponse : c.steeringResponse;
		state.steeringAngle += (target - state.steeringAngle) * (1 - Math.exp(-dt * response));
		k.steer = state.steeringAngle;
	}
	function integrate(state, k, input, dt, surface) {
		const c = LRV_TUNING;
		if (k.grounded || input.trickIntent || input.reverse) {
			state.airBrakeRemaining = 0;
			clearBrakeGesture(state);
		}
		const airBrakeTime = Math.min(dt, state.airBrakeRemaining);
		if (airBrakeTime > 0) cancelBoost(state);
		const access = updateTravel(state, k, surface.rocketTravel);
		if (state.rocketBoost && access.approaching) cancelBoost(state);
		if (state.boostLevel) {
			state.boostRemaining = Math.max(0, state.boostRemaining - dt);
			state.boostEnergy = Math.max(0, state.boostEnergy - dt / burstDuration(state));
			if (state.boostRemaining === 0 || state.boostEnergy < 1e-9) cancelBoost(state);
		} else state.boostEnergy = Math.min(1, state.boostEnergy + dt / state.rechargeSeconds);
		state.rocketThrust = state.rocketBoost && input.gas && !input.brake && !input.reverse ? 1 : 0;
		if (state.rocketCoasting && !state.rocketBoost && k.grounded) {
			const speed = Math.hypot(k.vx, k.vz);
			if (speed > c.speedMps) {
				const next = Math.max(c.speedMps, speed - c.rocketRunoutDeceleration * dt);
				k.vx *= next / speed;
				k.vz *= next / speed;
			} else state.rocketCoasting = false;
		}
		const steer = -clamp(Number.isFinite(input.steer) ? input.steer : 0, -1, 1);
		const oldSupport = support(surface, k.x, k.z, k.heading), wasGrounded = k.grounded;
		if (!state.initialized) {
			state.initialized = true;
			state.parked = k.grounded && Math.hypot(k.vx, k.vz) < .08;
		}
		const from = {
			x: k.x,
			y: k.y,
			z: k.z,
			vy: k.vy
		};
		let crestAcceleration = 0;
		if (wasGrounded) {
			const forward = k.vx * Math.sin(k.heading) + k.vz * Math.cos(k.heading);
			const brake = input.brake || input.gas && input.reverse, gas = input.gas && !brake && !input.reverse, reverse = input.reverse && !brake;
			if (gas || reverse) state.parked = false;
			let speed = forward;
			if (state.parked && !gas && !reverse) speed = 0;
			else if (brake) speed = toward(speed, 0, c.brakeAcceleration * dt);
			else if (gas) speed = toward(speed, state.rocketBoost ? c.rocketMps : c.speedMps * (state.boostLevel === 2 ? c.doubleBoostMultiplier : state.boostLevel === 1 ? c.boostMultiplier : 1), (state.rocketBoost ? c.rocketAcceleration : state.boostLevel ? c.boostAcceleration : c.acceleration) * dt);
			else if (reverse) speed = toward(speed, -c.reverseMps, (speed > 0 ? c.brakeAcceleration : c.acceleration) * dt);
			else speed = toward(speed, 0, c.rollingResistance * dt);
			if (!state.parked && !brake) speed -= c.gravity * oldSupport.forwardSlope / (1 + oldSupport.forwardSlope ** 2) * dt;
			const poweredLimit = state.rocketBoost ? c.rocketMps : c.speedMps * (state.boostLevel === 2 ? c.doubleBoostMultiplier : state.boostLevel === 1 ? c.boostMultiplier : 1);
			speed = clamp(speed, -c.reverseMps, Math.max(poweredLimit, forward));
			if ((brake || !gas && !reverse) && Math.abs(speed) < .08) {
				speed = 0;
				state.parked = true;
			}
			updateSteering(state, k, steer, speed, dt);
			const yaw = clamp(Math.tan(state.steeringAngle) * speed / c.wheelbaseM, -c.steeringYawRate, c.steeringYawRate);
			k.heading += yaw * dt;
			k.vx = Math.sin(k.heading) * speed;
			k.vz = Math.cos(k.heading) * speed;
			if (state.parked) k.vy = 0;
			else {
				const probe = .75, magnitude = Math.abs(speed), dx = Math.sin(k.heading) * Math.sign(speed), dz = Math.cos(k.heading) * Math.sign(speed);
				const ahead = support(surface, k.x + dx * probe, k.z + dz * probe, k.heading).height;
				const behind = support(surface, k.x - dx * probe, k.z - dz * probe, k.heading).height;
				const current = support(surface, k.x, k.z, k.heading).height;
				k.vy = (ahead - behind) / (2 * probe) * magnitude;
				crestAcceleration = (ahead - 2 * current + behind) / (probe * probe) * magnitude * magnitude;
			}
		} else {
			state.parked = false;
			updateSteering(state, k, steer, Math.hypot(k.vx, k.vz), dt);
			const turning = input.gas || input.brake;
			state.airYawRate = turning ? steer * (input.brake ? c.airBrakeTurnRate : c.airTurnRate) : 0;
			const turn = state.airYawRate * dt;
			if (turn) {
				const cos = Math.cos(turn), sin = Math.sin(turn), vx = k.vx, vz = k.vz;
				k.heading += turn;
				state.airYaw += turn;
				k.vx = vx * cos + vz * sin;
				k.vz = vz * cos - vx * sin;
			} else if (!turning && steer) {
				const rightX = Math.cos(k.heading), rightZ = -Math.sin(k.heading), side = k.vx * rightX + k.vz * rightZ;
				const direction = Math.sign(steer), available = Math.max(0, c.airStrafeMps - side * direction);
				const change = direction * Math.min(available, Math.abs(steer) * c.airStrafeAcceleration * dt);
				k.vx += rightX * change;
				k.vz += rightZ * change;
			}
			const pitchInput = input.reverse || input.brake ? -1 : input.gas ? 1 : 0;
			state.airPitch = clamp(state.airPitch + pitchInput * c.airPitchRate * dt, -c.maxAirPitchRadians, c.maxAirPitchRadians);
			if (state.boostLevel && input.gas && !input.brake && !input.reverse) {
				const speed = Math.hypot(k.vx, k.vz), limit = state.rocketBoost ? c.rocketMps : c.speedMps * (state.boostLevel === 2 ? c.doubleBoostMultiplier : c.boostMultiplier);
				if (speed < limit) {
					const next = Math.min(limit, speed + (state.rocketBoost ? c.rocketAcceleration : c.boostAcceleration) * dt);
					if (speed > 1e-8) {
						k.vx *= next / speed;
						k.vz *= next / speed;
					} else {
						k.vx = Math.sin(k.heading) * next;
						k.vz = Math.cos(k.heading) * next;
					}
				}
			}
			if (airBrakeTime > 0) {
				const speed = Math.hypot(k.vx, k.vz);
				if (speed > c.speedMps) {
					const next = Math.max(c.speedMps, speed - c.airBrakeDeceleration * airBrakeTime);
					k.vx *= next / speed;
					k.vz *= next / speed;
				}
			}
		}
		k.x += k.vx * dt;
		k.z += k.vz * dt;
		let nextSupport = support(surface, k.x, k.z, k.heading);
		const travel = Math.hypot(k.x - from.x, k.z - from.z), drop = oldSupport.height - nextSupport.height;
		const ledge = wasGrounded && -drop > .18 + travel * .6;
		if (ledge) {
			k.x = from.x;
			k.z = from.z;
			k.y = from.y;
			k.vx = k.vz = k.vy = 0;
			state.parked = true;
			nextSupport = oldSupport;
		}
		const abruptDrop = wasGrounded && !ledge && drop > .18 + travel * .35;
		if (abruptDrop) k.vy = from.vy;
		const downFraction = !wasGrounded ? input.brake ? 1 : airBrakeTime / dt : 0;
		const downwardAcceleration = c.gravity + c.airDownAcceleration * downFraction;
		const predicted = k.y + k.vy * dt - .5 * downwardAcceleration * dt * dt;
		const crestDeparture = wasGrounded && !state.parked && Math.hypot(k.vx, k.vz) > 1 && crestAcceleration < -c.gravity * 1.15 && predicted > nextSupport.height + 1e-5;
		const clearanceAhead = (time) => {
			const elapsed = dt + time;
			return k.y + k.vy * elapsed - .5 * c.gravity * elapsed * elapsed - support(surface, k.x + k.vx * time, k.z + k.vz * time, k.heading).height;
		};
		const departure = crestDeparture && clearanceAhead(.06) > 0 && clearanceAhead(.2) > .025;
		let attached = false;
		if (departure && !abruptDrop && Math.hypot(oldSupport.forwardSlope, oldSupport.rightSlope) <= c.adhesionMaxSlope && Math.hypot(nextSupport.forwardSlope, nextSupport.rightSlope) <= c.adhesionMaxSlope && predicted - nextSupport.height <= .2) {
			const speed = Math.hypot(k.vx, k.vz), distance = clamp(speed * c.adhesionLookSeconds, c.adhesionMinLookM, c.adhesionMaxLookM);
			attached = true;
			let maxSeparation = 0;
			for (const fraction of [
				1 / 3,
				2 / 3,
				1
			]) {
				const time = distance * fraction / speed, elapsed = dt + time;
				const ahead = support(surface, k.x + k.vx * time, k.z + k.vz * time, k.heading);
				const separation = k.y + k.vy * elapsed - .5 * c.gravity * elapsed * elapsed - ahead.height;
				maxSeparation = Math.max(maxSeparation, separation);
				if (separation > c.adhesionRangeM || oldSupport.height - ahead.height > c.adhesionMaxDropM || Math.hypot(ahead.forwardSlope, ahead.rightSlope) > c.adhesionMaxSlope) {
					attached = false;
					break;
				}
			}
			attached && (attached = crestAcceleration >= -(c.gravity + c.adhesionAcceleration) || maxSeparation <= c.adhesionMicroRangeM);
		}
		if (wasGrounded && !(abruptDrop || departure && !attached)) {
			k.y = nextSupport.height;
			k.vy = ledge ? 0 : (nextSupport.height - oldSupport.height) / dt;
			k.grounded = true;
			state.airTime = 0;
		} else {
			if (wasGrounded) {
				state.takeoffPitch = state.pitch;
				state.takeoffRoll = state.roll;
				state.airYaw = 0;
				state.airPitch = 0;
				state.airTime = 0;
			}
			state.airTime += dt;
			k.y = predicted;
			k.vy -= downwardAcceleration * dt;
			k.grounded = false;
			if (k.y <= nextSupport.height) {
				const retention = state.airTime > .08 ? .96 : 1;
				k.y = nextSupport.height;
				k.vy = 0;
				k.grounded = true;
				k.vx *= retention;
				k.vz *= retention;
				state.airYaw = 0;
				state.airPitch = 0;
			}
		}
		if (collideLRV(k, from, surface)) {
			nextSupport = support(surface, k.x, k.z, k.heading);
			if (k.grounded) k.y = nextSupport.height;
		}
		state.contactHeight = nextSupport.height;
		state.wheelHeights = nextSupport.heights;
		state.wheelOffsets = nextSupport.offsets;
		if (k.grounded) {
			state.airBrakeRemaining = 0;
			clearBrakeGesture(state);
			const blend = 1 - Math.exp(-dt * 12);
			state.pitch += angleDifference(nextSupport.pitch, state.pitch) * blend;
			state.roll += angleDifference(nextSupport.roll, state.roll) * blend;
			state.airYawRate = 0;
			state.airPitch = 0;
			k.airTurn = 0;
		} else {
			state.pitch = state.takeoffPitch + state.airPitch;
			state.roll = state.takeoffRoll;
			k.airTurn = state.airYawRate ? steer : 0;
			state.airBrakeRemaining = state.airBrakeRemaining - dt > 1e-9 ? state.airBrakeRemaining - dt : 0;
		}
		state.speedMps = k.vx * Math.sin(k.heading) + k.vz * Math.cos(k.heading);
		state.grounded = k.grounded;
		state.wheelSpin += state.speedMps * dt / c.wheelRadiusM;
		k.spin = state.wheelSpin;
		k.downThrust = !k.grounded && downFraction > 0;
	}
	/** Captured native edges work identically for keyboard and touch; pure callers
	* without event capture retain the simulation-clock polling fallback.
	* Substeps bound collision/contact work; a stalled frame never fast-forwards an
	* entire outing. The caller owns regional bounds and encounter progression. */
	function stepLRVDriving(state, k, controls, dt, surface) {
		if (!Number.isFinite(dt) || dt <= 0) return;
		const elapsed = Math.min(dt, .25);
		let downSpeed = 0;
		updateTravel(state, k, surface.rocketTravel);
		if (state.usesQueuedInput) {
			for (const event of state.inputQueue) {
				downSpeed = Math.max(downSpeed, airBrakeEdges(state, event, k.grounded || !!event.grounded, event.time));
				boostEdges(state, event, event.time);
			}
			state.inputQueue.length = 0;
			if (controls.brake || controls.reverse) boostEdges(state, controls, state.lastInputTime);
		} else {
			downSpeed = airBrakeEdges(state, controls, k.grounded);
			boostEdges(state, controls);
		}
		if (downSpeed > 0 && !k.grounded && !controls.trickIntent) k.vy = Math.min(k.vy, -downSpeed);
		const count = Math.max(1, Math.ceil(elapsed * 120)), step = elapsed / count;
		for (let n = 0; n < count; n++) {
			integrate(state, k, controls, step, surface);
			state.clock += step;
		}
	}
	/** Explicit grounded placement/heading change, without a physics frame or an
	* armed input edge. This is also useful when a cinematic turns the whole rover. */
	function settleLRVDriving(state, k, surface) {
		const measured = support(surface, k.x, k.z, k.heading), clock = state.clock;
		resetLRVDriving(state);
		Object.assign(k, {
			y: measured.height,
			vx: 0,
			vy: 0,
			vz: 0,
			grounded: true,
			steer: 0,
			airTurn: 0,
			downThrust: false,
			lastHit: null
		});
		Object.assign(state, {
			clock,
			initialized: true,
			parked: true,
			grounded: true,
			pitch: measured.pitch,
			roll: measured.roll,
			takeoffPitch: measured.pitch,
			takeoffRoll: measured.roll,
			contactHeight: measured.height,
			wheelHeights: measured.heights,
			wheelOffsets: measured.offsets,
			wheelSpin: k.spin
		});
	}
	return {
		LRV_TUNING,
		newLRVDriving,
		resetLRVDriving,
		lrvTurboStatus,
		lrvTravelTiming,
		lrvRocketAccess,
		queueLRVInput,
		stepLRVDriving,
		settleLRVDriving
	};
}
var { LRV_TUNING: LRV_TUNING$1, newLRVDriving: newLRVDriving$1, resetLRVDriving: resetLRVDriving$1, lrvTurboStatus: lrvTurboStatus$1, lrvTravelTiming: lrvTravelTiming$1, lrvRocketAccess: lrvRocketAccess$1, queueLRVInput: queueLRVInput$1, stepLRVDriving: stepLRVDriving$1, settleLRVDriving: settleLRVDriving$1 } = createRoverPhysics();
//#endregion
//#region apollo11/lrvDriving.ts
/** Same Apollo controller and brake assistance, with per-world gravity. */
function createApolloLRVDriving(gravity = 1.62) {
	const engine = createRoverPhysics({
		gravity,
		airDownAcceleration: 0
	});
	const { LRV_TUNING, lrvTurboStatus, lrvTravelTiming, lrvRocketAccess } = engine;
	const brakingEngine = createRoverPhysics({
		gravity,
		airDownAcceleration: 0,
		adhesionAcceleration: LRV_TUNING.adhesionAcceleration * BRAKE_GRIP.accelerationMultiplier,
		adhesionMicroRangeM: BRAKE_GRIP.microRangeM
	});
	const brakes = /* @__PURE__ */ new WeakMap();
	function stateFor(s) {
		let b = brakes.get(s);
		if (!b) {
			b = newBrakes();
			brakes.set(s, b);
		}
		return b;
	}
	const brakeInput = (c, grounded) => ({
		brake: c.rawBrake ?? c.brake,
		reverse: c.reverse,
		trickIntent: !grounded && !!c.trickIntent,
		gas: c.gas,
		grounded
	});
	function newLRVDriving() {
		const s = engine.newLRVDriving();
		brakes.set(s, newBrakes());
		return s;
	}
	function resetLRVDriving(s) {
		engine.resetLRVDriving(s);
		brakes.set(s, newBrakes());
	}
	function settleLRVDriving(s, k, surface) {
		engine.settleLRVDriving(s, k, surface);
		brakes.set(s, newBrakes());
	}
	function queueLRVInput(s, input) {
		if (!Number.isFinite(input.time) || input.time < 0 || input.time < s.lastInputTime) return false;
		if (!s.usesQueuedInput) brakes.set(s, newBrakes());
		const overflow = s.inputQueue.length >= 64;
		const accepted = engine.queueLRVInput(s, {
			...input,
			airBrakeEligible: false
		});
		if (overflow && !accepted) {
			const b = newBrakes();
			b.held = input.rawBrake ?? input.brake;
			brakes.set(s, b);
		} else brakeEdge(stateFor(s), brakeInput(input, input.grounded ?? s.grounded), input.time);
		return accepted;
	}
	function stepLRVDriving(s, k, controls, dt, surface) {
		if (!Number.isFinite(dt) || dt <= 0) return;
		const elapsed = Math.min(.25, dt), count = Math.max(1, Math.ceil(elapsed * 120)), step = elapsed / count, b = stateFor(s);
		for (let i = 0; i < count; i++) {
			const input = brakeInput(controls, k.grounded);
			if (!s.usesQueuedInput) brakeEdge(b, input, s.clock);
			const action = stepBrakes(b, input, step);
			applyBrakes(k, action, step, LRV_TUNING.brakeAcceleration, action.slam ? k.y - surface.height(k.x, k.z) - LRV_TUNING.rideHeightM : 0);
			const movement = {
				...controls,
				gas: controls.gas && !action.stopDrive,
				brake: controls.brake || action.stopDrive,
				reverse: controls.reverse && !action.stopDrive,
				airBrakeEligible: false
			};
			(action.braking ? brakingEngine : engine).stepLRVDriving(s, k, movement, step, surface);
			k.downThrust = !k.grounded && action.downthrust;
		}
	}
	const lrvBrakeStatus = (s) => ({ slam: stateFor(s).slam });
	return {
		lrvBrakeStatus,
		LRV_TUNING,
		lrvTurboStatus,
		lrvTravelTiming,
		lrvRocketAccess,
		newLRVDriving,
		resetLRVDriving,
		settleLRVDriving,
		queueLRVInput,
		stepLRVDriving
	};
}
var { lrvBrakeStatus, LRV_TUNING, lrvTurboStatus, lrvTravelTiming, lrvRocketAccess, newLRVDriving, resetLRVDriving, settleLRVDriving, queueLRVInput, stepLRVDriving } = createApolloLRVDriving();
//#endregion
//#region apollo11/scooterDriving.ts
/** Apollo travel gestures are deliberately separate from the archived Scoot
* Attack grammar. Times captured from native input are seconds on one DOM clock. */
var SCOOTER_TUNING = Object.freeze({
	expeditionMps: 60 * .44704,
	freeRideMps: 60 * .44704,
	turboMps: 120 * .44704,
	turboAcceleration: 20,
	turboSeconds: 4,
	tapSeconds: .22,
	doubleTapSeconds: .33
});
/** Same bounded game assistance as the rover, at the scooter's own contact
* height. This changes neither lunar gravity nor the measured terrain. */
var SCOOTER_GRIP_TUNING = Object.freeze({
	acceleration: 16.2,
	maxSlope: .32,
	rangeM: 1.35,
	microRangeM: .32,
	maxDropM: 2,
	lookSeconds: .18,
	minLookM: 4,
	maxLookM: 9
});
function scooterGroundContact(k, step, height, braking = false) {
	if (!step.wasGrounded) return false;
	const c = SCOOTER_GRIP_TUNING, { from, oldFloor, floor, predicted, gravity, dt } = step;
	const travel = Math.hypot(k.x - from.x, k.z - from.z), drop = oldFloor - floor;
	if (-drop > .18 + travel * .6) {
		k.x = from.x;
		k.y = from.y;
		k.z = from.z;
		k.vx = k.vy = k.vz = 0;
		k.grounded = true;
		return true;
	}
	if (drop > .18 + travel * .35) {
		k.y = from.y + from.vy * dt - .5 * gravity * dt * dt;
		k.vy = from.vy - gravity * dt;
		k.grounded = false;
		return true;
	}
	const speed = Math.hypot(k.vx, k.vz);
	if (speed < .01) return false;
	if (height(from.x + k.vx / speed * .15, from.z + k.vz / speed * .15) + .56 - oldFloor > .27 && predicted > floor) {
		k.y = floor;
		k.vy = (floor - oldFloor) / dt;
		k.grounded = true;
		return true;
	}
	if (predicted <= floor + 1e-5 || predicted - floor > .2) return false;
	const slope = (x, z) => Math.hypot((height(x + .75, z) - height(x - .75, z)) / 1.5, (height(x, z + .75) - height(x, z - .75)) / 1.5);
	if (slope(from.x, from.z) > c.maxSlope || slope(k.x, k.z) > c.maxSlope) return false;
	const distance = Math.max(c.minLookM, Math.min(c.maxLookM, speed * c.lookSeconds));
	let maxSeparation = 0;
	for (const fraction of [
		1 / 3,
		2 / 3,
		1
	]) {
		const time = distance * fraction / speed, elapsed = dt + time, x = k.x + k.vx * time, z = k.z + k.vz * time, ahead = height(x, z) + .56;
		const separation = from.y + k.vy * elapsed - .5 * gravity * elapsed * elapsed - ahead;
		maxSeparation = Math.max(maxSeparation, separation);
		if (separation > c.rangeM || oldFloor - ahead > c.maxDropM || slope(x, z) > c.maxSlope) return false;
	}
	const dx = k.vx / speed * .75, dz = k.vz / speed * .75;
	if ((height(from.x + dx, from.z + dz) - 2 * height(from.x, from.z) + height(from.x - dx, from.z - dz)) / (.75 * .75) * speed * speed < -(gravity + c.acceleration * (braking ? BRAKE_GRIP.accelerationMultiplier : 1)) && maxSeparation > (braking ? BRAKE_GRIP.microRangeM : c.microRangeM)) return false;
	k.y = floor;
	k.vy = (floor - oldFloor) / dt;
	k.grounded = true;
	return true;
}
var apolloScooterGroundContact = (...args) => scooterGroundContact(...args);
var apolloScooterBrakeGroundContact = (...args) => scooterGroundContact(...args, true);
function newScooterDriving() {
	return {
		clock: 0,
		turboRemaining: 0,
		brakes: newBrakes(),
		gasWasDown: false,
		gasDownAt: 0,
		lastGasRelease: -Infinity,
		gasConsumed: false,
		inputQueue: [],
		usesQueuedInput: false,
		lastInputTime: -Infinity,
		inputGas: false,
		inputBrake: false,
		inputReverse: false,
		inputGrounded: true,
		inputTrickIntent: false
	};
}
/** Pause, canceled input, photos, travel and vehicle changes discard all gestures. */
function resetScooterDriving(state) {
	Object.assign(state, newScooterDriving());
}
/** The caller combines keys and pointers before capture: repeats and extra
* fingers cannot manufacture another press while the same control stays held. */
function queueScooterInput(state, input) {
	if (!Number.isFinite(input.time) || input.time < 0 || input.time < state.lastInputTime) return false;
	if (!state.usesQueuedInput) {
		state.inputGas = state.gasWasDown;
		state.inputBrake = state.brakes.held;
		state.lastGasRelease = -Infinity;
		state.brakes = newBrakes();
		state.gasConsumed = true;
	}
	state.lastInputTime = input.time;
	state.usesQueuedInput = true;
	if (input.gas === state.inputGas && input.brake === state.inputBrake && input.reverse === state.inputReverse && input.grounded === state.inputGrounded && !!input.trickIntent === state.inputTrickIntent) return false;
	state.inputGas = input.gas;
	state.inputBrake = input.brake;
	state.inputReverse = input.reverse;
	state.inputGrounded = input.grounded;
	state.inputTrickIntent = !!input.trickIntent;
	if (state.inputQueue.length >= 64) {
		state.inputQueue.length = 0;
		state.gasWasDown = input.gas;
		state.gasDownAt = input.time;
		state.lastGasRelease = -Infinity;
		state.brakes = newBrakes();
		state.brakes.held = input.brake;
		state.gasConsumed = true;
		state.turboRemaining = 0;
		return false;
	}
	state.inputQueue.push({ ...input });
	return true;
}
function edges(state, input, grounded, time) {
	const c = SCOOTER_TUNING, blocked = input.brake || input.reverse;
	brakeEdge(state.brakes, {
		...input,
		grounded
	}, time);
	if (blocked) {
		state.turboRemaining = 0;
		state.lastGasRelease = -Infinity;
		state.gasConsumed = true;
	}
	if (input.gas && !state.gasWasDown) {
		state.gasDownAt = time;
		state.gasConsumed = blocked;
		const gap = time - state.lastGasRelease;
		if (!state.gasConsumed && gap >= 0 && gap <= c.doubleTapSeconds) {
			state.turboRemaining = c.turboSeconds;
			state.gasConsumed = true;
		}
		state.lastGasRelease = -Infinity;
	} else if (!input.gas && state.gasWasDown) {
		const duration = time - state.gasDownAt;
		state.lastGasRelease = !state.gasConsumed && !blocked && duration >= 0 && duration <= c.tapSeconds ? time : -Infinity;
		state.gasConsumed = false;
	}
	state.gasWasDown = input.gas;
}
/** Consume all native edges once, including complete taps between physics
* frames. Pure simulation callers use the active clock until native capture
* starts; the two time domains are never compared. Physics owns speed/pose. */
function stepScooterDriving(state, controls, grounded, dt) {
	if (!Number.isFinite(dt) || dt <= 0) return {
		...stepBrakes(state.brakes, {
			...controls,
			grounded
		}, 0),
		turbo: state.turboRemaining > 0
	};
	if (state.usesQueuedInput) {
		for (const event of state.inputQueue) edges(state, event, event.grounded, event.time);
		state.inputQueue.length = 0;
		if (controls.brake || controls.reverse) {
			state.turboRemaining = 0;
			state.lastGasRelease = -Infinity;
			state.gasConsumed = true;
		}
	} else edges(state, controls, grounded, state.clock);
	const elapsed = Math.min(.25, dt);
	state.turboRemaining = Math.max(0, state.turboRemaining - elapsed);
	state.clock += elapsed;
	const action = stepBrakes(state.brakes, {
		...controls,
		grounded
	}, elapsed);
	if (action.stopDrive) {
		state.turboRemaining = 0;
		state.lastGasRelease = -Infinity;
		state.gasConsumed = true;
	}
	return {
		...action,
		turbo: state.turboRemaining > 0
	};
}
/** Shared descent/slam forces, applied before scooter terrain integration. */
function applyScooterBraking(_state, k, action, _heldBrake, dt, clearance = 0) {
	applyBrakes(k, action, dt, 0, clearance);
}
//#endregion
//#region apollo11/controlHelp.ts
/** These badges mirror the current input scheme; they are instructions, not buttons. */
function controlHelp(vehicle, scheme) {
	const touch = scheme === "touch";
	const token = (label) => touch ? `<span class="control-icon">${label}</span>` : `<kbd>${label}</kbd>`;
	const gas = token(touch ? "Go" : "Space"), brake = token(touch ? "Brake" : "Shift");
	const left = token("←"), right = token("→"), direction = `${left} / ${right}`;
	const row = (action, description) => `<dt>${action}:</dt><dd>${description}</dd>`;
	const list = (rows) => `<dl class="control-list">${rows}</dl>`;
	const basic = row("Steer", direction + (touch ? "" : ` or ${token("A")} / ${token("D")}`)) + row("Gas", gas) + row("Brake", brake);
	const ground = row("Turbo", `Double-tap ${gas}.`) + row("Stop", `Hold ${brake}; braking builds with extra grip. Keep held through landing.`) + row("Reverse", `Stop, release ${brake}, then hold it again.`) + (vehicle === "scooter" ? row("Hop", `Tap ${left} + ${right} together.`) : "");
	const air = (vehicle === "lrv" ? row("Strafe", direction) : "") + row("Turn", `Hold ${gas} or ${brake} first, then ${direction}.`) + row("Trick", `Hold ${direction} first, then tap ${brake} to spin. Double-tap ${brake} for a barrel roll.${vehicle === "scooter" ? " Triple-tap for Superman." : ""} Keep ${brake} held to continue.`) + row("Descend", `Tap ${brake} for a steady descent; hold to descend further. Double-tap without a direction held to stop horizontal travel and slam down. Turbo cannot override the landing.`);
	return {
		basic,
		more: `<h4>On ground</h4>${list(ground)}<h4>In air</h4>${list(air)}<p class="fine">Drag to look; double-${touch ? "tap" : "click"} to reset. At the boundary, use ${touch ? "U-turn" : token("R")}.</p>`
	};
}
//#endregion
//#region apollo11/followCamera.ts
var verticalFollow = /* @__PURE__ */ new WeakMap();
/** Shared Apollo chase camera; callers retain their photo-scene camera. */
function followCamera(k, dt, ground, solids, position, look, initialized, orbit, distance, inspect = null, sceneActive = false) {
	const previous = verticalFollow.get(position), rapid = !k.grounded && k.downThrust && k.vy <= -BRAKE_TUNING.slamMinimumMps;
	if (initialized && !sceneActive && previous && (rapid || previous.rapid)) {
		const dy = k.y - previous.y;
		position.y += dy;
		look.y += dy;
	}
	verticalFollow.set(position, {
		y: k.y,
		rapid
	});
	const h = k.heading + orbit, desired = new position.constructor(k.x - Math.sin(h) * distance, k.y + 3.1, k.z - Math.cos(h) * distance);
	if (inspect) {
		const dx = k.x - inspect.x, dz = k.z - inspect.z, length = Math.max(1, Math.hypot(dx, dz));
		desired.set(k.x + dx / length * distance, k.y + 4.5, k.z + dz / length * distance);
	}
	desired.y = Math.max(desired.y, ground(desired.x, desired.z) + 1);
	const anchor = new position.constructor(k.x, k.y + 1.5, k.z), clearCamera = (p) => solids.every((s) => Math.abs(p.x - s.x) > s.hx + .35 || Math.abs(p.z - s.z) > s.hz + .35 || Math.abs(p.y - (s.y ?? 0)) > (s.hy ?? 0) + .35);
	for (let t = .1; t <= 1.001; t += .1) if (!clearCamera(anchor.clone().lerp(desired, t))) {
		desired.copy(anchor.clone().lerp(desired, Math.max(0, t - .1)));
		break;
	}
	if (!initialized) {
		position.copy(desired);
		look.set(k.x + Math.sin(h) * 2, k.y + 1, k.z + Math.cos(h) * 2);
		initialized = true;
	} else if (!sceneActive) position.lerp(desired, 1 - Math.exp(-dt * 6));
	if (!clearCamera(position)) position.copy(desired);
	position.y = Math.max(position.y, ground(position.x, position.z) + .6);
	if (!sceneActive) look.lerp(new position.constructor(k.x + Math.sin(h) * 2, k.y + 1, k.z + Math.cos(h) * 2), 1 - Math.exp(-dt * 6));
	if (inspect) look.set(inspect.x, ground(inspect.x, inspect.z) + 1.2, inspect.z);
	return initialized;
}
//#endregion
//#region apollo11/marsSurface.ts
var MARS_GRAVITY = 3.71;
//#endregion
//#region apollo11/jezero/drive.ts
/** Apollo's control pipeline and vehicle modules, with a Mars surface and gravity. */
function createDrive(dependencies, terrain, gravity = MARS_GRAVITY) {
	const { newBuggy, newScooter, newAttack, stepAttack, requestAttackHop, collide, VEHICLES, apolloVehicle, scooterTravelBoost } = dependencies;
	const { ground, solids, bounds } = terrain, buggy = newBuggy(), rover = createApolloLRVDriving(gravity), lrv = rover.newLRVDriving(), controls = newApolloControls(), scooterDrive = newScooterDriving();
	let scooter = newScooter(), vehicle = "perseverance", tricks = newApolloTricks("lrv"), longScooterBoost = false, scooterBoostSeconds = 4;
	const environment = {
		gravity,
		height: ground,
		collide: (b, f, r, bounce) => collide(b, f, r, bounce, solids, () => []),
		constrain: () => {},
		acceleration: 13,
		drag: .18,
		maxSpeed: SCOOTER_TUNING.expeditionMps,
		slopeGravity: .3,
		landingRetention: .94,
		hopSpeed: 5.6,
		diveJolt: 7,
		downAcceleration: 3,
		gasDoubleTap: false,
		letters: [],
		letterWord: "",
		groundContact: apolloScooterGroundContact
	};
	let ride = newAttack(false, environment);
	const route = (buttons, time) => {
		const c = routeApolloControls(controls, buttons, {
			grounded: buggy.grounded,
			speed: Math.hypot(buggy.vx, buggy.vz),
			scooter: vehicle === "scooter"
		}, time);
		if (c.freshAirBrake) resetApolloTricks(tricks, false, apolloVehicle(vehicle));
		if (c.hop) requestAttackHop(ride, buggy);
		return c;
	};
	const roverInput = expeditionRoverInput, scooterInput = expeditionScooterInput;
	function reset() {
		resetApolloControls(controls);
		rover.resetLRVDriving(lrv);
		resetScooterDriving(scooterDrive);
		resetApolloTricks(tricks, false, apolloVehicle(vehicle));
		ride = newAttack(false, environment);
		scooter = newScooter();
		buggy.downThrust = false;
		longScooterBoost = false;
		scooterBoostSeconds = 4;
	}
	function place(p) {
		reset();
		Object.assign(buggy, p, {
			heading: p.heading ?? 0,
			y: ground(p.x, p.z) + VEHICLES[vehicle].rideHeightM,
			vx: 0,
			vy: 0,
			vz: 0,
			grounded: true,
			spin: 0,
			steer: 0,
			airTurn: 0,
			lastHit: null
		});
		if (vehicle !== "scooter") rover.settleLRVDriving(lrv, buggy, {
			height: ground,
			solids
		});
	}
	return {
		buggy,
		lrv,
		scooterDrive,
		environment,
		rover,
		get scooterBoostSeconds() {
			return scooterBoostSeconds;
		},
		get scooter() {
			return scooter;
		},
		get tricks() {
			return tricks;
		},
		get vehicle() {
			return vehicle;
		},
		get profile() {
			return VEHICLES[vehicle];
		},
		reset,
		place,
		switchVehicle(next, p) {
			vehicle = next;
			tricks = newApolloTricks(apolloVehicle(next));
			place(p);
		},
		capture(buttons, time) {
			const c = route(buttons, time);
			if (vehicle !== "scooter") rover.queueLRVInput(lrv, {
				...roverInput(c),
				grounded: buggy.grounded,
				time
			});
			else queueScooterInput(scooterDrive, {
				...scooterInput(c),
				grounded: buggy.grounded,
				time
			});
			queueApolloTrickInput(tricks, {
				held: c.special,
				steer: c.steer,
				grounded: buggy.grounded,
				time
			});
		},
		step(buttons, dt, time, target) {
			const c = route(buttons, time);
			const steer = stepApolloTricks(tricks, dt, !buggy.grounded, tricks.active || tricks.recovery || tricks.inputQueue.some((e) => e.held) ? apolloTrickLandingSeconds(buggy, ground, VEHICLES[vehicle].rideHeightM, gravity) : Infinity).active ? 0 : c.steer;
			if (vehicle !== "scooter") rover.stepLRVDriving(lrv, buggy, {
				...roverInput(c),
				steer
			}, dt, {
				height: ground,
				solids,
				rocketTravel: {
					bounds,
					target
				}
			});
			else {
				const before = scooterDrive.turboRemaining, action = stepScooterDriving(scooterDrive, scooterInput(c), buggy.grounded, dt), travel = scooterTravelBoost(buggy, bounds, target);
				if (action.turbo && scooterDrive.turboRemaining > before) {
					scooterBoostSeconds = travel.seconds;
					longScooterBoost = travel.seconds > 4;
					scooterDrive.turboRemaining = travel.seconds - dt;
				}
				if (longScooterBoost && travel.approaching) {
					scooterDrive.turboRemaining = 0;
					action.turbo = false;
				}
				if (!action.turbo) longScooterBoost = false;
				applyScooterBraking(scooterDrive, buggy, action, c.brake, dt, action.slam ? buggy.y - ground(buggy.x, buggy.z) - VEHICLES[vehicle].rideHeightM : 0);
				environment.groundContact = action.braking ? apolloScooterBrakeGroundContact : apolloScooterGroundContact;
				const limit = action.turbo ? SCOOTER_TUNING.turboMps : SCOOTER_TUNING.expeditionMps;
				environment.maxSpeed = Math.max(limit, Math.hypot(buggy.vx, buggy.vz) - 4 * dt);
				environment.acceleration = action.turbo ? SCOOTER_TUNING.turboAcceleration : 13;
				if (buggy.grounded && !c.gas && !c.reverse && Math.hypot(buggy.vx, buggy.vz) < .3) buggy.heading -= c.steer * 1.8 * dt;
				stepAttack(ride, scooter, buggy, {
					...c,
					special: false,
					steer,
					airTurn: !buggy.grounded && c.brake && !action.stopDrive,
					gas: c.gas && !c.brake && !action.braking && !action.stopDrive,
					reverse: c.reverse && !c.brake && !action.stopDrive
				}, dt);
				scooter.down = buggy.downThrust = !buggy.grounded && action.downthrust;
			}
			if (buggy.grounded) stepApolloTricks(tricks, 0, false);
			return c;
		}
	};
}
//#endregion
export { APOLLO_CONTROL_TUNING, APOLLO_TRICK_TUNING, BRAKE_GRIP, BRAKE_TUNING, LRV_TUNING, ROVER_DESCENT, SCOOTER_GRIP_TUNING, SCOOTER_TUNING, apolloScooterBrakeGroundContact, apolloScooterGroundContact, apolloTrickLandingSeconds, applyBrakes, applyScooterBraking, brakeEdge, controlHelp, createApolloLRVDriving, createDrive, createRoverPhysics, expeditionRoverInput, expeditionScooterInput, followCamera, lrvBrakeStatus, lrvRocketAccess, lrvTravelTiming, lrvTurboStatus, newApolloControls, newApolloTricks, newBrakes, newLRVDriving, newScooterDriving, queueApolloTrickInput, queueLRVInput, queueScooterInput, resetApolloControls, resetApolloTricks, resetLRVDriving, resetScooterDriving, routeApolloControls, settleLRVDriving, stepApolloTricks, stepBrakes, stepLRVDriving, stepScooterDriving };
