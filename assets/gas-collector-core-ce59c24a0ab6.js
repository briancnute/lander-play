//#region src/systems/gasCollectorCamera.ts
/** Gravity-local framing shared by free-flight collectors, regardless of screen roll.
* Authoring an orb below the deck opts a gas course into the exploration policy. */
var gasCollectorViewHeight = (altitude) => 110 + Math.max(0, Math.abs(altitude) - 45) * .35;
var GAS_COLLECTOR_CAMERA = {
	viewHeight: gasCollectorViewHeight,
	maxHeight: 185,
	freeVertical: true
};
function isGasExplorationCollector(f) {
	return f.mode === "collector" && !!f.gasPlatform && f.orbs.some((o) => o.y < f.padY);
}
//#endregion
//#region src/systems/collectorGuide.ts
/** Arrows are a fallback for an empty view, never a competing instruction while
* any uncollected orb is visible. Arrow placement margins are a separate concern. */
function offscreenCollectorTarget(targets, craft, viewport) {
	const remaining = targets.filter((t) => !t.picked);
	if (remaining.some((t) => collectorTargetVisible(t, viewport))) return;
	return remaining.reduce((a, b) => !a || Math.hypot(b.x - craft.x, b.y - craft.y) < Math.hypot(a.x - craft.x, a.y - craft.y) ? b : a, void 0);
}
/** Shared by guidance and camera target selection, including partial orb edges. */
function collectorTargetVisible(t, viewport) {
	const r = t.screenRadius ?? 0;
	return !t.picked && t.depth >= -1 && t.depth <= 1 && t.screenX + r >= 0 && t.screenX - r <= viewport.width && t.screenY + r >= 0 && t.screenY - r <= viewport.height;
}
//#endregion
//#region src/systems/collectorCamera.ts
var COLLECTOR_SIDE_PADDING = .04;
var COLLECTOR_PICKUP_HOLD = .65;
var clamp$1 = (n, a, b) => Math.max(a, Math.min(b, n));
var smooth$1 = (n, a, b) => {
	const t = clamp$1((n - a) / (b - a), 0, 1);
	return t * t * (3 - 2 * t);
};
var mix = (a, b, t) => a + (b - a) * t;
/** Exploration has separate axis rules: scroll sideways only as the pilot
* traverses toward an offscreen destination, and anticipate vertical velocity.
* Pickups never drive zoom. Visible orbs take precedence over unseen ones. */
function stepCollectorCamera(previous, f, aspect, dt, profile) {
	if (dt <= 0) return previous;
	const elapsed = Math.min(.1, dt), oldWidth = previous.height * aspect;
	const remaining = f.orbs.map((o, id) => ({
		...o,
		id
	})).filter((o) => !o.picked);
	const visible = (o) => o.visible ?? (Math.abs(o.x - previous.x) <= oldWidth * .5 && Math.abs(o.y - previous.y) <= previous.height * .5);
	const inMargin = (o) => o.horizontalSafe ?? Math.abs(o.x - previous.x) <= oldWidth * .46;
	const onScreen = remaining.filter(visible), pool = onScreen.length ? onScreen : remaining;
	const candidates = pool.length ? pool : [{
		id: -1,
		x: f.padX,
		y: f.padY + 3,
		picked: false
	}];
	const score = (o) => Math.hypot(o.x - f.x, o.y - f.y);
	const nearest = candidates.reduce((a, b) => score(a) <= score(b) ? a : b);
	const retained = candidates.find((o) => o.id === previous.target);
	const next = retained && score(retained) <= score(nearest) * 1.2 ? retained : nearest;
	const oldTarget = previous.target !== void 0 && previous.target >= 0 ? f.orbs[previous.target] : void 0;
	const hold = oldTarget?.picked ? previous.hold === void 0 ? COLLECTOR_PICKUP_HOLD : Math.max(0, previous.hold - elapsed) : 0;
	const target = hold > 0 ? {
		...oldTarget,
		id: previous.target
	} : next;
	const leadVy = mix(previous.leadVy ?? 0, f.vy ?? 0, 1 - Math.exp(-elapsed * 2.5));
	const lead = clamp$1(leadVy * 1.2, -previous.height * .22, previous.height * .22);
	const altitude = f.y - f.padY, predictedAltitude = altitude + lead;
	const desiredHeight = Math.min(profile.maxHeight, Math.max(profile.viewHeight(altitude), profile.viewHeight(predictedAltitude)));
	const oldVh = previous.vh ?? 0;
	const vh = oldVh + clamp$1(clamp$1(Math.log(desiredHeight / previous.height) * .6, -.12, .12) - oldVh, -.05 * elapsed, .05 * elapsed);
	const height = previous.height * Math.exp((oldVh + vh) * .5 * elapsed), width = height * aspect;
	let goal = hold > 0 || onScreen.some(inMargin) ? previous.x : collectorHorizontalGoal(previous.x, f.x, target.x, width, f.vx);
	if (!remaining.length && hold === 0 && Math.abs(f.x - f.padX) < width * .35) {
		const padExtent = (f.padHalfWidth ?? 9) + 2;
		const left = Math.min(f.x - 6, f.padX - padExtent), right = Math.max(f.x + 6, f.padX + padExtent);
		goal = right - left <= width * .8 ? clamp$1(f.padX, right - width * .4, left + width * .4) : previous.x;
	}
	const oldVx = previous.vx ?? 0;
	const vx = oldVx + clamp$1(clamp$1((goal - previous.x) * 2, -width * .25, width * .25) - oldVx, -width * .3 * elapsed, width * .3 * elapsed);
	const x = previous.x + (oldVx + vx) * .5 * elapsed;
	const groundY = f.padY + height * .25, predictedY = f.y + lead;
	const travelY = clamp$1(groundY, predictedY - height * .1, predictedY + height * .1);
	const altitudeRelease = smooth$1((profile.freeVertical ? Math.abs(altitude) : Math.max(0, altitude)) / height, .05, .2);
	const launchRelease = profile.freeVertical ? Math.max(previous.launchRelease ?? 0, altitudeRelease) : void 0;
	const goalY = mix(groundY, travelY, launchRelease ?? altitudeRelease);
	return {
		x,
		y: mix(previous.y, goalY, 1 - Math.exp(-elapsed * 4)),
		height,
		target: target.id,
		vx,
		vh,
		leadVy,
		launchRelease,
		hold: hold > 0 ? hold : void 0
	};
}
/** A 4% reveal margin is an orb constraint, not a craft-following constraint. */
function collectorHorizontalGoal(previous, craft, target, width, velocity) {
	const side = Math.sign(target - previous), beyond = Math.abs(target - previous) - width * (.5 - COLLECTOR_SIDE_PADDING);
	if (beyond <= 0 || velocity * side <= 1) return previous;
	const travel = (craft - previous) * side - width * .2;
	return previous + side * Math.max(0, Math.min(beyond, travel));
}
/** Finish the journey home before handing a wide collector to precision landing.
* Otherwise the landing camera's safety fit would reveal an offscreen HOME in
* one frame at the last pickup. These margins match its actual-geometry fit. */
function collectorLandingReady(frame, flight, aspect, padHalfWidth) {
	const halfW = frame.height * Math.max(.2, aspect) * .43, halfH = frame.height * .42;
	return Math.abs(flight.x - frame.x) + 6 <= halfW && Math.abs(flight.padX - frame.x) + padHalfWidth + 2 <= halfW && Math.abs(flight.y - frame.y) + 6 <= halfH && Math.abs(flight.padY - frame.y) + 2 <= halfH;
}
//#endregion
//#region src/systems/prokofievCourse.ts
/** Authored, compressed crater cross-section in game metres; not a surveyed DEM. */
var PROKOFIEV = {
	id: "prokofiev",
	minX: -360,
	maxX: 360,
	maxY: 360,
	viewHeight: 110,
	par: 130,
	recordKey: "astra.flightV3.mercury.prokofiev.crater-v1.records.v1"
};
var isProkofiev = (f) => f.worldId === "mercury" && f.stage.site === PROKOFIEV.id;
/** Widen smoothly above the lower crater, retaining rim context near the ceiling.
* Approach magnification fades out with altitude, including a climb after collecting. */
function prokofievViewHeight(altitude, approach = false) {
	const climb = Math.max(0, Math.min(PROKOFIEV.maxY, altitude) - 70);
	return PROKOFIEV.viewHeight + .8 * climb * climb / (climb + 30) - (approach ? 30 * Math.max(0, 1 - climb / 80) : 0);
}
function prokofievHeight(x, z = 0) {
	const radius = Math.hypot(x, z * .8), wall = Math.max(0, (radius - 265) / 105);
	const rough = (.8 * Math.sin(x * .043 + z * .03) + .45 * Math.sin(x * .137 - z * .067)) * (1 - Math.exp(-(x * x + z * z) / 350));
	return Math.min(135, wall * wall * 110) + rough;
}
prokofievHeight(-210) + 13;
/** Suppress the hint whenever ANY remaining target is on screen, including its visible edges. */
function prokofievGuide(targets, craft, viewport) {
	const left = 24, right = viewport.width - 24, top = viewport.top ?? 68, bottom = viewport.height - (viewport.bottom ?? 92);
	const target = offscreenCollectorTarget(targets, craft, viewport);
	if (!target) return null;
	const cx = (left + right) / 2, cy = (top + bottom) / 2, dx = target.screenX - cx, dy = target.screenY - cy;
	const scale = Math.min((right - left) / 2 / Math.max(.001, Math.abs(dx)), (bottom - top) / 2 / Math.max(.001, Math.abs(dy)));
	return {
		x: cx + dx * scale,
		y: cy + dy * scale,
		angle: Math.atan2(dy, dx),
		distance: Math.round(Math.hypot(target.x - craft.x, target.y - craft.y))
	};
}
//#endregion
//#region src/systems/prokofievCamera.ts
/** Preserve the crater scale profile; exploration axes share one camera policy. */
function stepProkofievCamera(previous, f, aspect, dt) {
	return stepCollectorCamera(previous, f, aspect, dt, {
		viewHeight: prokofievViewHeight,
		maxHeight: prokofievViewHeight(PROKOFIEV.maxY)
	});
}
//#endregion
//#region src/systems/mercuryCamera.ts
/** Critically damped follow: position and velocity remain continuous on reversal. */
function followCamera(position, velocity, target, dt, rate) {
	const offset = position - target, decay = Math.exp(-rate * dt), term = (velocity + rate * offset) * dt;
	return {
		position: target + (offset + term) * decay,
		velocity: (velocity - rate * term) * decay
	};
}
//#endregion
//#region src/systems/landerZoom.ts
var DEFAULT_LANDER_ZOOM = {
	height: 46,
	close: 2.1,
	seconds: 2.7
};
//#endregion
//#region src/systems/landingCamera.ts
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var smooth = (v) => {
	const u = clamp(v, 0, 1);
	return u * u * (3 - 2 * u);
};
/** Scenery uses the same angle curve on both sides of the final-pickup handoff. */
var landingAngleBlend = (zoom, close) => smooth((zoom - 1) / Math.max(.001, close - 1));
/** Retain the incoming lens/dolly balance, including wide portrait collection shots. */
function createLandingProjection(zoom, opticalZoom) {
	return {
		logScale: Math.log(opticalZoom / Math.max(1, zoom)),
		velocity: 0
	};
}
function stepLandingProjection(previous, dt, settled) {
	if (dt <= 0 || settled) return previous;
	const elapsed = Math.min(.1, dt), next = followCamera(previous.logScale, previous.velocity, 0, elapsed, 1);
	return {
		logScale: previous.logScale + clamp(next.position - previous.logScale, -.12 * elapsed, .12 * elapsed),
		velocity: clamp(next.velocity, -.12, .12)
	};
}
/** Positive acceleration points down. A braking trajectory that stops above the pad has no contact. */
function landingContactTime(height, vy, acceleration) {
	if (height <= 0) return 0;
	const speed = -vy;
	if (Math.abs(acceleration) < 1e-6) return speed > 0 ? height / speed : Infinity;
	const discriminant = speed * speed + 2 * acceleration * height;
	if (discriminant < 0) return Infinity;
	const denominator = speed + Math.sqrt(discriminant);
	return denominator > 0 ? 2 * height / denominator : Infinity;
}
function createLandingCamera(x, y, height, f) {
	return {
		x,
		y,
		height,
		vx: 0,
		vy: 0,
		vh: 0,
		phase: "wide",
		angleBlend: landingAngleBlend(120 / height, (f.settings ?? DEFAULT_LANDER_ZOOM).close),
		contactTime: Infinity,
		time: f.time,
		craftVy: f.vy,
		acceleration: f.gravity,
		settledAltitude: 0
	};
}
/** Camera centre constraints reserve space for instruments and touch controls.
* A prediction buffer limits close-ups before the craft reaches an edge.
* The final hard fit is for initial framing, resize and unexpected motion; it never pans abruptly. */
function stepLandingCamera(previous, f, dt) {
	const s = { ...previous }, settings = f.settings ?? DEFAULT_LANDER_ZOOM;
	const elapsed = f.time - s.time;
	if (elapsed > 0 && elapsed < .5) {
		const limit = Math.max(120, f.gravity * 6);
		const observed = clamp(-(f.vy - s.craftVy) / elapsed, -limit, limit);
		s.acceleration += (observed - s.acceleration) * (1 - Math.exp(-elapsed * 5));
	}
	s.time = f.time;
	s.craftVy = f.vy;
	const altitude = f.y - f.padY - f.foot;
	s.contactTime = landingContactTime(altitude, f.vy, s.acceleration);
	const horizon = settings.seconds + 1.2;
	const abort = f.vy > 2 && (s.phase === "settled" ? altitude > s.settledAltitude + 12 : altitude > settings.height + 30);
	if (!f.enabled || abort) s.phase = "wide";
	else if (s.phase === "wide" && f.vy <= .5 && (altitude <= settings.height + 20 || s.contactTime <= horizon)) s.phase = "approach";
	if (s.phase === "settled" && altitude > 4) s.phase = "approach";
	if (s.phase === "approach" && altitude <= 1) {
		s.phase = "settled";
		s.settledAltitude = altitude;
	}
	const approach = s.phase !== "wide", settled = s.phase === "settled";
	const closeHeight = f.fixedScale ? f.wideHeight : 120 / settings.close;
	const px = f.x + f.vx * .65;
	const left = Math.min(f.padX - f.padHalfWidth - 2, f.x - 6, px - 6), right = Math.max(f.padX + f.padHalfWidth + 2, f.x + 6, px + 6);
	const bottom = Math.min(f.padY - 5, f.y - 6), top = Math.max(f.padY + 5, f.y + 12);
	const aspect = Math.max(.2, f.aspect);
	const fitting = Math.max((right - left) / (.8 * aspect), (top - bottom) / .72);
	const desiredHeight = approach ? Math.max(closeHeight, Math.min(s.height, fitting)) : Math.max(s.height, f.wideHeight);
	const closing = approach && desiredHeight < s.height - .01;
	const desiredX = closing ? clamp(f.padX, right - desiredHeight * aspect * .4, left + desiredHeight * aspect * .4) : s.x;
	const desiredY = closing ? clamp(f.padY + desiredHeight * .22, top - desiredHeight * .38, bottom + desiredHeight * .34) : s.y;
	const seconds = Math.max(2.7, settings.seconds), rate = 3 / seconds;
	const activeDt = Math.max(0, Math.min(.1, dt));
	const move = (position, velocity, target, limit) => {
		if (activeDt === 0) return {
			position,
			velocity
		};
		const next = followCamera(position, velocity, target, activeDt, rate);
		return {
			position: position + clamp(next.position - position, -limit * activeDt, limit * activeDt),
			velocity: clamp(next.velocity, -limit, limit)
		};
	};
	const logHeight = Math.log(s.height), targetLog = Math.log(desiredHeight);
	if (activeDt > 0 && !settled) {
		const error = targetLog - logHeight, pace = 2.7 / seconds;
		const targetVelocity = clamp(error * .6 * pace, -.12 * pace, .3);
		const velocity = s.vh + clamp(targetVelocity - s.vh, -.06 * pace * activeDt, .06 * activeDt);
		const delta = (s.vh + velocity) * .5 * activeDt;
		if (delta !== 0) s.height = Math.max(closeHeight, Math.exp(logHeight + delta));
		s.vh = velocity;
		if (s.height === closeHeight && s.vh < 0) s.vh = 0;
	} else if (settled) s.vh = 0;
	if (!settled) {
		const x = move(s.x, s.vx, desiredX, s.height * .08);
		const y = move(s.y, s.vy, desiredY, s.height * .08);
		s.x = x.position;
		s.vx = x.velocity;
		s.y = y.position;
		s.vy = y.velocity;
	} else {
		s.vx = 0;
		s.vy = 0;
	}
	const fittedHeight = Math.max(s.height, (f.x + 6 - s.x) / (.43 * aspect), (s.x - f.x + 6) / (.43 * aspect), (f.padX + f.padHalfWidth + 2 - s.x) / (.43 * aspect), (s.x - f.padX + f.padHalfWidth + 2) / (.43 * aspect), (f.y + 6 - s.y) / .42, (f.padY + 2 - s.y) / .42, (s.y - f.y + 6) / .42, (s.y - f.padY + 2) / .42);
	if (fittedHeight > s.height) {
		s.height = fittedHeight;
		s.vh = Math.max(0, s.vh);
	}
	if (!settled) s.angleBlend = landingAngleBlend(120 / s.height, settings.close);
	return s;
}
//#endregion
//#region src/systems/moonFlightCamera.ts
/** Camera-only presentation. Distances and heights are relative to the flight
* pad; this never alters measured terrain or the flight/contact simulation. */
function moonFlightCamera(site, zoom, closeZoom, x, targetY, height, approachBlend) {
	const distance = 120 / (2 * Math.tan(20 * Math.PI / 180)) / zoom;
	const u = Math.max(0, Math.min(1, (zoom - 1) / Math.max(.001, closeZoom - 1))), blend = approachBlend ?? u * u * (3 - 2 * u);
	const wide = site === "aristarchus" ? -.12 : .1595;
	let pitch = wide + (.24 - wide) * blend;
	for (let pass = 0; pass < 8; pass++) {
		const z = distance * Math.sqrt(1 - pitch * pitch);
		let safe = pitch;
		for (let i = 1; i <= 8; i++) {
			const t = i / 8, ground = height(x, z * t);
			if (Number.isFinite(ground)) safe = Math.max(safe, (ground + 6 * t - targetY) / (distance * t));
		}
		safe = Math.min(.8, safe);
		if (safe <= pitch + 1e-5) break;
		pitch = safe;
	}
	return {
		y: targetY + distance * pitch,
		z: distance * Math.sqrt(1 - pitch * pitch)
	};
}
//#endregion
//#region src/systems/calorisPresentation.ts
var TRIAL_ZOOM_OPEN_SECONDS = 2.6;
var TRIAL_ZOOM_CLOSE_SECONDS = 2.7;
var smoothCamera = (t) => {
	return (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, t)))) / 2;
};
//#endregion
//#region src/systems/flightV2Stages.ts
/** Position never changes magnification. The approach remains the approved 1.5×. */
function flightV2ViewHeight(zoom) {
	return 120 / Math.max(1, Math.min(1.5, zoom));
}
//#endregion
//#region src/data/tuning.ts
/**
* tuning.ts — the frozen feel, as typed constants.
*
* Every number here is copied EXACTLY from `docs/proven_values.md` and the two
* canonical rigs (`lander_src/rigs/lander_feel_rig_v3.html`,
* `payload_rig_v1.html`). These values are LAW: the port reproduces them, it does
* not round, "improve", or drift them. If a change would alter the feel, stop and
* flag it (CLAUDE.md).
*
* Grouped to mirror proven_values' section numbers so any value is easy to
* cross-check against the source of truth.
*/
var TUNING = {
	LATERAL: 13,
	BURN_K: .4,
	FUEL_MAX: 100,
	SAFE_VY: 2.5,
	SAFE_VX: 1.6,
	SAFE_ANG: .17,
	SUBSTEPS: 3,
	/**
	* ROT_RATE — rotation speed, rad/s (ROTATE / HYBRID).
	*
	* 2026-08-10: raised 1.7 → 2.5 on Brian's call — *"i think 2.5 should be the default rotation —
	* it always felt sluggish."* This IS one of the frozen values in `docs/proven_values.md`, and it
	* is being changed deliberately by the person who tuned it, not drifted into. The doc records the
	* change and the reason; nothing else in the feel moves with it.
	*
	* What it touches: how fast you can AIM, and therefore how quickly you can level up before a
	* touchdown gate — it makes landings a shade more forgiving, and slightly CHEAPER, since ROT_BURN
	* is charged per second of turning and you now spend fewer of them. It cannot move thrust,
	* gravity, fall speed, or any contact tolerance.
	*/
	ROT_RATE: 2.5,
	/** the rate this game shipped with, kept ONLY so an old save's crafts can be recognised as
	*  never-deliberately-set and carried up to the new default — see MIGRATIONS[1]. */
	LEGACY_ROT_RATE: 1.7,
	LEVEL_RATE: 1.3,
	ROT_BURN: .8,
	STRAFE_BURN_K: .5,
	AUTOLVL_BURN_K: 3,
	LV_TRIGGER: 4,
	LV_FUEL_K: 2,
	LV_RATE: 22,
	LV_ANG: 3,
	TH_MULT: [
		.95,
		1.75,
		3.4
	],
	TH_ABS: [
		5,
		14,
		25
	],
	G_REF: 9.81,
	/**
	* ROT_ENV — the per-craft ROTATION envelope (Brian 2026-08-05: "we should add a rotate speed
	* option to craft selections similar to how we have the throttle adjustability on custom crafts.
	* users may like zippier rotations or not, it may depend though").
	*
	* Same shape and same contract as TH_ENV: a craft may tune inside it and can never leave it, so
	* a customised ship is always flyable and the landing gates stay makeable. The shipped ROT_RATE
	* (1.7 rad/s) sits deliberately near the middle — a snappy craft turns about twice as fast as a
	* heavy one, which is a real difference to fly without either end being unusable.
	*
	* COSMETIC-ADJACENT, NOT LAW: rotation speed is not one of the six proven values. It changes how
	* quickly you can AIM, never how hard you thrust or how fast you fall, so it cannot move the
	* frozen feel — the same reason the thrust ENVELOPE was allowed to exist at all.
	*/
	ROT_ENV: [.9, 4],
	TH_ENV: {
		low: [.4, 3],
		med: [1, 5],
		high: [2.1, 14]
	},
	AIR_DRAG_K: .32,
	DIR_FREQ: .15,
	GUST_A: .35,
	GUST_B: .18,
	GUST_FA: .6,
	GUST_FB: 1.1,
	DEVIL_PERIOD: 13,
	DEVIL_DUR: 6,
	DEVIL_R_FRAC: .16,
	DEVIL_STRENGTH: 11,
	DEVIL_DRAG_K: 1.5,
	BOOST_MULT: 3,
	BOOST_DUR: 6,
	CALM_WIND: .15,
	CALM_DUR: 4,
	FUELCELL_ADD: 35,
	CHUTE_DRAG: 7,
	HEAVY_FUEL: 1.25,
	CHUTE_WIND: .3,
	FOOT_M: 2.73,
	LEG_SPAN: 2.8,
	SETTLE_DUR: .9,
	TIME_PAR_C: 20,
	AIR_PAR_K: .12,
	TIME_HALF: 1.3,
	FUEL_EXP: .6,
	/**
	* REWEIGHTED 2026-08-12 (Brian: "reduce the 'number of thrusts' penalty or weighting for the
	* lander. softness is key, and if you nail softness, and don't use a ton of fuel, and don't take
	* forever, it should be a good grade."). Before this, thrust discipline was effectively 0.175 of
	* the grade — MORE than softness at 0.15, the exact inversion of what he asked the game to value.
	* Now softness is the biggest slice, time and fuel stay real, and burn-counting is a light touch:
	* more burns allowed before it bites (PAR 4 → 6), a gentler decay (HALF 8 → 10), and only a
	* quarter of the fuel-economy slice (see scoring.ts) — effectively 0.075 of the grade.
	*/
	THRIFT_PAR: 6,
	THRIFT_HALF: 10,
	SOFT_CAP_MAG: 3,
	W_TIME: .3,
	W_FUELECON: .3,
	W_SOFT: .4,
	Z_ALT: 30,
	Z_MULT: 1.5,
	Z_SPD: 1,
	BG_ENLARGE: .82,
	WORLD_H_M: 120,
	START_ALT_FRAC: .86,
	START_DX: -14,
	PAD_W_M: 18,
	LANDER_W_M: 4.2,
	GROUND_BASE: 24,
	PLATFORM_Y: 24
};
//#endregion
//#region src/systems/camera.ts
/**
* camera.ts — the single altitude-triggered zoom + the parallax depth law. PURE.
* Ported from `lander_feel_rig_v3.html` camera() (proven_values §9) and the depth-layer
* law (proven_values §10). Anti-dizzy by design: one threshold, a gentle ease.
*
*   target = alt < Z.alt ? Z.mult : 1
*   zoom  += (target − zoom) · min(1, dt · Z.spd)
*   f(depth) = 1 + (zoom − 1) · depth       // parallax displacement factor
*/
/** Ease `current` toward `target` by one `dt` (seconds). Snaps once dt·Z.spd ≥ 1 (§9). */
function easeZoom(current, target, dt, t = TUNING) {
	return current + (target - current) * Math.min(1, dt * t.Z_SPD);
}
//#endregion
//#region src/systems/collectorScreenBoundary.ts
/** End a lateral departure, not a camera resize, paused frame or pre-launch view.
* The whole hull must cross an edge after it has been visible in this viewport. */
function stepCollectorScreenBoundary(previous, f) {
	const worldX = f.worldX ?? f.x;
	const visible = f.x + f.radius >= 0 && f.x - f.radius <= f.width;
	if (!previous || previous.width !== f.width || previous.height !== f.height || f.time < previous.time) return {
		...f,
		worldX,
		armed: visible,
		failed: false
	};
	if (f.time <= previous.time) return previous;
	const outward = f.x < 0 ? worldX < previous.worldX - 1e-7 : worldX > previous.worldX + 1e-7;
	return {
		width: f.width,
		height: f.height,
		time: f.time,
		worldX,
		armed: previous.armed || visible,
		failed: previous.armed && !visible && outward
	};
}
//#endregion
//#region src/data/moonFlightSites.ts
/** Approved Moon flight homes. Old trq/shk/crg identities remain historical. */
var MOON_FLIGHT_SITES = {
	shkr: {
		id: "shkr",
		home: "moon/shkr",
		terrainId: "shackleton",
		mode: "lander",
		lane: "land",
		name: "Shackleton Rim",
		anchor: {
			latDeg: -89.77932620903054,
			lonDeg: -156.38075677026694,
			heightM: 1738.0306302216986
		}
	},
	ari: {
		id: "ari",
		home: "moon/ari",
		terrainId: "aristarchus",
		mode: "collector",
		lane: "collect",
		name: "Aristarchus",
		anchor: {
			latDeg: 23.83425610595356,
			lonDeg: -47.91714220561903,
			heightM: -1830.25390625
		}
	}
};
//#endregion
//#region src/data/jupiterActivityContract.ts
/** Stable Jupiter identities. Engine support does not imply release availability. */
var JUPITER_ACTIVITY_CONTRACT = {
	grs: {
		home: "jupiter/grs",
		legacySite: "jupiter_grs",
		mode: "lander",
		name: "Great Red Spot Overlook"
	},
	pole: {
		home: "jupiter/pole",
		legacySite: "jupiter_pole",
		mode: "collector",
		name: "Polar Cyclone Ring"
	},
	moons: {
		home: "jupiter/moons",
		activity: "remote-moons",
		destination: "jupiter-moons",
		name: "Galilean moons"
	}
};
//#endregion
//#region src/data/worlds.ts
var WORLDS = {
	moon: {
		/**
		* ⚠️ THRUST ×2 from 2026-08-13, at Brian's instruction: *"moon should have X2 thrust boost, so
		* you can simply move around quicker (the g-relative thrust just feels slow)."* Purely
		* g-relative thrust on the lightest world nets +1.21 m/s² of climb on MID — correct arithmetic
		* that feels like wading. This is the one world that gets a lift.
		*/
		/**
		* THE MOON'S ×2 IS AN ORB NOW (Brian 2026-08-13: *"the X2 should be an orb that when collected,
		* gives us that X2"*). It shipped for one day as `thrustMul: 2` — a permanent lift on every
		* craft — which answered *"the g-relative thrust just feels slow"* by deleting the problem. A
		* pickup is the better answer: the same speed, but you have to go and take it.
		*
		* ×2 → ×3 the same day, once he flew it: *"make it a X3."* An orb you cross a level for has to
		* be worth crossing the level for, and six seconds of ×2 read as merely brisk. The Moon and
		* Venus now hit equally hard — which is fine, because they answer different problems (Venus
		* punches through soup, the Moon just goes).
		*/
		id: "moon",
		name: "MOON",
		g: 1.62,
		air: 0,
		wind: 0,
		gust: 0,
		platform: false,
		boostMul: 3,
		accent: "#d8dce6",
		sky: "#05060c",
		gnd: "#1b1d24",
		desc: "Still & airless",
		spinMul: .45,
		sites: [
			{
				id: "shk",
				name: "SHACKLETON CONNECTING RIDGE",
				skin: "day"
			},
			{
				id: "trq",
				name: "TRANQUILITY BASE",
				skin: "day"
			},
			{
				id: "tyc",
				name: "TYCHO",
				game: "collect",
				skin: "day"
			},
			{
				id: "fra",
				name: "CONE CRATER",
				game: "play",
				scene: "Fra",
				skin: "day"
			},
			{
				id: "ch3",
				name: "STATIO SHIV SHAKTI",
				skin: "day",
				survey: true
			},
			{
				id: "ari",
				name: MOON_FLIGHT_SITES.ari.name.toUpperCase(),
				game: "collect",
				skin: "day"
			},
			{
				id: "had",
				name: "HADLEY RILLE",
				game: "play",
				scene: "Bounder",
				skin: "day"
			},
			{
				id: "sch",
				name: "SCHRÖDINGER BASIN",
				skin: "day",
				survey: true
			},
			{
				id: "ori",
				name: "ORIENTALE BASIN",
				skin: "day",
				survey: true
			},
			{
				id: "mar",
				name: "MARIUS HILLS",
				skin: "day",
				survey: true
			},
			{
				id: "shkr",
				name: MOON_FLIGHT_SITES.shkr.name.toUpperCase(),
				skin: "day"
			}
		]
	},
	mercury: {
		id: "mercury",
		name: "MERCURY",
		g: 3.7,
		air: 0,
		wind: 0,
		gust: 0,
		platform: false,
		accent: "#b8a894",
		sky: "#0a0a10",
		gnd: "#2a2620",
		desc: "Scorched & cratered",
		spinMul: .3,
		sites: [
			{
				id: "cal",
				name: "CALORIS BASIN",
				skin: "day"
			},
			{
				id: "pro",
				name: "RETIRED MERCURY COURSE",
				skin: "dusk",
				survey: true
			},
			{
				id: "tol",
				name: "TOLKIEN CRATER",
				skin: "night",
				survey: true
			},
			{
				id: "rup",
				name: "DISCOVERY RUPES",
				skin: "day",
				survey: true
			},
			{
				id: "wtr",
				name: "THE WEIRD TERRAIN",
				game: "collect",
				skin: "day"
			},
			{
				id: "ter",
				name: "THE TERMINATOR",
				game: "play",
				skin: "dusk",
				survey: true
			},
			{
				id: "lanes",
				name: "THE DUSK LINE",
				game: "play",
				scene: "Lanes",
				skin: "night"
			},
			{
				id: "lanes2",
				name: "THE DUSK LINE · HARD",
				game: "play",
				scene: "Lanes2",
				skin: "dusk"
			},
			{
				id: "montes",
				name: "CALORIS MONTES",
				game: "play",
				scene: "Montes",
				skin: "day"
			},
			{
				id: "rach",
				name: "RACHMANINOFF BASIN",
				skin: "dusk",
				survey: true
			},
			{
				id: "deg",
				name: "DEGAS CRATER",
				skin: "day",
				survey: true
			},
			{
				id: "dusk",
				name: "TERMINATOR ZONE",
				game: "play",
				skin: "dusk"
			},
			{
				id: "prokofiev",
				name: "PROKOFIEV",
				game: "collect",
				skin: "night"
			}
		]
	},
	mars: {
		/**
		* ⚠️ WIND RAISED 2026-08-13 at Brian's instruction: *"mars wind should be much stronger and we
		* should feel it, such that it's not possible to land during a wind gust."* `wind` 14 → 19 and
		* `gust` 0.5 → 1.15, but the change that MATTERS is `windK`: at air 0.12 the old coupling took
		* 26 s to move you, so 14 m/s of wind was a number on a readout rather than a force. Now a gust
		* genuinely shoves you and you have to wait one out.
		*/
		/**
		* `devil` NOW MEANS "THIS PLACE HAS WEATHER", and `storm` says which kind (Brian 2026-08-13:
		* *"the idea is we have to time our approach/landing such that we arent in a windstorm"*).
		*
		* A dust devil is a vortex at a PLACE — you beat it by being somewhere else. Brian's sandstorm
		* is the WHOLE corridor, so you beat it by being somewhere else IN TIME, which is the better
		* puzzle and the one he asked for. With `storm` on, the vortex physics stands down and the
		* corridor-wide wind takes over; the per-site `devil: false` opt-outs still mean exactly what
		* they always did — Valles is shelter, the polar cap is still, Olympus is the trainer — so the
		* level design is untouched. The devil's code, tuning and tests all stay (docs/PARKING_LOT.md).
		*/
		id: "mars",
		name: "MARS",
		g: 3.71,
		air: .12,
		wind: 11,
		gust: 1.15,
		platform: false,
		devil: true,
		windK: .9,
		storm: true,
		accent: "#ff7a50",
		sky: "#1c0f0a",
		gnd: "#3a1d12",
		desc: "The rusted world",
		spinMul: 1.1,
		sites: [
			{
				id: "vm",
				name: "OLYMPUS MONS",
				skin: "day",
				devil: false,
				survey: true
			},
			{
				id: "jez",
				name: "JEZERO CRATER DELTA",
				skin: "dusk"
			},
			{
				id: "vmar",
				name: "VALLES MARINERIS",
				game: "collect",
				skin: "day",
				devil: false
			},
			{
				id: "gale",
				name: "MOUNT SHARP",
				game: "collect",
				skin: "dusk",
				devil: false
			},
			{
				id: "vik",
				name: "CHRYSE PLANITIA",
				skin: "day",
				survey: true
			},
			{
				id: "pc",
				name: "NORTH POLAR CAP",
				skin: "day",
				devil: false,
				hazard: "freeze",
				survey: true
			},
			{
				id: "tp",
				name: "TWIN PEAKS",
				game: "collect",
				skin: "day"
			},
			{
				id: "canyon",
				name: "KASEI VALLES",
				game: "play",
				scene: "Canyon",
				skin: "day",
				devil: false
			},
			{
				id: "heli",
				name: "INGENUITY",
				game: "play",
				scene: "Heli",
				skin: "day",
				devil: false,
				survey: true
			},
			{
				id: "rally",
				name: "MERIDIANI PLANUM",
				game: "play",
				scene: "Rover",
				skin: "day",
				devil: false
			},
			{
				id: "hel",
				name: "HELLAS BASIN",
				skin: "day",
				survey: true
			},
			{
				id: "med",
				name: "MEDUSAE FOSSAE",
				skin: "dusk",
				survey: true
			},
			{
				id: "uto",
				name: "UTOPIA PLANITIA",
				skin: "day",
				survey: true
			}
		]
	},
	earth: {
		id: "earth",
		name: "EARTH",
		g: 9.81,
		air: 1,
		wind: 4,
		gust: .3,
		platform: false,
		accent: "#6fd0ff",
		sky: "#0a1622",
		gnd: "#143a28",
		desc: "The home control",
		spinMul: 1.5,
		sites: [
			{
				id: "vic",
				name: "VICTORIA FALLS",
				skin: "day"
			},
			{
				id: "uyu",
				name: "SALAR DE UYUNI",
				skin: "dusk"
			},
			{
				id: "aur",
				name: "THE AURORA",
				game: "collect",
				skin: "night"
			},
			{
				id: "gbr",
				name: "GREAT BARRIER REEF",
				skin: "day"
			},
			{
				id: "rio",
				name: "HARBOUR OF RIO",
				skin: "dusk"
			},
			{
				id: "eve",
				name: "EVEREST",
				skin: "dusk"
			},
			{
				id: "par",
				name: "PARÍCUTIN",
				skin: "dusk"
			},
			{
				id: "gcy",
				name: "GRAND CANYON",
				game: "collect",
				skin: "dusk"
			},
			{
				id: "mtm",
				name: "MOUNT MITCHELL",
				skin: "day"
			},
			{
				id: "fuji",
				name: "MOUNT FUJI",
				skin: "day"
			}
		]
	},
	venus: {
		id: "venus",
		name: "VENUS",
		g: 8.87,
		air: 5.5,
		wind: 1,
		gust: .2,
		platform: false,
		accent: "#ffd27f",
		sky: "#1c1406",
		gnd: "#3a2c10",
		desc: "Crushing amber hell",
		spinMul: -.32,
		haze: .26,
		sites: [
			{
				id: "ven",
				name: "VENERA PLAINS",
				skin: "day"
			},
			{
				id: "maat",
				name: "MAAT MONS",
				game: "collect",
				skin: "dusk",
				centeredPad: true
			},
			{
				id: "max",
				name: "MAXWELL MONTES",
				skin: "day",
				haze: .08,
				survey: true
			},
			{
				id: "bal",
				name: "BALTIS VALLIS",
				game: "collect",
				skin: "day"
			},
			{
				id: "deck",
				name: "THE CLOUD DECK",
				game: "play",
				skin: "day"
			},
			{
				id: "alpha",
				name: "ALPHA REGIO",
				skin: "day",
				survey: true
			},
			{
				id: "pan",
				name: "THE PANCAKE DOMES",
				skin: "day",
				survey: true
			},
			{
				id: "art",
				name: "ARTEMIS CORONA",
				skin: "dusk",
				survey: true
			},
			{
				id: "mead",
				name: "MEAD CRATER",
				skin: "day",
				survey: true
			}
		]
	},
	jupiter: {
		id: "jupiter",
		name: "JUPITER",
		g: 24.79,
		air: 2.2,
		wind: 9,
		gust: .7,
		platform: true,
		accent: "#e8b98a",
		sky: "#1a1410",
		gnd: "#2a2018",
		desc: "The storm king",
		spinMul: 2.2,
		sites: [
			{
				id: "grs",
				name: JUPITER_ACTIVITY_CONTRACT.grs.name.toUpperCase(),
				skin: "day"
			},
			{
				id: "pole",
				name: JUPITER_ACTIVITY_CONTRACT.pole.name.toUpperCase(),
				game: "collect",
				skin: "day"
			},
			{
				id: "pearls",
				name: "STRING OF PEARLS",
				game: "collect",
				skin: "day"
			},
			{
				id: "jets",
				name: "EQUATORIAL JETS",
				skin: "day"
			},
			{
				id: "jaur",
				name: "THE AURORAS",
				skin: "night"
			},
			{
				id: "moons",
				name: JUPITER_ACTIVITY_CONTRACT.moons.name.toUpperCase(),
				game: "play",
				skin: "day"
			}
		]
	},
	saturn: {
		id: "saturn",
		name: "SATURN",
		g: 10.44,
		air: 1.8,
		wind: 11,
		gust: .7,
		platform: true,
		accent: "#e8d9a0",
		sky: "#1e1a10",
		gnd: "#2a2418",
		desc: "Lord of rings",
		spinMul: 2,
		sites: [
			{
				id: "hex",
				name: "HEXAGON OVERLOOK",
				skin: "day"
			},
			{
				id: "cdv",
				name: "THE CASSINI DIVISION",
				game: "collect",
				skin: "night"
			},
			{
				id: "svortex",
				name: "THE POLAR VORTEX",
				skin: "day"
			},
			{
				id: "encke",
				name: "THE ENCKE GAP",
				game: "collect",
				skin: "night"
			},
			{
				id: "fring",
				name: "THE F RING",
				game: "collect",
				skin: "night"
			},
			{
				id: "south-vortex",
				name: "SOUTH POLAR VORTEX",
				game: "collect",
				skin: "day"
			},
			{
				id: "moons",
				name: "SATURN MOONS",
				game: "play",
				skin: "day"
			},
			{
				id: "ring-runner",
				name: "RING SURFER II",
				game: "play",
				skin: "day"
			}
		]
	},
	uranus: {
		id: "uranus",
		name: "URANUS",
		g: 8.69,
		air: 1.4,
		wind: 10,
		gust: .6,
		platform: true,
		accent: "#9fe0e6",
		sky: "#0a1e22",
		gnd: "#0e2a30",
		desc: "The tilted world",
		spinMul: -1.6,
		sites: [
			{
				id: "pole",
				name: "THE SUMMER POLE",
				skin: "day"
			},
			{
				id: "term",
				name: "THE TERMINATOR BAND",
				game: "collect",
				skin: "dusk"
			},
			{
				id: "ewinter",
				name: "THE WINTER POLE",
				skin: "night"
			},
			{
				id: "ustorm",
				name: "A METHANE STORM",
				game: "collect",
				skin: "day"
			},
			{
				id: "eps",
				name: "THE EPSILON RING",
				skin: "night"
			},
			{
				id: "station",
				name: "SIDEWAYS STATION",
				skin: "day"
			},
			{
				id: "relay",
				name: "TWILIGHT RELAY",
				game: "collect",
				skin: "day"
			},
			{
				id: "miranda",
				name: "MIRANDA · CLIFF RUN",
				game: "play",
				skin: "day"
			}
		]
	},
	neptune: {
		id: "neptune",
		name: "NEPTUNE",
		g: 11.15,
		air: 1.3,
		wind: 14,
		gust: .8,
		platform: true,
		accent: "#5b8bf0",
		sky: "#081826",
		gnd: "#0e2a3a",
		desc: "World of wind",
		spinMul: 1.9,
		sites: [
			{
				id: "gale",
				name: "GALE",
				game: "play",
				skin: "day"
			},
			{
				id: "scoot",
				name: "SCOOTER CLOUD RELAY",
				game: "collect",
				skin: "day"
			},
			{
				id: "deep",
				name: "THE DIAMOND DEPTHS",
				skin: "night"
			},
			{
				id: "gds",
				name: "DARK SPOT OVERLOOK",
				skin: "day"
			},
			{
				id: "ncirrus",
				name: "METHANE CIRRUS",
				game: "collect",
				skin: "day"
			},
			{
				id: "njets",
				name: "SUPERSONIC JETS",
				game: "collect",
				skin: "day"
			}
		]
	},
	pluto: {
		id: "pluto",
		name: "PLUTO",
		g: .62,
		air: .02,
		wind: 0,
		gust: 0,
		platform: false,
		accent: "#c9b8e8",
		sky: "#0b0a14",
		gnd: "#1a1826",
		desc: "The far frontier",
		spinMul: -.7,
		sites: [{
			id: "spk",
			name: "SPUTNIK PLANITIA",
			skin: "day"
		}, {
			id: "cth",
			name: "TARTARUS DORSA",
			skin: "night"
		}]
	}
};
/**
* Sub-viewer longitude (radians) of each site on its planet's globe, from the
* authoritative roster (`lander_src/lander_data.js`). The select/briefing globe eases
* its rotation to a site's longitude when it's picked (§11a globe-interaction rule).
* Keyed `${worldId}_${siteId}`.
*/
var SITE_LON = {
	mercury_prokofiev: 62.92 * Math.PI / 180,
	mercury_cal: 2.8271,
	mercury_pro: 2.5471,
	mercury_tol: 2.6058,
	mercury_rup: -.6632,
	mercury_wtr: -.3145,
	mercury_ter: -1.4,
	mercury_montes: -3.0395,
	mercury_lanes: -1.75,
	mercury_lanes2: 1.4,
	mercury_rach: 1.0053,
	mercury_deg: -2.2217,
	venus_alpha: .0227,
	venus_pan: .2059,
	venus_art: 2.3038,
	venus_mead: .9983,
	moon_shkr: MOON_FLIGHT_SITES.shkr.anchor.lonDeg * Math.PI / 180,
	moon_ari: MOON_FLIGHT_SITES.ari.anchor.lonDeg * Math.PI / 180,
	moon_had: .0628,
	moon_sch: 2.3108,
	moon_ori: -1.6197,
	moon_mar: -.9739,
	mars_hel: 1.2305,
	mars_med: -2.8449,
	mars_uto: 2.0508,
	venus_ven: -.9828,
	venus_maat: -2.8868,
	venus_max: .0576,
	venus_bal: 2.81,
	venus_deck: 3.1381,
	mars_rally: -.0965,
	mars_canyon: -1.1345,
	mars_heli: 1.3517,
	earth_fuji: 138.76 * Math.PI / 180,
	earth_mtm: -1.4357972402,
	earth_vic: .4514,
	earth_uyu: -1.1779,
	earth_aur: -2.5307,
	earth_gbr: 2.578,
	earth_rio: -.7533,
	earth_eve: 1.5172,
	earth_par: -1.7846,
	earth_gcy: -1.9573,
	moon_shk: -137.31 * Math.PI / 180,
	moon_trq: 23.47297 * Math.PI / 180,
	moon_tyc: -.1955,
	moon_ch3: .564,
	moon_fra: -.3049,
	mars_vm: -2.3387,
	mars_jez: 1.354,
	mars_vmar: -1.3404128655,
	mars_gale: 2.4051,
	mars_vik: -.8722,
	mars_pc: .2618,
	mars_tp: -.5798,
	jupiter_moons: Math.PI / 4,
	saturn_moons: Math.PI / 4,
	"saturn_ring-runner": 0,
	jupiter_grs: -1.1519,
	jupiter_pole: 0,
	jupiter_pearls: 1.0472,
	jupiter_jets: 2.0944,
	jupiter_jaur: -.6981,
	"saturn_south-vortex": 0,
	saturn_hex: 0,
	saturn_cdv: 0,
	saturn_svortex: 0,
	saturn_encke: -1.5708,
	saturn_fring: 1.5708,
	uranus_station: 0,
	uranus_relay: 1.5708,
	uranus_miranda: -.6,
	uranus_pole: 0,
	uranus_term: 1.5708,
	uranus_ewinter: 0,
	uranus_ustorm: 2.618,
	uranus_eps: -1.0472,
	neptune_gale: 1.05,
	neptune_scoot: .1902,
	neptune_deep: .85,
	neptune_gds: -1.5708,
	neptune_ncirrus: -2.4435,
	neptune_njets: 2.0944,
	pluto_spk: 3.0543,
	pluto_cth: -2.3562
};
85.77 * Math.PI / 180, MOON_FLIGHT_SITES.shkr.anchor.latDeg * Math.PI / 180, MOON_FLIGHT_SITES.ari.anchor.latDeg * Math.PI / 180, 35.515 * Math.PI / 180, -89.45 * Math.PI / 180, .67408 * Math.PI / 180, Math.PI / 12, Math.PI / 12, -88 * Math.PI / 180;
/**
* ── WHERE THE SUN IS, IN EACH WORLD'S OWN LONGITUDE (Brian 2026-09-10) ──────────────────────────
*
* *"the tricky part will now be for something like mercury where we explicitly need to travel to
* where the light meets dark, how do we achieve this given the fact that we sort of rotate the world
* to make the cutscene work?"*
*
* The answer is that the sun has to belong to the PLANET rather than to the camera (see
* `render/globe.WorldSun`), which makes a site's light a property of the site — and this table is
* where each world's sub-solar longitude comes from. **Every entry is DERIVED**, so no number here
* can drift out of agreement with the sites it was chosen for:
*
*   · MERCURY — the sun sits exactly 90° from THE DUSK LINE, which puts that level ON the
*     terminator, where its name says it is. Nothing else was tuned, and yet every other Mercury
*     site lands where its own dossier says it should: CALORIS in blazing day (`Caloris` is Latin
*     for HEAT, which the briefing says out loud), CALORIS MONTES with it because it rings the same
*     basin, HOLLOWS TERRACE in the sunlight its hollows are said to hiss away into, THE WEIRD
*     TERRAIN in deep night because it is antipodal to Caloris — its dossier opens with *"Directly
*     opposite the Caloris impact"* — and TOLKIEN CRATER in the permanent shadow its own text
*     promises, purely because it is at 88.8° N on a world with no axial tilt.
*   · VENUS · THE MOON · MARS — the CIRCULAR MIDPOINT of that world's two campaign sites, so both
*     missions are flown in the light the campaign was written for. (The Moon's site A, SHACKLETON,
*     still sits in twilight whatever this number is: it is a lunar south-polar crater, which is
*     precisely why Artemis is going there.)
*   · EARTH — the circular mean of its own sites. Earth has no campaign pair; it is the training
*     world, and the mean simply centres its roster in daylight.
*
* The sub-solar LATITUDE is 0 everywhere (`render/globe` assumes it) — an equinox. On the two worlds
* where it decides anything it is the plain truth: Mercury's axial tilt is 0.03°, the Moon's is 1.5°.
*/
var circMid = (a, b) => Math.atan2((Math.sin(a) + Math.sin(b)) / 2, (Math.cos(a) + Math.cos(b)) / 2);
var circMean = (v) => Math.atan2(v.reduce((s, x) => s + Math.sin(x), 0) / v.length, v.reduce((s, x) => s + Math.cos(x), 0) / v.length);
SITE_LON.mercury_lanes - Math.PI / 2, circMid(SITE_LON.venus_ven, SITE_LON.venus_maat), circMid(SITE_LON.moon_shk, SITE_LON.moon_tyc), circMid(SITE_LON.mars_jez, SITE_LON.mars_tp), circMean(Object.entries(SITE_LON).filter(([k]) => k.startsWith("earth_")).map(([, v]) => v));
//#endregion
//#region src/data/neptuneActivityContract.ts
/** Approved Neptune homes. IDs retain their geographic history; new flights have new records. */
var NEPTUNE_SITES = {
	gds: {
		id: "gds",
		home: "neptune/gds",
		name: "Dark Spot Overlook",
		mode: "lander",
		lane: "land"
	},
	scoot: {
		id: "scoot",
		home: "neptune/scoot",
		name: "Scooter Cloud Relay",
		mode: "collector",
		lane: "collect"
	}
};
//#endregion
//#region src/systems/neptuneFlight.ts
var NEPTUNE_COLLECTOR = {
	minX: -170,
	maxX: 170,
	minY: -130,
	maxY: 190,
	viewHeight: 110,
	par: 100,
	fuel: 600
};
var isNeptuneCollector = (f) => f.worldId === "neptune" && f.stage.site === "scoot" && f.mode === "collector";
var NEPTUNE_CAPSULES = [
	{
		x: 28,
		y: 32
	},
	{
		x: -95,
		y: 65
	},
	{
		x: -110,
		y: -45
	},
	{
		x: 105,
		y: -50
	},
	{
		x: 115,
		y: 100
	}
];
var NEPTUNE_COLLECTOR_LIMIT = 120;
/** Platform-relative metres. Stabilization removes wind/drag, not nominal Neptune gravity. */
function neptuneLevel(site) {
	return {
		id: site === "scoot" ? "neptune_scoot_cloud_search_v2" : `neptune_${site}_cloud_station_v1`,
		name: NEPTUNE_SITES[site].name,
		note: "Fictional powered station in a Voyager-era-inspired cloudscape.",
		worldId: "neptune",
		siteId: site,
		spaceW: site === "scoot" ? 340 : 160,
		spaceH: site === "scoot" ? 320 : 120,
		g: WORLDS.neptune.g,
		air: 0,
		par: site === "scoot" ? NEPTUNE_COLLECTOR.par : 30,
		start: {
			x: 0,
			y: TUNING.PLATFORM_Y
		},
		platforms: [],
		collectibles: site === "scoot" ? NEPTUNE_CAPSULES.map((p) => ({
			x: p.x,
			y: TUNING.PLATFORM_Y + p.y,
			worldId: "neptune",
			kind: "target"
		})) : []
	};
}
function neptuneFlightProfile(site, padX = 0, deckY = TUNING.PLATFORM_Y) {
	return {
		site,
		gravity: WORLDS.neptune.g,
		deck: {
			id: site === "scoot" ? "home" : "overlook",
			left: padX - 9,
			right: padX + 9,
			y: deckY
		},
		lossY: deckY + (site === "scoot" ? NEPTUNE_COLLECTOR.minY : -100),
		spawnHeight: 70,
		spawnX: -14,
		spawnVx: 2,
		spawnVy: -3
	};
}
/** Local exploration framing: never fit the entire course to the viewport. */
function neptuneCollectorViewHeight(altitude) {
	return gasCollectorViewHeight(altitude);
}
//#endregion
//#region src/systems/collector.ts
/**
* Current scoring amendment (2026-09-12): live Collect uses primaryScoring.scoreTimedCollector
* with collectorGradePar. scoreCollectorRun below remains the historical blend/component provider.
*
* collector.ts — PURE logic for the Collector bonus mode (Doc: collector spec).
* No Phaser, no DOM. The mode REUSES the base sim/contact/payloads unchanged; this
* module only holds the mode-specific pure rules (double tank, platform refuel, and
* collectible pickup) so they can be unit-tested independently of the scene.
*/
/**
* Collector-specific throttle BOOST, one factor per tier. The launch-up mode wants far more muscle
* than the descent game (Brian: "have thrust be more powerful", and 2026-07-30: "so we can quickly
* clear collector levels, making it a fun speed game"): LOW comfortably out-climbs gravity for real,
* useful hovering, MID is a strong climb, HIGH is a rocket for the liftoff.
*
* Why factors and not fixed numbers: a Collector run flies the player's CHOSEN craft, and `thrustOf`
* prefers the craft's own curve over the tuning's TH_MULT — so the old fixed COLLECTOR_TUNING tiers
* were silently ignored for every saved craft, and collector runs were flying the plain landing
* throttle. Scaling the craft's own curve keeps each craft's personality AND always lands punchier
* than the same craft on a descent, whatever the base tuning does later.
*/
var COLLECTOR_BOOST = [
	1.5,
	1.7,
	1.85
];
/** The craft's curve as the Collector flies it: its own personality, scaled by the mode's boost. */
function collectorTiers(craftTiers) {
	const src = craftTiers && craftTiers.length === 3 ? craftTiers : TUNING.TH_MULT;
	const out = [
		0,
		1,
		2
	].map((i) => +(Math.max(0, src[i]) * COLLECTOR_BOOST[i]).toFixed(3));
	out[1] = Math.max(out[1], out[0] + .15);
	out[2] = Math.max(out[2], out[1] + .15);
	return out;
}
({ ...TUNING }), collectorTiers(TUNING.TH_MULT);
//#endregion
//#region src/systems/jupiterFlight.ts
/** Shared stabilized gas-world envelope, with each world’s own gravity. */
function gasPlatformWorld(world, gravity) {
	const clean = {
		...world,
		g: gravity,
		platform: true,
		air: 0,
		wind: 0,
		gust: 0,
		windK: 0,
		windScale: 0,
		storm: false,
		devil: false
	};
	delete clean.widthM;
	return clean;
}
-TUNING.PAD_W_M / 2, TUNING.PAD_W_M / 2;
var URANUS_WORLD = gasPlatformWorld(WORLDS.uranus, WORLDS.uranus.g);
//#endregion
//#region src/systems/uranusCollector.ts
/** Station-local authored route. The lighting transition is illustrative weather. */
var URANUS_COLLECTOR_LIMIT = 110;
var URANUS_COLLECTOR_PAR = 85;
Math.hypot(TUNING.FOOT_M, TUNING.LEG_SPAN) + .6;
var URANUS_COLLECTOR = {
	minX: -110,
	maxX: 110,
	minY: -85,
	maxY: 145,
	fuel: 450
};
var URANUS_CAPSULES = [
	{
		x: 18,
		y: 24,
		name: "SUNLIT HAZE"
	},
	{
		x: -65,
		y: 48,
		name: "TWILIGHT"
	},
	{
		x: -75,
		y: -35,
		name: "LOW CLOUDS"
	},
	{
		x: 72,
		y: -38,
		name: "DEEP HAZE"
	},
	{
		x: 80,
		y: 80,
		name: "DARK SKY"
	}
];
var isUranusCollector = (run) => "capsules" in run;
var uranusReturning = (run) => run.capsules.every((c) => c.picked);
//#endregion
//#region src/systems/uranusCamera.ts
/** Same gravity-local policy as Neptune; CSS rotates its projection, never its rules. */
function stepUranusCamera(previous, run, aspect) {
	const s = run.state, collector = isUranusCollector(run);
	const p = previous ?? {
		x: 0,
		y: collector ? 27.5 : 37.2,
		height: collector ? 110 : 120,
		time: s.tSec,
		vx: 0,
		vy: 0,
		vh: 0
	};
	const dt = run.phase === "flying" ? Math.max(0, s.tSec - p.time) : 0;
	const f = {
		x: s.x,
		y: s.y,
		vx: s.vx,
		vy: s.vy,
		padX: 0,
		padY: 0,
		padHalfWidth: 9,
		approach: collector && run.stage === "return",
		orbs: collector ? run.capsules : []
	};
	if (!(!collector || !!p.landing || uranusReturning(run) && collectorLandingReady(p, f, aspect, 9))) {
		const exploration = stepCollectorCamera(p.exploration ?? p, f, aspect, dt, GAS_COLLECTOR_CAMERA);
		return {
			...exploration,
			exploration,
			landing: void 0,
			time: s.tSec,
			vx: exploration.vx ?? 0,
			vy: dt ? (exploration.y - p.y) / dt : p.vy,
			vh: exploration.vh ?? 0
		};
	}
	const input = {
		...f,
		gravity: URANUS_WORLD.g,
		time: s.tSec,
		foot: TUNING.FOOT_M,
		aspect,
		enabled: true,
		wideHeight: collector ? 110 : 120,
		fixedScale: true
	};
	const camera = stepLandingCamera(p.landing ?? {
		...createLandingCamera(p.x, p.y, p.height, input),
		vx: p.vx,
		vy: p.vy,
		vh: p.vh
	}, input, p.landing ? dt : 0);
	return {
		x: camera.x,
		y: camera.y,
		height: camera.height,
		time: s.tSec,
		vx: camera.vx,
		vy: camera.vy,
		vh: camera.vh,
		landing: camera
	};
}
//#endregion
//#region tools/release/gas-collector-runtime.ts
/** Narrow bridge for the published flight entry; camera policy remains in systems/. */
var boundaries = /* @__PURE__ */ new WeakMap();
function calorisCollectorBoundary(f, w, paused) {
	if (paused || f.phase !== "flying" || f.mode !== "collector" || !(isGasExplorationCollector(f) || isProkofiev(f))) return;
	const s = f.state, p = w.project(s.x, s.y), edge = w.project(s.x + TUNING.LEG_SPAN + 1, s.y);
	const state = stepCollectorScreenBoundary(boundaries.get(f), {
		width: innerWidth,
		height: innerHeight,
		time: s.tSec,
		x: p.x,
		worldX: s.x,
		radius: Math.abs(edge.x - p.x)
	});
	boundaries.set(f, state);
	if (f.trial && !f.trial.warning && (p.x < innerWidth * .12 && s.vx < 0 || p.x > innerWidth * .88 && s.vx > 0)) f.trial.warning = "VIEW EDGE " + (p.x < innerWidth / 2 ? "LEFT" : "RIGHT") + " · TURN BACK";
	if (state.failed) {
		f.phase = "failed";
		f.reason = "OUT OF VIEW";
		f.failureDetails = ["Craft left the flight view " + (p.x < 0 ? "to the left." : "to the right.")];
	}
}
function calorisCollectorHint(f, w, started) {
	if (f.mode !== "collector" || isProkofiev(f)) return;
	const target = offscreenCollectorTarget(f.orbs.map((o) => {
		const p = w.project(o.x, o.y);
		return {
			...o,
			screenX: p.x,
			screenY: p.y,
			depth: p.z,
			screenRadius: Math.abs(w.project(o.x + 3, o.y).x - p.x)
		};
	}), f.state, {
		width: innerWidth,
		height: innerHeight
	});
	const el = document.getElementById("orb-hint"), objective = document.getElementById("objective");
	el.hidden = !target || !started || !!document.querySelector("dialog[open]");
	const prefix = f.gasPlatform ? "Capsule" : "Next orb";
	const message = target ? `${prefix} ${target.screenY < 0 ? "↑" : target.screenY > innerHeight ? "↓" : target.screenX < 0 ? "←" : "→"} ${Math.round(Math.hypot(target.x - f.state.x, target.y - f.state.y))} m` : "";
	el.textContent = message;
	if (!f.gasPlatform) objective.textContent = message || (f.orbs.every((o) => o.picked) ? "Flight course complete. Land home." : "Fly through every orb. Return to the platform.");
}
//#endregion
//#region playtest/uranus/scene.ts
/** Only the flight canvas is rolled by CSS; the interface uses screen coordinates. */
function createScene(canvas, collectorMode = false, dependencies) {
	const { T, createCraft, emojiHulls, ensureCraftHull, applyCraftLook, updateWorkshopFlame, buildJupiterPlatform, buildResearchCapsule } = dependencies;
	const renderer = new T.WebGLRenderer({
		canvas,
		antialias: true,
		alpha: true
	});
	renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
	renderer.setClearColor(273719, 0);
	renderer.outputColorSpace = T.SRGBColorSpace;
	renderer.toneMapping = T.ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.45;
	const scene = new T.Scene(), camera = new T.OrthographicCamera(-40, 40, 106, -14, .1, 800);
	camera.position.set(0, 0, 200);
	camera.lookAt(0, 0, 0);
	const ambient = new T.HemisphereLight(14221301, 2055797, 2.6);
	scene.add(ambient);
	const sun = new T.DirectionalLight(14680048, 3);
	sun.position.set(-25, 70, 80);
	scene.add(sun);
	const rim = new T.DirectionalLight(5490143, 2);
	rim.position.set(35, -15, -20);
	scene.add(rim);
	const station = new T.Group();
	buildJupiterPlatform(station, "home");
	scene.add(station);
	station.name = "uranus-sideways-station";
	const metal = new T.MeshStandardMaterial({
		color: 5733251,
		metalness: .6,
		roughness: .4
	});
	const dark = new T.MeshStandardMaterial({
		color: 1390655,
		metalness: .5,
		roughness: .6
	});
	const silver = new T.MeshStandardMaterial({
		color: 12242120,
		metalness: .5,
		roughness: .36
	});
	const glass = new T.MeshStandardMaterial({
		color: 7989464,
		emissive: 2596255,
		emissiveIntensity: .65,
		metalness: .25,
		roughness: .2
	});
	const amber = new T.MeshBasicMaterial({ color: 16767130 });
	const box = (parent, x, y, z, w, h, d, mat) => {
		const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
		mesh.position.set(x, y, z);
		parent.add(mesh);
		return mesh;
	};
	box(station, 0, -7, -2, 12, 5, 7, metal);
	box(station, 0, -8, 1.6, 10, 2.4, .15, dark);
	for (let i = -4; i <= 4; i += 2) box(station, i, -7.8, 1.7, 1.4, 1.1, .1, glass);
	for (const side of [-1, 1]) {
		box(station, side * 8, -5, -2, 3, 5, 6, silver);
		box(station, side * 8, -6.3, 1.1, 2.3, .7, .1, dark);
		box(station, side * 7, -13, -2, .25, 8, .25, metal);
		box(station, side * 7, -17, -2, .5, .35, .5, amber);
		for (let i = 0; i < 4; i++) box(station, side * 8, -3.5 - i * .6, 1.05, 2, .15, .2, dark);
	}
	const model = createCraft("teal"), craft = model.root;
	craft.scale.y = TUNING.FOOT_M / 2.07;
	scene.add(craft);
	const alternatives = emojiHulls("classic");
	craft.add(alternatives);
	const plume = model.flame, glow = model.core;
	function appearance(a) {
		ensureCraftHull(alternatives, a.face);
		applyCraftLook(craft, alternatives, a.face, a.workshop);
		model.accentMaterial.color.setHex({
			amber: 14459994,
			ivory: 14999248,
			teal: 7779501
		}[a.accent]);
		model.setBadge(a.badge);
	}
	const guideMat = new T.LineBasicMaterial({
		color: 10281428,
		transparent: true,
		opacity: .18
	});
	const guide = new T.LineSegments(new T.BufferGeometry().setFromPoints([
		new T.Vector3(-9, 1, -2),
		new T.Vector3(-9, 16, -2),
		new T.Vector3(9, 1, -2),
		new T.Vector3(9, 16, -2)
	]), guideMat);
	scene.add(guide);
	const ownedTextures = [];
	const capsuleArt = collectorMode ? URANUS_CAPSULES.map((capsule, i) => {
		const group = new T.Group();
		group.position.set(capsule.x, capsule.y, 0);
		scene.add(group);
		const hardware = buildResearchCapsule();
		group.add(hardware);
		const ringMaterial = new T.MeshBasicMaterial({
			color: 10813408,
			transparent: true,
			opacity: 0,
			depthWrite: false
		});
		const burst = new T.Mesh(new T.TorusGeometry(3, .12, 8, 48), ringMaterial);
		group.add(burst);
		const labelCanvas = document.createElement("canvas");
		labelCanvas.width = 192;
		labelCanvas.height = 64;
		const ctx = labelCanvas.getContext("2d");
		ctx.fillStyle = "#062e39cc";
		ctx.fillRect(0, 0, 192, 64);
		ctx.fillStyle = "#f8e5bb";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.font = "500 30px system-ui";
		ctx.fillText(`0${i + 1}`, 96, 33);
		const texture = new T.CanvasTexture(labelCanvas);
		texture.colorSpace = T.SRGBColorSpace;
		ownedTextures.push(texture);
		const label = new T.Sprite(new T.SpriteMaterial({
			map: texture,
			transparent: true,
			depthWrite: false,
			rotation: Math.PI / 2
		}));
		label.scale.set(7.5, 2.5, 1);
		label.position.set(0, -5, 1);
		group.add(label);
		return {
			group,
			hardware,
			burst,
			label
		};
	}) : [];
	if (collectorMode) {
		const path = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0, 7, -3), ...URANUS_CAPSULES.map((c) => new T.Vector3(c.x, c.y, -3))]), new T.LineDashedMaterial({
			color: 10804179,
			transparent: true,
			opacity: .2,
			dashSize: 1.2,
			gapSize: 1.8
		}));
		path.computeLineDistances();
		scene.add(path);
	}
	const homeLight = new T.PointLight(9109439, 0, 35, 2);
	homeLight.position.set(0, 4, 5);
	scene.add(homeLight);
	const hazeCanvas = document.createElement("canvas");
	hazeCanvas.width = hazeCanvas.height = 128;
	const c = hazeCanvas.getContext("2d"), g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
	g.addColorStop(0, "rgba(166,243,228,.2)");
	g.addColorStop(1, "rgba(166,243,228,0)");
	c.fillStyle = g;
	c.fillRect(0, 0, 128, 128);
	const hazeTexture = new T.CanvasTexture(hazeCanvas);
	const wisps = Array.from({ length: 12 }, (_, i) => {
		const sprite = new T.Sprite(new T.SpriteMaterial({
			map: hazeTexture,
			transparent: true,
			opacity: .45,
			depthWrite: false
		}));
		sprite.position.set(Math.sin(i * 4.9) * 55, 16 + i * 5, -10 + i % 2 * 30);
		sprite.scale.set(36 + i % 3 * 15, 6 + i % 4 * 2, 1);
		scene.add(sprite);
		return sprite;
	});
	let width = 0, height = 0, lastRun, cameraState, screenBoundary;
	const resize = () => {
		width = canvas.clientWidth;
		height = canvas.clientHeight;
		renderer.setSize(width, height, false);
		const aspect = width / Math.max(1, height);
		camera.left = -60 * aspect;
		camera.right = 60 * aspect;
		camera.top = 106;
		camera.bottom = -14;
		camera.updateProjectionMatrix();
	};
	resize();
	return {
		/** Read-only projection inspection used by the existing development hook. */
		cameraFrame() {
			const point = (x, y) => new T.Vector3(x, y, 0).project(camera).toArray();
			return {
				policy: cameraState?.landing,
				exploration: cameraState?.exploration,
				frame: cameraState,
				pad: [point(-9, 0), point(9, 0)],
				craft: lastRun ? point(lastRun.state.x, lastRun.state.y) : void 0
			};
		},
		collectorEdgeWarning(run) {
			if (!isUranusCollector(run) || !run.started || run.phase !== "flying") return;
			const p = new T.Vector3(run.state.x, run.state.y, 0).project(camera);
			return p.x < -.76 && run.state.vx < 0 ? "VIEW EDGE TOP · TURN BACK" : p.x > .76 && run.state.vx > 0 ? "VIEW EDGE BOTTOM · TURN BACK" : void 0;
		},
		collectorHint(run) {
			if (!isUranusCollector(run)) return;
			const target = offscreenCollectorTarget(run.capsules.map((o) => {
				const p = new T.Vector3(o.x, o.y, 0).project(camera);
				return {
					...o,
					screenX: (p.y + 1) * innerWidth / 2,
					screenY: (p.x + 1) * innerHeight / 2,
					depth: p.z,
					screenRadius: 3 * Math.max(innerWidth / (camera.top - camera.bottom), innerHeight / (camera.right - camera.left))
				};
			}), run.state, {
				width: innerWidth,
				height: innerHeight
			});
			return target ? {
				direction: target.screenX < 0 ? "←" : target.screenX > innerWidth ? "→" : target.screenY < 0 ? "↑" : "↓",
				distance: Math.round(Math.hypot(target.x - run.state.x, target.y - run.state.y))
			} : void 0;
		},
		resize,
		appearance,
		lighting(light) {
			sun.intensity = light.direct;
			sun.position.set(light.direction[0] * 80, light.direction[1] * 80, Math.abs(light.direction[2]) * 50 + 30);
			ambient.intensity = light.ambient * 1.8;
		},
		draw(run, firing) {
			const s = run.state;
			craft.position.set(s.x, s.y, 0);
			craft.rotation.z = -s.angle;
			const burning = firing && s.fuel > 0 && run.phase === "flying", workshop = updateWorkshopFlame(craft, burning, s.tSec);
			plume.visible = glow.visible = burning && !workshop;
			const length = s.tier === 0 ? .5 : 1;
			plume.scale.y = length * (.9 + .1 * Math.sin(s.tSec * 39));
			plume.position.y = -1.7 - 2.5 * plume.scale.y;
			for (let i = 0; i < wisps.length; i++) wisps[i].position.x = Math.sin(i * 4.9 + s.tSec * .025) * 55;
			if (isUranusCollector(run)) {
				const returning = uranusReturning(run);
				homeLight.intensity = returning ? 45 + 12 * Math.sin(s.tSec * 3) : 0;
				guideMat.opacity = returning ? .6 : .18;
				capsuleArt.forEach((art, i) => {
					const capsule = run.capsules[i], age = s.tSec - capsule.pickedAt;
					art.hardware.visible = art.label.visible = !capsule.picked;
					art.hardware.children[0].rotation.y = s.tSec * .5 + i;
					art.hardware.children[1].scale.setScalar(1 + .06 * Math.sin(s.tSec * 3 + i));
					const material = art.burst.material;
					material.opacity = capsule.picked && age < 1.2 ? .8 * (1 - age / 1.2) : 0;
					art.burst.scale.setScalar(1 + Math.max(0, Math.min(1.2, age)) * 2.4);
				});
			}
			if (lastRun !== run) {
				cameraState = void 0;
				screenBoundary = void 0;
				lastRun = run;
			}
			cameraState = stepUranusCamera(cameraState, run, width / Math.max(1, height));
			const half = cameraState.height / 2, aspect = width / Math.max(1, height);
			camera.left = -half * aspect;
			camera.right = half * aspect;
			camera.top = half;
			camera.bottom = -half;
			camera.position.set(cameraState.x, cameraState.y, 200);
			camera.updateProjectionMatrix();
			camera.updateMatrixWorld();
			if (isUranusCollector(run) && run.phase === "flying" && run.started) {
				const p = new T.Vector3(s.x, s.y, 0).project(camera);
				screenBoundary = stepCollectorScreenBoundary(screenBoundary, {
					width,
					height,
					time: s.tSec,
					worldX: s.x,
					x: (p.x + 1) * width / 2,
					radius: (TUNING.LEG_SPAN + 1) * width / (camera.right - camera.left)
				});
				if (screenBoundary.failed) {
					run.phase = "failed";
					run.reason = "OUT OF VIEW " + (p.x < 0 ? "TOP" : "BOTTOM");
				}
			}
			renderer.render(scene, camera);
		},
		dispose() {
			scene.traverse((o) => {
				if (o instanceof T.Mesh || o instanceof T.Line) {
					o.geometry.dispose();
					for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.dispose();
				} else if (o instanceof T.Sprite) o.material.dispose();
			});
			ownedTextures.forEach((t) => t.dispose());
			hazeTexture.dispose();
			renderer.dispose();
		}
	};
}
//#endregion
//#region .qa/gas-collector-release/core/entry.ts
function applyCalorisCamera(dt, T) {
	const size = this.renderer.getSize(new T.Vector2());
	const f = this.flight, s = f.state, aspect = size.x / size.y, fallsView = f.standalone && f.worldId === "earth" && f.stage.site === "vic", mitchellView = f.standalone && f.stage.site === "mtm", olympusView = f.standalone && f.worldId === "mars" && f.stage.site === "vm", melasView = f.standalone && f.worldId === "mars" && f.stage.site === "vmar";
	if (!f.trial) this.zoom = easeZoom(this.zoom, f.approach ? 1.5 : 1, dt);
	const polarSpan = f.gasPlatform?.launchDeck ? Math.max(f.gasPlatform.deck.right, f.gasPlatform.launchDeck.right) - Math.min(f.gasPlatform.deck.left, f.gasPlatform.launchDeck.left) + 24 : 0;
	const gasExploration = isGasExplorationCollector(f), explorationCollector = isProkofiev(f) || gasExploration;
	const surveyHeight = gasExploration ? GAS_COLLECTOR_CAMERA.viewHeight(0) : f.trial ? Math.max(f.trial.wideHeight, polarSpan / aspect, f.authoredCollector ? (2 * Math.max(...f.orbs.map((o) => Math.abs(o.x - (f.gasPlatform?.launchDeck ? f.trial.center : f.padX)))) + 24) / aspect : f.standalone && [
		"moon",
		"mars",
		"earth"
	].includes(f.worldId) ? (2 * Math.max(...f.orbs.map((o) => Math.abs(o.x - f.padX))) + 46) / aspect : 0) : 120;
	const authoredCollector = f.authoredCollector && !!f.trial;
	const collectorReturnReady = !explorationCollector || !!this.landingCamera || collectorLandingReady({
		x: this.cameraX,
		y: this.cameraY,
		height: 120 / this.zoom
	}, {
		x: s.x,
		y: s.y,
		padX: f.padX,
		padY: f.padY
	}, aspect, TUNING.PAD_W_M * f.padScale / 2);
	const landingPolicy = !!f.trial && !this.trainingView && !this.placingLanding && !(this.drop && this.drop.age < 2.18) && (f.mode === "lander" || f.orbs.length > 0 && f.orbs.every((o) => o.picked) && collectorReturnReady);
	if (!landingPolicy) {
		this.landingCamera = void 0;
		this.landingProjection = void 0;
	}
	const fallingBelowJupiterDeck = !!f.gasPlatform && s.y < f.gasPlatform.deck.y - 4;
	if (f.trial && !landingPolicy && !fallingBelowJupiterDeck && !explorationCollector) {
		const zoomSettings = f.trial.landerZoom ?? DEFAULT_LANDER_ZOOM;
		const target = this.trainingView?.wide ? 120 / surveyHeight : f.trial.stage === "survey" || authoredCollector && f.trial.stage === "launch" ? 120 / surveyHeight : f.mode === "lander" ? f.approach ? zoomSettings.close : 1 : zoomSettings.close;
		const y = f.padY + 120 / target * (this.trainingView?.wide || f.trial.stage === "survey" || authoredCollector && f.trial.stage === "launch" ? .38 : f.mode === "lander" && !f.approach ? .31 : .21);
		const duration = f.approach ? zoomSettings.seconds : target < this.zoom ? TRIAL_ZOOM_OPEN_SECONDS : TRIAL_ZOOM_CLOSE_SECONDS;
		if (!this.cameraBlend || this.cameraBlend.to !== target || f.approach && this.cameraBlend.duration !== duration) this.cameraBlend = {
			from: this.zoom,
			to: target,
			fromY: this.cameraY,
			toY: y,
			t: 0,
			duration
		};
		const b = this.cameraBlend;
		b.t += dt;
		const u = smoothCamera(b.t / b.duration);
		this.zoom = 1 / (1 / b.from + (1 / b.to - 1 / b.from) * u);
		this.cameraY = b.fromY + (b.toY - b.fromY) * u;
	}
	if (mitchellView && f.mode === "collector" && !authoredCollector) {
		this.zoom = 120 / Math.max(100, 72 / aspect);
		this.cameraY = f.padY + 30;
		this.cameraBlend = void 0;
	}
	if ((olympusView || melasView) && f.mode === "collector" && !authoredCollector) {
		this.zoom = 120 / Math.max(120, 96 / aspect);
		this.cameraY = f.padY + 30;
		this.cameraBlend = void 0;
	}
	const travelDt = f.phase === "flying" && this.cameraMotion ? Math.max(0, s.tSec - this.cameraMotion.time) : 0;
	const collectorFrame = {
		x: this.cameraX,
		y: this.cameraY,
		height: 120 / this.zoom,
		target: this.collectorCameraTarget,
		...this.collectorCameraVelocity
	};
	const collectorFlight = {
		x: s.x,
		y: s.y,
		vx: s.vx,
		vy: s.vy,
		padX: f.padX,
		padY: f.padY,
		padHalfWidth: TUNING.PAD_W_M * f.padScale / 2,
		approach: f.approach,
		orbs: explorationCollector ? f.orbs.map((o) => {
			const p = this.project(o.x, o.y);
			return {
				...o,
				visible: collectorTargetVisible({
					...o,
					screenX: p.x,
					screenY: p.y,
					depth: p.z,
					screenRadius: Math.abs(this.project(o.x + 3, o.y).x - p.x)
				}, {
					width: size.x,
					height: size.y
				}),
				horizontalSafe: p.x >= size.x * .04 && p.x <= size.x * .96
			};
		}) : f.orbs
	};
	const explorationFrame = !landingPolicy ? isProkofiev(f) ? stepProkofievCamera(collectorFrame, collectorFlight, aspect, travelDt) : gasExploration ? stepCollectorCamera(collectorFrame, collectorFlight, aspect, travelDt, GAS_COLLECTOR_CAMERA) : void 0 : void 0;
	if (explorationFrame) {
		this.cameraBlend = void 0;
		this.collectorCameraTarget = explorationFrame.target;
		this.collectorCameraVelocity = {
			vx: explorationFrame.vx ?? 0,
			vh: explorationFrame.vh ?? 0,
			leadVy: explorationFrame.leadVy,
			hold: explorationFrame.hold,
			launchRelease: explorationFrame.launchRelease
		};
		this.zoom = 120 / explorationFrame.height;
	}
	if (landingPolicy) {
		const input = {
			x: s.x,
			y: s.y,
			vx: s.vx,
			vy: s.vy,
			gravity: f.world.g,
			time: s.tSec,
			padX: f.padX,
			padY: f.padY,
			padHalfWidth: TUNING.PAD_W_M * f.padScale / 2,
			foot: TUNING.FOOT_M,
			aspect,
			enabled: true,
			settings: f.trial.landerZoom,
			wideHeight: f.mode === "lander" ? 120 : surveyHeight
		};
		const fresh = !this.landingCamera;
		const previous = this.landingCamera ?? createLandingCamera(this.cameraX, this.cameraY, 120 / this.zoom, input);
		if (fresh && f.mode === "collector") {
			const motion = this.cameraMotion;
			if (motion && s.tSec - motion.time >= 0 && s.tSec - motion.time < .5) {
				previous.vx = motion.vx;
				previous.vy = motion.vy;
				previous.vh = motion.vh;
			}
			if (this.camera instanceof T.PerspectiveCamera && !this.options.moonTerrain) this.landingProjection = createLandingProjection(this.zoom, this.camera.zoom);
		}
		const cameraDt = f.phase === "flying" ? Math.max(0, s.tSec - previous.time) : 0;
		this.landingCamera = stepLandingCamera(previous, input, cameraDt);
		if (this.landingProjection) this.landingProjection = stepLandingProjection(this.landingProjection, cameraDt, this.landingCamera.phase === "settled" || this.landingCamera.height >= previous.height);
		this.zoom = 120 / this.landingCamera.height;
		this.cameraX = this.landingCamera.x;
		this.cameraY = this.landingCamera.y;
		this.cameraBlend = void 0;
	}
	this.viewHeight = f.trial ? 120 / this.zoom : flightV2ViewHeight(this.zoom);
	this.viewWidth = this.viewHeight * aspect;
	this.jupiterSky?.setZoom(f.mode === "collector" ? this.zoom * surveyHeight / 120 : this.zoom);
	const homeY = f.padY + this.viewHeight * .21, halfW = this.viewWidth * (f.gasPlatform ? .3 : f.trial ? .43 : .34), lower = this.viewHeight * .24, upper = this.viewHeight * .33;
	let targetX = Math.max(s.x - halfW, Math.min(s.x + halfW, f.padX)), targetY = Math.max(s.y - upper, Math.min(s.y + lower, homeY));
	if (f.trial && !isProkofiev(f)) {
		const t = f.trial, wide = t.stage === "survey" || !!f.gasPlatform?.launchDeck && t.stage === "launch";
		targetX = wide ? Math.max(t.center - t.pan, Math.min(t.center + t.pan, Math.max(s.x - halfW, Math.min(s.x + halfW, t.center)))) : f.gasPlatform?.launchDeck ? targetX : Math.max(t.center - t.pan, Math.min(t.center + t.pan, targetX));
		targetY = wide ? f.padY + surveyHeight * .38 : homeY;
		if (this.drop && this.drop.age < 2.18) {
			targetX = f.padX;
			targetY = homeY;
		}
	}
	const ease = 1 - Math.exp(-dt * 4);
	if (explorationFrame) {
		this.cameraX = explorationFrame.x;
		this.cameraY = explorationFrame.y;
	} else if (!landingPolicy) {
		this.cameraX += (targetX - this.cameraX) * ease;
		if (!f.trial) this.cameraY += (targetY - this.cameraY) * ease;
	}
	if (fallingBelowJupiterDeck && !landingPolicy && !explorationFrame) {
		this.cameraBlend = void 0;
		this.cameraY += (s.y + this.viewHeight * .08 - this.cameraY) * ease;
		this.cameraY = Math.min(this.cameraY, s.y + this.viewHeight * .28);
	}
	if (f.gasPlatform && !landingPolicy && !explorationFrame) this.cameraY = Math.max(s.y - this.viewHeight * .32, Math.min(s.y + this.viewHeight * .38, this.cameraY));
	const projectionScale = this.landingProjection ? Math.exp(this.landingProjection.logScale) : 1;
	if (this.camera instanceof T.PerspectiveCamera) {
		this.camera.aspect = aspect;
		this.camera.zoom = this.options.moonTerrain ? 1 : landingPolicy ? Math.max(1, this.zoom) * projectionScale : this.zoom;
	} else {
		this.camera.left = -this.viewWidth / 2;
		this.camera.right = this.viewWidth / 2;
		this.camera.top = this.viewHeight / 2;
		this.camera.bottom = -this.viewHeight / 2;
		this.camera.zoom = 1;
	}
	const distance = this.camera instanceof T.PerspectiveCamera ? 120 / (2 * Math.tan(20 * Math.PI / 180)) * (landingPolicy ? projectionScale / Math.min(1, this.zoom) : 1) : 550;
	if (landingPolicy && this.camera instanceof T.PerspectiveCamera) this.camera.far = Math.max(this.camera.far, distance + this.viewHeight * 2 + 100);
	const deliveryHeadroom = !fallsView && !this.trainingView && this.delivery && this.drop && this.drop.age < 2.18 ? 12 * (.5 - .5 * Math.cos(Math.PI * this.delivery.hover)) : 0;
	const fujiPitch = this.fujiSurface ? T.MathUtils.lerp(.1595, -.035, this.landingCamera?.angleBlend ?? landingAngleBlend(this.zoom, (f.trial?.landerZoom ?? DEFAULT_LANDER_ZOOM).close)) : void 0;
	const prokofievView = isProkofiev(f), maatView = f.worldId === "venus" && f.stage.site === "maat" && f.trial;
	if (this.options.moonTerrain) {
		const terrain = this.options.moonTerrain, eye = moonFlightCamera(terrain.manifest.id, this.zoom, (f.trial?.landerZoom ?? DEFAULT_LANDER_ZOOM).close, this.cameraX - f.padX, this.cameraY + deliveryHeadroom - f.padY, (x, z) => terrain.height(x, z), this.landingCamera?.angleBlend);
		this.camera.position.set(this.cameraX, f.padY + eye.y, eye.z);
	} else this.camera.position.set(this.cameraX, this.cameraY + deliveryHeadroom + distance * (fujiPitch !== void 0 ? fujiPitch : prokofievView ? .07 : maatView ? .04 : melasView ? .16 : olympusView ? .28 : mitchellView ? .22 : fallsView ? .7071068 : .1595), distance * (fujiPitch !== void 0 ? Math.sqrt(1 - fujiPitch * fujiPitch) : prokofievView ? .997547 : maatView ? .9992 : melasView ? .987117 : olympusView ? .96 : mitchellView ? .9754999 : fallsView ? .7071068 : .9872));
	this.camera.lookAt(this.cameraX, this.cameraY + deliveryHeadroom, 0);
	this.camera.updateProjectionMatrix();
	this.camera.updateMatrixWorld();
	const lastMotion = this.cameraMotion, motionDt = lastMotion ? s.tSec - lastMotion.time : 0;
	if (!lastMotion || motionDt !== 0) {
		const continuous = lastMotion && motionDt > 0 && motionDt < .5;
		this.cameraMotion = {
			time: s.tSec,
			x: this.cameraX,
			y: this.cameraY,
			height: this.viewHeight,
			vx: continuous ? (this.cameraX - lastMotion.x) / motionDt : 0,
			vy: continuous ? (this.cameraY - lastMotion.y) / motionDt : 0,
			vh: continuous ? Math.log(this.viewHeight / lastMotion.height) / motionDt : 0
		};
	}
}
function resetCollectorCamera() {
	this.collectorCameraVelocity = {
		vx: 0,
		vh: 0
	};
	this.collectorCameraTarget = void 0;
	this.landingCamera = void 0;
	this.landingProjection = void 0;
	this.cameraMotion = void 0;
	if (isProkofiev(this.flight)) {
		this.zoom = 120 / PROKOFIEV.viewHeight;
		this.cameraBlend = void 0;
		this.cameraX = this.flight.padX;
		this.cameraY = this.flight.padY + PROKOFIEV.viewHeight * .25;
		return;
	}
	if (this.flight.authoredCollector && this.flight.trial) {
		this.zoom = 120 / this.flight.trial.wideHeight;
		this.cameraBlend = void 0;
		this.cameraX = this.flight.trial.center;
		this.cameraY = this.flight.padY + this.flight.trial.wideHeight * (isGasExplorationCollector(this.flight) ? .25 : .38);
		return;
	}
	this.cameraBlend = void 0;
	this.cameraX = this.flight.padX;
	this.cameraY = this.flight.padY + 120 / this.zoom * (this.flight.trial && this.zoom === 1 ? .31 : .21);
}
//#endregion
export { NEPTUNE_CAPSULES, NEPTUNE_COLLECTOR, NEPTUNE_COLLECTOR_LIMIT, URANUS_CAPSULES, URANUS_COLLECTOR, URANUS_COLLECTOR_LIMIT, URANUS_COLLECTOR_PAR, applyCalorisCamera, calorisCollectorBoundary, calorisCollectorHint, collectorTargetVisible, createLandingCamera, createLandingProjection, createScene, isGasExplorationCollector, isNeptuneCollector, isProkofiev, landingAngleBlend, landingContactTime, neptuneCollectorViewHeight, neptuneFlightProfile, neptuneLevel, offscreenCollectorTarget, prokofievGuide, resetCollectorCamera, stepCollectorScreenBoundary, stepLandingCamera, stepLandingProjection, stepUranusCamera };
