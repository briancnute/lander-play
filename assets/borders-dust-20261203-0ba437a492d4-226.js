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
//#region src/systems/saturnFlight.ts
/** Uses ASTRA's existing nominal Saturn gravity, not a measured polar station
* altitude. The powered station and calm, zero-drag envelope are fictional. */
var SATURN_FLIGHT_GRAVITY = WORLDS.saturn.g;
//#endregion
//#region src/systems/saturnVortexCourse.ts
/** Authored station-local metres, not measured weather or station altitudes. */
var SATURN_VORTEX_LIMIT = 150;
var SATURN_VORTEX_PAR = 115;
var SATURN_VORTEX = {...__borders.paddedCollectorBounds(-155,155,[-120,120]),
	minY: -125,
	maxY: 170,
	viewHeight: 110,
	fuel: 750
};
/** Reference shelves; each attempt samples within these safe search regions. */
var SATURN_VORTEX_CAPSULES = [
	[32, 35],
	[108, 72],
	[12, 126],
	[-88, 54],
	[-92, -78],
	[62, -42]
];
var isSaturnVortexCollector = (f) => f.worldId === "saturn" && f.mode === "collector" && f.stage.site === "south-vortex";
/** Independent positions inside separated shelves, mirrored as a whole so both
* directions are equally likely. No capsule enters the deck or boundary margin.
* Sample once at flight creation: pausing/resizing never regenerates a layout. */
function saturnVortexCapsules(random = Math.random) {
	const mirror = random() < .5 ? -1 : 1;
	return [
		[
			22,
			42,
			28,
			44
		],
		[
			92,
			120,
			60,
			86
		],
		[
			-18,
			30,
			112,
			140
		],
		[
			-110,
			-72,
			40,
			70
		],
		[
			-108,
			-76,
			-90,
			-64
		],
		[
			50,
			78,
			-56,
			-30
		]
	].map(([minX, maxX, minY, maxY]) => [mirror * (minX + (maxX - minX) * random()), minY + (maxY - minY) * random()]);
}
function saturnVortexLevel(random = Math.random) {
	return {
		id: "saturn_south-vortex_random_search_v3",
		name: "South Polar Vortex",
		note: "Search a fresh arrangement of six research capsules above and below HOME on every attempt, then return to the station.",
		worldId: "saturn",
		siteId: "south-vortex",
		spaceW: SATURN_VORTEX.maxX-SATURN_VORTEX.minX,
		spaceH: 295,
		g: SATURN_FLIGHT_GRAVITY,
		air: 0,
		par: 115,
		start: {
			x: 0,
			y: TUNING.PLATFORM_Y
		},
		platforms: [],
		collectibles: saturnVortexCapsules(random).map(([x, y]) => ({
			x,
			y: y + TUNING.PLATFORM_Y,
			worldId: "saturn",
			kind: "target"
		}))
	};
}
//#endregion
//#region src/data/saturnActivityContract.ts
var SATURN_EXPERIENCES = [
	{
		id: "hex-lander",
		home: "saturn/hex",
		engine: "modern-flight",
		site: "hex",
		latitude: 78
	},
	{
		id: "south-vortex-collector",
		home: "saturn/south-vortex",
		engine: "modern-flight",
		site: "south-vortex",
		latitude: -88
	},
	{
		id: "titan-expedition",
		home: "saturn/moons",
		engine: "moon-host",
		moon: "titan"
	},
	{
		id: "enceladus-expedition",
		home: "saturn/moons",
		engine: "moon-host",
		moon: "enceladus"
	},
	{
		id: "ring-runner",
		home: "saturn/ring-runner",
		engine: "ring-runner"
	}
];
var isSaturnActivity = (id) => SATURN_EXPERIENCES.some((e) => e.id === id);
/** Production namespaces are reserved now; the foundation never writes to them. */
function saturnRecordKey(activity, revision) {
	if (!isSaturnActivity(activity) || !Number.isInteger(revision) || revision < 1) throw Error("Invalid Saturn record identity");
	return `astra.saturn.${activity}.records.v${revision}`;
}
saturnRecordKey("hex-lander", 1);
var SATURN_VORTEX_ORIGINAL_RECORD_KEY = saturnRecordKey("south-vortex-collector", 1);
var SATURN_VORTEX_PREVIOUS_RECORD_KEY = saturnRecordKey("south-vortex-collector", 2);
var SATURN_VORTEX_RECORD_KEY = saturnRecordKey("south-vortex-collector", 3);
function roundScore(s) {
	return Math.round(Math.max(0, Math.min(100, Number.isFinite(s) ? s : 0)) * 10) / 10;
}
/** Current standard scores: the displayed tenth is the single grade authority. */
function letter(s) {
	s = roundScore(s);
	return s >= 90 ? "A" : s >= 80 ? "B" : "C";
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
var MASTERY_WEIGHTS = {
	lander: {
		time: .35,
		fuel: .4,
		soft: .25
	},
	collector: {
		time: .7,
		fuel: .2,
		soft: .1
	}
};
var LANDER_CALIBRATION_VERSION = "lander-human-v1";
var COLLECTOR_CALIBRATION_VERSION = "collector-identity-v1";
var LANDER_CALIBRATION_EXPONENT = .569;
var clamp = (n) => Math.max(0, Math.min(100, Number.isFinite(n) ? n : 0));
function calibrateLander(raw) {
	return 100 * Math.pow(clamp(raw) / 100, LANDER_CALIBRATION_EXPONENT);
}
/** Read-only, idempotent display projection. Never pass this view back to storage.
* Older V2 parts recover exact raw sums; otherwise the original rounded overall is used.
* Legacy/unknown scoring versions retain their own currency. */
function masteryDisplay(row) {
	if (row.scoringVersion !== "mastery-v2") return row;
	const activity = row.kind === "landing" || row.mode === "lander" ? "lander" : "collector";
	const expected = activity === "lander" ? LANDER_CALIBRATION_VERSION : COLLECTOR_CALIBRATION_VERSION;
	if (row.calibrationVersion && row.calibrationVersion !== expected) return row;
	const w = MASTERY_WEIGHTS[activity], parts = normalizeScoreParts(row.scoreParts);
	const raw = row.rawScore ?? (parts ? parts.time * w.time + parts.fuel * w.fuel + parts.soft * w.soft : row.score);
	const score = roundScore(row.calibrationVersion || activity === "collector" ? row.score : calibrateLander(raw));
	return {
		...row,
		score,
		grade: letter(score),
		rawScore: raw,
		calibrationVersion: expected
	};
}
function scoreScale(row) {
	return row.scoringVersion === "mastery-v2" ? row.calibrationVersion === "lander-human-v1" ? "V2 Lander · human v1" : row.calibrationVersion === "collector-identity-v1" ? "V2 Collector · unchanged" : row.calibrationVersion ? `V2 · ${row.calibrationVersion}` : "V2 · original" : row.scoringVersion ?? "Historical";
}
function normalizeScoreParts(value) {
	if (!value || typeof value !== "object") return void 0;
	const s = value;
	return [
		s.time,
		s.fuel,
		s.soft
	].every((n) => typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 100) ? {
		time: s.time,
		fuel: s.fuel,
		soft: s.soft
	} : void 0;
}
//#endregion
//#region src/data/flightTuning.ts
function normalizeFlightTuning(value) {
	if (!value || typeof value !== "object") return void 0;
	const s = value;
	if (!Array.isArray(s.power) || s.power.length !== 3 || !s.power.every((n) => typeof n === "number" && Number.isFinite(n) && n >= .5 && n <= 3) || !Number.isFinite(s.turn) || s.turn < .1 || s.turn > 1.5) return void 0;
	if (s.collectorTurn !== void 0 && (!Number.isFinite(s.collectorTurn) || s.collectorTurn < .1 || s.collectorTurn > 1.5)) return void 0;
	return {
		power: [...s.power],
		turn: s.turn,
		...s.collectorTurn !== void 0 ? { collectorTurn: s.collectorTurn } : {},
		...s.planetDefault === true ? { planetDefault: true } : {}
	};
}
var validEra = (v) => v === "mars-water-v1" || v === "mercury-bombardment-v1";
//#endregion
//#region src/systems/explorationCalendar.ts
/** UTC margins preserve local year 1 / December 31, 3000 across time zones. */
var MIN_EXPLORATION_EPOCH = Date.parse("0000-12-31T00:00:00Z");
var MAX_EXPLORATION_EPOCH = Date.parse("3001-01-02T00:00:00Z");
function supportedExplorationDate(date) {
	return Number.isFinite(+date) && +date >= MIN_EXPLORATION_EPOCH && +date < MAX_EXPLORATION_EPOCH;
}
//#endregion
//#region src/save/FlightSetup.ts
/** Missing/invalid historical metadata stays unknown; never infer it from today's defaults. */
function normalizeFlightSetup(value) {
	if (!value || typeof value !== "object") return void 0;
	const s = value;
	const finite = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0;
	if (s.throttleCount !== 1 && s.throttleCount !== 2 || !finite(s.gravity) || s.gravity === 0 || !finite(s.turnRate) || !Array.isArray(s.thrustAccel) || s.thrustAccel.length !== 3 || !s.thrustAccel.every(finite)) return void 0;
	const tuning = normalizeFlightTuning(s.tuning);
	return {
		...tuning ? { tuning } : {},
		...finite(s.landingTurnRate) ? { landingTurnRate: s.landingTurnRate } : {},
		...finite(s.landerTurn) ? { landerTurn: s.landerTurn } : {},
		throttleCount: s.throttleCount,
		gravity: s.gravity,
		thrustAccel: [...s.thrustAccel],
		turnRate: s.turnRate
	};
}
//#endregion
//#region src/systems/playLighting.ts
var PLAY_LIGHTING_CHOICES = [
	"selected",
	"day",
	"dusk",
	"night"
];
var normalizePlayLighting = (value) => PLAY_LIGHTING_CHOICES.includes(value) ? value : "selected";
//#endregion
//#region src/save/ExplorationTime.ts
function normalizeExplorationTime(value) {
	if (!value || typeof value !== "object") return void 0;
	const s = value, preset = normalizePlayLighting(s.lighting), lighting = preset === "selected" ? {} : { lighting: preset };
	if (s.mode === "era") return validEra(s.era) ? {
		mode: "era",
		era: s.era,
		...lighting
	} : void 0;
	if (s.mode !== "now" && s.mode !== "custom" || typeof s.epoch !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(s.epoch)) return void 0;
	const date = new Date(s.epoch);
	if (!supportedExplorationDate(date)) return void 0;
	const epoch = date.toISOString();
	if (epoch.slice(0, 19) !== s.epoch.slice(0, 19)) return void 0;
	return {
		mode: s.mode,
		epoch,
		...lighting
	};
}
//#endregion
//#region src/systems/flightV3.ts
function validV3Runs(value) {
	return Array.isArray(value) ? value.filter((r) => !!r && (r.scoringVersion === void 0 || r.scoringVersion === "mastery-v2") && ["lander", "collector"].includes(r.mode) && ["standard", "overpower"].includes(r.drive) && typeof r.environment === "boolean" && typeof r.id === "string" && typeof r.face === "string" && [
		r.at,
		r.time,
		r.fuel,
		r.speed,
		r.score,
		r.par
	].every(Number.isFinite) && r.time >= 0 && r.fuel >= 0 && r.fuel <= 100 && r.speed >= 0 && r.score >= 0 && r.score <= 100 && r.par > 0).map((r) => {
		const { explorationTime, setup, scoreParts, grade, scoringVersion, rawScore, calibrationVersion, ...rest } = r, time = normalizeExplorationTime(explorationTime), profile = normalizeFlightSetup(setup), parts = normalizeScoreParts(scoreParts);
		return {
			...rest,
			...typeof rawScore === "number" && Number.isFinite(rawScore) && rawScore >= 0 && rawScore <= 100 ? { rawScore } : {},
			...typeof calibrationVersion === "string" ? { calibrationVersion } : {},
			...scoringVersion === "mastery-v2" ? { scoringVersion } : {},
			...[
				"A",
				"B",
				"C"
			].includes(grade ?? "") ? { grade } : {},
			...parts ? { scoreParts: parts } : {},
			...profile ? { setup: profile } : {},
			...time ? { explorationTime: time } : {}
		};
	}) : [];
}
//#endregion
//#region src/ui/saturnRecords.ts
/** Read-only course history; the expanded search never competes with the old circuit. */
function saturnVortexRecordRows(storage) {
	const rows = [];
	for (const key of [
		SATURN_VORTEX_RECORD_KEY,
		SATURN_VORTEX_PREVIOUS_RECORD_KEY,
		SATURN_VORTEX_ORIGINAL_RECORD_KEY
	]) {
		let data;
		try {
			data = JSON.parse(storage.getItem(key) ?? "null");
		} catch {
			continue;
		}
		for (const original of validV3Runs(data)) {
			const r = masteryDisplay(original), historical = key !== SATURN_VORTEX_RECORD_KEY || r.mode !== "collector";
			rows.push({
				id: r.id,
				at: r.at,
				category: "main",
				world: "saturn",
				site: "South Polar Vortex",
				activity: r.mode === "lander" ? "Lander" : "Collector",
				era: "Present day",
				scoring: key === SATURN_VORTEX_ORIGINAL_RECORD_KEY ? "Historical three-capsule course" : key === SATURN_VORTEX_PREVIOUS_RECORD_KEY ? "Historical fixed cloud search" : "Randomized cloud search",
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
//#region src/systems/saturnCourseHistory.ts
/** Preserve earned rewards without placing earlier layouts on the current board. */
function saturnVortexHistoricalAwards(storage) {
	const awards = [];
	for (const key of [SATURN_VORTEX_PREVIOUS_RECORD_KEY, SATURN_VORTEX_ORIGINAL_RECORD_KEY]) {
		let data;
		try {
			data = JSON.parse(storage.getItem(key) ?? "null");
		} catch {
			continue;
		}
		for (const original of validV3Runs(data)) {
			const r = masteryDisplay(original);
			awards.push({
				mode: r.mode,
				a: r.scoringVersion === "mastery-v2" && (r.grade === "A" || !original.calibrationVersion && original.grade === "A")
			});
		}
	}
	return awards;
}
//#endregion
export { SATURN_VORTEX, SATURN_VORTEX_CAPSULES, SATURN_VORTEX_LIMIT, SATURN_VORTEX_PAR, isSaturnVortexCollector, saturnVortexCapsules, saturnVortexHistoricalAwards, saturnVortexLevel, saturnVortexRecordRows };
