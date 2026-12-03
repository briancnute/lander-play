import * as __borders from './collector-borders-7972c8d064cc.js';
import { o as WORLDS } from "./borders-dust-20261203-0ba437a492d4-182.js";
import { h as validV3Runs } from "./borders-dust-20261203-0ba437a492d4-111.js";
import { a as masteryDisplay, u as scoreScale } from "./borders-dust-20261203-0ba437a492d4-144.js";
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
function stepCollectorCamera(...args){return __borders.stepCollectorCamera(...args);}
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
var MELAS_EXPLORATION = {...__borders.paddedCollectorBounds(-280,280,[-205,215]),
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
		spaceW: MELAS_EXPLORATION.maxX-MELAS_EXPLORATION.minX,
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
