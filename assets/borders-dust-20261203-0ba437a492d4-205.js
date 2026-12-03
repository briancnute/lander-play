import * as __borders from './collector-borders-7972c8d064cc.js';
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
//#region src/systems/jupiterFlight.ts
/** Nominal Jupiter gravity, held constant over this compact arcade flight envelope.
* The GRS prototype descends through illustrative clouds to a drifting powered
* station. The simplified zero-drag/zero-gust flight is fictional stabilization,
* not a claim of an airless or windless atmosphere. This visual prototype retains
* the approved flight forces; no station altitude or weather profile is measured. */
var JUPITER_FLIGHT_GRAVITY = 24.79;
//#endregion
//#region src/systems/jupiterPolarCourse.ts
/** Authored game metres above an illustrative polar backdrop, not station altitudes. */
var JUPITER_POLAR_LIMIT = 130;
var JUPITER_POLAR_PAR = 100;
var JUPITER_POLAR_HOME_X = 0;
var JUPITER_POLAR = {...__borders.paddedCollectorBounds(-135,155,[-78,120]),
	minY: -125,
	maxY: 180,
	viewHeight: 110,
	fuel: 1200
};
/** A tall asymmetric arc, followed by a deep crossing below the finite HOME deck. */
var JUPITER_POLAR_CAPSULES = [
	[-24, 28],
	[-78, 92],
	[42, 135],
	[120, 55],
	[80, -62],
	[-48, -88]
];
var isJupiterPolarCollector = (f) => f.worldId === "jupiter" && f.mode === "collector" && f.stage.site === "pole";
function jupiterPolarLevel() {
	return {
		id: "jupiter_pole_cloud_search_v3",
		name: "POLAR CYCLONE RING",
		note: "Explore the high cyclone arc and deep clouds for six capsules, then return HOME.",
		worldId: "jupiter",
		siteId: "pole",
		spaceW: JUPITER_POLAR.maxX-JUPITER_POLAR.minX,
		spaceH: 305,
		g: JUPITER_FLIGHT_GRAVITY,
		air: 0,
		par: 100,
		start: {
			x: 0,
			y: TUNING.PLATFORM_Y
		},
		platforms: [],
		collectibles: JUPITER_POLAR_CAPSULES.map(([x, y]) => ({
			x,
			y: y + TUNING.PLATFORM_Y,
			worldId: "jupiter",
			kind: "target"
		}))
	};
}
//#endregion
export { JUPITER_POLAR, JUPITER_POLAR_CAPSULES, JUPITER_POLAR_HOME_X, JUPITER_POLAR_LIMIT, JUPITER_POLAR_PAR, isJupiterPolarCollector, jupiterPolarLevel };
