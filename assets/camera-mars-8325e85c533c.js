import { o as WORLDS } from "./jupiter-cloud-20261201-0ce3fe874a11-263.js";
import { h as validV3Runs } from "./camera-mars-20261203-ab77f9233213-89.js";
import { a as masteryDisplay, u as scoreScale } from "./jupiter-cloud-20261201-0ce3fe874a11-215.js";
//#region src/systems/collectorCamera.ts
var COLLECTOR_SIDE_PADDING = .04;
var COLLECTOR_PICKUP_HOLD = .65;
/** Keep small course corrections inside a quiet frame; sustained travel still leads. */
var COLLECTOR_VERTICAL_DEAD_ZONE = .22;
var COLLECTOR_ZOOM_THRESHOLD = .08;
var clamp = (n, a, b) => Math.max(a, Math.min(b, n));
var smooth = (n, a, b) => {
	const t = clamp((n - a) / (b - a), 0, 1);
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
	const leadVy = mix(previous.leadVy ?? 0, f.vy ?? 0, 1 - Math.exp(-elapsed * 1.25));
	const lead = clamp(Math.sign(leadVy) * Math.max(0, Math.abs(leadVy) - 2.5) * 1.2, -previous.height * .18, previous.height * .18);
	const altitude = f.y - f.padY, predictedAltitude = altitude + lead;
	const desiredHeight = Math.min(profile.maxHeight, Math.max(profile.viewHeight(altitude), profile.viewHeight(predictedAltitude)));
	const heldHeight = previous.zoomTarget ?? previous.height;
	const zoomTarget = Math.abs(Math.log(desiredHeight / heldHeight)) > Math.log(1.08) ? desiredHeight : heldHeight;
	const oldVh = previous.vh ?? 0;
	const vh = oldVh + clamp(clamp(Math.log(zoomTarget / previous.height) * .6, -.12, .12) - oldVh, -.05 * elapsed, .05 * elapsed);
	const height = previous.height * Math.exp((oldVh + vh) * .5 * elapsed), width = height * aspect;
	let goal = hold > 0 || onScreen.some(inMargin) ? previous.x : collectorHorizontalGoal(previous.x, f.x, target.x, width, f.vx);
	if (!remaining.length && hold === 0 && Math.abs(f.x - f.padX) < width * .35) {
		const padExtent = (f.padHalfWidth ?? 9) + 2;
		const left = Math.min(f.x - 6, f.padX - padExtent), right = Math.max(f.x + 6, f.padX + padExtent);
		goal = right - left <= width * .8 ? clamp(f.padX, right - width * .4, left + width * .4) : previous.x;
	}
	const oldVx = previous.vx ?? 0;
	const vx = oldVx + clamp(clamp((goal - previous.x) * 2, -width * .25, width * .25) - oldVx, -width * .3 * elapsed, width * .3 * elapsed);
	const x = previous.x + (oldVx + vx) * .5 * elapsed;
	const groundY = f.padY + height * .25, predictedY = f.y + lead;
	const travelY = clamp(previous.y, predictedY - height * COLLECTOR_VERTICAL_DEAD_ZONE, predictedY + height * COLLECTOR_VERTICAL_DEAD_ZONE);
	const altitudeRelease = smooth((profile.freeVertical ? Math.abs(altitude) : Math.max(0, altitude)) / height, .05, .2);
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
		zoomTarget,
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
//#region src/systems/melasChasmaSite.ts
var MELAS_EXPLORATION = {
	minX: -280,
	maxX: 280,
	maxY: 330,
	viewHeight: 110,
	par: 150,
	fuel: 600,
	recordKey: "astra.flightV3.mars.vmar.melas-search-v2.records.v1",
	previousRecordKey: "astra.flightV3.mars.vmar.melas-floor.records.v1"
};
var isMelasCollector = (f) => f.worldId === "mars" && f.stage.site === "vmar" && f.mode === "collector" && !!f.standalone && !!f.authoredCollector;
/** A low western pocket, high traverse and eastern descent; fixed on every viewport. */
var MELAS_TARGETS = [
	[30, 40],
	[-170, 28],
	[-205, 155],
	[45, 245],
	[215, 100]
];
function melasCollectorLevel() {
	const w = WORLDS.mars;
	return {
		id: "mars_vmar_melas-search-v2",
		name: "MARS · VALLES MARINERIS",
		note: "Explore the western floor pockets, climb into the canyon and cross to the eastern shelf. Find five orbs in any order, then return HOME.",
		worldId: "mars",
		siteId: "vmar",
		g: w.g,
		air: w.air,
		spaceW: 560,
		spaceH: 330,
		groundY: 24,
		par: MELAS_EXPLORATION.par,
		start: {
			x: 60,
			y: 24
		},
		platforms: [],
		collectibles: MELAS_TARGETS.map(([x, y]) => ({
			x: 60 + x,
			y: 24 + y,
			worldId: "mars",
			kind: "target"
		}))
	};
}
//#endregion
//#region src/ui/melasRecords.ts
/** Read-only course history; the expanded search never competes with the old circuit. */
function melasRecordRows(storage) {
	const rows = [];
	for (const key of [MELAS_EXPLORATION.recordKey, MELAS_EXPLORATION.previousRecordKey]) {
		let data;
		try {
			data = JSON.parse(storage.getItem(key) ?? "null");
		} catch {
			continue;
		}
		for (const original of validV3Runs(data)) {
			const r = masteryDisplay(original), historical = key !== MELAS_EXPLORATION.recordKey || r.mode !== "collector";
			rows.push({
				id: r.id,
				at: r.at,
				category: "main",
				world: "mars",
				site: "Valles Marineris",
				activity: r.mode === "lander" ? "Lander" : "Collector",
				era: "Present day",
				scoring: historical ? "Historical compact floor course" : "Melas canyon exploration",
				cohort: `${key}:${r.mode}:${scoreScale(r)}`,
				status: "Finished",
				score: r.score,
				unit: "points",
				time: r.time,
				fuel: r.fuel,
				speed: r.speed,
				setup: r.setup,
				modern: true,
				details: `Drive: ${r.drive}`,
				historical
			});
		}
	}
	return rows;
}
//#endregion
//#region .qa/camera-wind-release/entry.ts
function melasHistoricalAwards(storage) {
	let rows;
	try {
		rows = JSON.parse(storage.getItem("astra.flightV3.mars.vmar.melas-floor.records.v1") ?? "null");
	} catch {
		return [];
	}
	return validV3Runs(rows).map((original) => {
		const r = masteryDisplay(original);
		return {
			mode: r.mode,
			a: r.scoringVersion === "mastery-v2" && (r.grade === "A" || !original.calibrationVersion && original.grade === "A")
		};
	});
}
//#endregion
export { COLLECTOR_PICKUP_HOLD, COLLECTOR_SIDE_PADDING, COLLECTOR_VERTICAL_DEAD_ZONE, COLLECTOR_ZOOM_THRESHOLD, MELAS_EXPLORATION, collectorHorizontalGoal, collectorLandingReady, isMelasCollector, melasCollectorLevel, melasHistoricalAwards, melasRecordRows, stepCollectorCamera };
