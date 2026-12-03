import * as __jupiterCourse from './borders-dust-20261203-0ba437a492d4-205.js';
import * as __gas from './borders-dust-20261203-0ba437a492d4-00.js';
//#region src/data/moonFlightSites.ts
var e = {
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
function t(t) {
	return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
//#endregion
//#region src/data/uranusActivityContract.ts
var n = (e) => `astra.uranus.${e===`relay`?`relay-cloud-search-v2`:e}.records.v1`, r = {
	LATERAL: 13,
	BURN_K: .4,
	FUEL_MAX: 100,
	SAFE_VY: 2.5,
	SAFE_VX: 1.6,
	SAFE_ANG: .17,
	SUBSTEPS: 3,
	ROT_RATE: 2.5,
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
function i(e) {
	return Math.round(Math.max(0, Math.min(100, Number.isFinite(e) ? e : 0)) * 10) / 10;
}
function a(e) {
	return e = i(e), e >= 90 ? "A" : e >= 80 ? "B" : "C";
}
//#endregion
//#region src/systems/collector.ts
var o = [
	1.5,
	1.7,
	1.85
];
function s(e) {
	let t = e && e.length === 3 ? e : r.TH_MULT, n = [
		0,
		1,
		2
	].map((e) => +(Math.max(0, t[e]) * o[e]).toFixed(3));
	return n[1] = Math.max(n[1], n[0] + .15), n[2] = Math.max(n[2], n[1] + .15), n;
}
({ ...r }), s(r.TH_MULT);
var c = {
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
}, l = "lander-human-v1", u = "collector-identity-v1", d = .569, f = (e) => Math.max(0, Math.min(100, Number.isFinite(e) ? e : 0));
function p(e) {
	return 100 * (f(e) / 100) ** d;
}
function m(e) {
	if (e.scoringVersion !== "mastery-v2") return e;
	let t = e.kind === "landing" || e.mode === "lander" ? "lander" : "collector", n = t === "lander" ? l : u;
	if (e.calibrationVersion && e.calibrationVersion !== n) return e;
	let r = c[t], o = h(e.scoreParts), s = e.rawScore ?? (o ? o.time * r.time + o.fuel * r.fuel + o.soft * r.soft : e.score), d = i(e.calibrationVersion || t === "collector" ? e.score : p(s));
	return {
		...e,
		score: d,
		grade: a(d),
		rawScore: s,
		calibrationVersion: n
	};
}
function h(e) {
	if (!e || typeof e != "object") return;
	let t = e;
	return [
		t.time,
		t.fuel,
		t.soft
	].every((e) => typeof e == "number" && Number.isFinite(e) && e >= 0 && e <= 100) ? {
		time: t.time,
		fuel: t.fuel,
		soft: t.soft
	} : void 0;
}
//#endregion
//#region src/data/jupiterActivityContract.ts
var g = {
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
}, _ = "astra.flightV3.jupiter.grs.overlook.records.v1", v = "astra.flightV3.jupiter.pole.cyclone.records.v3", y = {
	moon: {
		id: "moon",
		name: "MOON",
		g: 1.62,
		air: 0,
		wind: 0,
		gust: 0,
		platform: !1,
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
				survey: !0
			},
			{
				id: "ari",
				name: e.ari.name.toUpperCase(),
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
				survey: !0
			},
			{
				id: "ori",
				name: "ORIENTALE BASIN",
				skin: "day",
				survey: !0
			},
			{
				id: "mar",
				name: "MARIUS HILLS",
				skin: "day",
				survey: !0
			},
			{
				id: "shkr",
				name: e.shkr.name.toUpperCase(),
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
		platform: !1,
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
				survey: !0
			},
			{
				id: "tol",
				name: "TOLKIEN CRATER",
				skin: "night",
				survey: !0
			},
			{
				id: "rup",
				name: "DISCOVERY RUPES",
				skin: "day",
				survey: !0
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
				survey: !0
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
				survey: !0
			},
			{
				id: "deg",
				name: "DEGAS CRATER",
				skin: "day",
				survey: !0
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
		id: "mars",
		name: "MARS",
		g: 3.71,
		air: .12,
		wind: 11,
		gust: 1.15,
		platform: !1,
		devil: !0,
		windK: .9,
		storm: !0,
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
				devil: !1,
				survey: !0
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
				devil: !1
			},
			{
				id: "gale",
				name: "MOUNT SHARP",
				game: "collect",
				skin: "dusk",
				devil: !1
			},
			{
				id: "vik",
				name: "CHRYSE PLANITIA",
				skin: "day",
				survey: !0
			},
			{
				id: "pc",
				name: "NORTH POLAR CAP",
				skin: "day",
				devil: !1,
				hazard: "freeze",
				survey: !0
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
				devil: !1
			},
			{
				id: "heli",
				name: "INGENUITY",
				game: "play",
				scene: "Heli",
				skin: "day",
				devil: !1,
				survey: !0
			},
			{
				id: "rally",
				name: "MERIDIANI PLANUM",
				game: "play",
				scene: "Rover",
				skin: "day",
				devil: !1
			},
			{
				id: "hel",
				name: "HELLAS BASIN",
				skin: "day",
				survey: !0
			},
			{
				id: "med",
				name: "MEDUSAE FOSSAE",
				skin: "dusk",
				survey: !0
			},
			{
				id: "uto",
				name: "UTOPIA PLANITIA",
				skin: "day",
				survey: !0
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
		platform: !1,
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
		platform: !1,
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
				centeredPad: !0
			},
			{
				id: "max",
				name: "MAXWELL MONTES",
				skin: "day",
				haze: .08,
				survey: !0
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
				survey: !0
			},
			{
				id: "pan",
				name: "THE PANCAKE DOMES",
				skin: "day",
				survey: !0
			},
			{
				id: "art",
				name: "ARTEMIS CORONA",
				skin: "dusk",
				survey: !0
			},
			{
				id: "mead",
				name: "MEAD CRATER",
				skin: "day",
				survey: !0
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
		platform: !0,
		accent: "#e8b98a",
		sky: "#1a1410",
		gnd: "#2a2018",
		desc: "The storm king",
		spinMul: 2.2,
		sites: [
			{
				id: "grs",
				name: g.grs.name.toUpperCase(),
				skin: "day"
			},
			{
				id: "pole",
				name: g.pole.name.toUpperCase(),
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
				name: g.moons.name.toUpperCase(),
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
		platform: !0,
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
		platform: !0,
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
		platform: !0,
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
		platform: !1,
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
}, ee = [
	"mercury",
	"venus",
	"earth",
	"moon",
	"mars",
	"jupiter",
	"saturn",
	"uranus",
	"neptune"
], b = [
	"mercury",
	"venus",
	"earth",
	"moon",
	"mars",
	"jupiter",
	"saturn",
	"uranus",
	"neptune"
], x = {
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
	moon_shkr: e.shkr.anchor.lonDeg * Math.PI / 180,
	moon_ari: e.ari.anchor.lonDeg * Math.PI / 180,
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
85.77 * Math.PI / 180, e.shkr.anchor.latDeg * Math.PI / 180, e.ari.anchor.latDeg * Math.PI / 180, 35.515 * Math.PI / 180, -89.45 * Math.PI / 180, .67408 * Math.PI / 180, Math.PI / 12, Math.PI / 12, -88 * Math.PI / 180;
var S = (e, t) => Math.atan2((Math.sin(e) + Math.sin(t)) / 2, (Math.cos(e) + Math.cos(t)) / 2);
x.mercury_lanes - Math.PI / 2, S(x.venus_ven, x.venus_maat), S(x.moon_shk, x.moon_tyc), S(x.mars_jez, x.mars_tp), ((e) => Math.atan2(e.reduce((e, t) => e + Math.sin(t), 0) / e.length, e.reduce((e, t) => e + Math.cos(t), 0) / e.length))(Object.entries(x).filter(([e]) => e.startsWith("earth_")).map(([, e]) => e));
//#endregion
//#region src/data/craftTune.ts
var te = 9.81;
function ne(e) {
	let t = y[e ?? ""]?.g ?? te;
	return Math.max(1, te / t);
}
//#endregion
//#region src/data/flightTuning.ts
function re(e) {
	if (!e || typeof e != "object") return;
	let t = e;
	if (!(!Array.isArray(t.power) || t.power.length !== 3 || !t.power.every((e) => typeof e == "number" && Number.isFinite(e) && e >= .5 && e <= 3) || !Number.isFinite(t.turn) || t.turn < .1 || t.turn > 1.5) && !(t.collectorTurn !== void 0 && (!Number.isFinite(t.collectorTurn) || t.collectorTurn < .1 || t.collectorTurn > 1.5))) return {
		power: [...t.power],
		turn: t.turn,
		...t.collectorTurn === void 0 ? {} : { collectorTurn: t.collectorTurn },
		...t.planetDefault === !0 ? { planetDefault: !0 } : {}
	};
}
function ie(e, t) {
	if (!t) return [...e];
	let n = e.map((e, n) => e * t.power[n]);
	return n[1] = Math.max(n[0] * 1.01, n[1]), n[2] = Math.max(n[1] * 1.01, n[2]), n;
}
var ae = "2000-01-01T12:00:00.000Z", oe = (e) => e === "mars-water-v1" || e === "mercury-bombardment-v1", se = Date.parse("0000-12-31T00:00:00Z"), ce = Date.parse("3001-01-02T00:00:00Z");
function C(e) {
	return Number.isFinite(+e) && +e >= se && +e < ce;
}
//#endregion
//#region src/systems/explorationMoment.ts
var le = "lander.exploration.moment.v1", ue = "lander.exploration.clock.v1", de = (e) => {
	if (typeof e != "string") return;
	let t = Date.parse(/Z$|[+-]\d\d:\d\d$/.test(e) ? e : e.replace(" ", "T") + "Z");
	return C(new Date(t)) ? new Date(t).toISOString() : void 0;
};
function fe(e) {
	if (!e || typeof e != "object") return;
	let t = e, n = de(t.customEpoch);
	if (!(t.mode === "custom" && !n)) {
		if (t.mode === "era") return oe(t.era) ? {
			mode: "era",
			era: t.era,
			exactMode: t.exactMode === "custom" && n ? "custom" : "now",
			...n ? { customEpoch: n } : {}
		} : void 0;
		if (!(t.mode !== "now" && t.mode !== "custom")) return {
			mode: t.mode,
			...n ? { customEpoch: n } : {}
		};
	}
}
function pe(e) {
	try {
		return JSON.parse(localStorage.getItem(e) || "null");
	} catch {
		return null;
	}
}
function me() {
	let e = fe(pe(ue));
	if (e) return e;
	let t = de(pe(le)?.epoch);
	return t ? {
		mode: "custom",
		customEpoch: t
	} : { mode: "now" };
}
function he(e, t = Date.now()) {
	return e.mode === "era" ? ae : e.mode === "custom" && e.customEpoch ? e.customEpoch : (/* @__PURE__ */ new Date(Math.floor(t / 6e4) * 6e4)).toISOString();
}
//#endregion
//#region src/systems/displayPreferences.ts
var ge = "lander.display.preferences.v1", _e = {
	hour24: !1,
	timeZone: "America/New_York",
	units: "american"
};
function ve(e = ge) {
	try {
		let t = JSON.parse(localStorage.getItem(e) || "{}");
		return {
			hour24: t.hour24 === !0,
			timeZone: typeof t.timeZone == "string" && t.timeZone ? t.timeZone : _e.timeZone,
			units: t.units === "metric" ? "metric" : "american"
		};
	} catch {
		return { ..._e };
	}
}
//#endregion
//#region src/systems/earthUnderwater.ts
var ye = "astra.play.earth-setting.v1";
function be(e, t, n = ve().timeZone) {
	if (e !== "earth") return !1;
	if (!t) {
		try {
			let e = localStorage.getItem(ye);
			if (e === "present" || e === "year3000") return e === "year3000";
		} catch {}
		t = me();
	}
	if (e !== "earth" || t.mode === "era") return !1;
	let r = new Date(he(t));
	try {
		return new Intl.DateTimeFormat("en-US", {
			timeZone: n,
			year: "numeric",
			calendar: "gregory"
		}).format(r) === "3000";
	} catch {
		return r.getUTCFullYear() === 3e3;
	}
}
var xe = .22;
//#endregion
//#region src/systems/sim.ts
function Se(e, t, n = r, i, a = "auto", o, s) {
	let c = (i ?? n.TH_MULT)[e] * (t.underwater ? xe : 1), l = t.thrustMul ?? 1;
	return a === "planet" ? c * (s ?? t.g) * l : a === "custom" && o?.[e] ? c * n.G_REF : c * t.g * l;
}
//#endregion
//#region src/save/FlightSetup.ts
function Ce(e) {
	if (!e || typeof e != "object") return;
	let t = e, n = (e) => typeof e == "number" && Number.isFinite(e) && e >= 0;
	if (t.throttleCount !== 1 && t.throttleCount !== 2 || !n(t.gravity) || t.gravity === 0 || !n(t.turnRate) || !Array.isArray(t.thrustAccel) || t.thrustAccel.length !== 3 || !t.thrustAccel.every(n)) return;
	let r = re(t.tuning);
	return {
		...r ? { tuning: r } : {},
		...n(t.landingTurnRate) ? { landingTurnRate: t.landingTurnRate } : {},
		...n(t.landerTurn) ? { landerTurn: t.landerTurn } : {},
		throttleCount: t.throttleCount,
		gravity: t.gravity,
		thrustAccel: [...t.thrustAccel],
		turnRate: t.turnRate
	};
}
//#endregion
//#region src/systems/playLighting.ts
var we = [
	"selected",
	"day",
	"dusk",
	"night"
], Te = (e) => we.includes(e) ? e : "selected";
//#endregion
//#region src/save/ExplorationTime.ts
function Ee(e) {
	if (!e || typeof e != "object") return;
	let t = e, n = Te(t.lighting), r = n === "selected" ? {} : { lighting: n };
	if (t.mode === "era") return oe(t.era) ? {
		mode: "era",
		era: t.era,
		...r
	} : void 0;
	if (t.mode !== "now" && t.mode !== "custom" || typeof t.epoch != "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(t.epoch)) return;
	let i = new Date(t.epoch);
	if (!C(i)) return;
	let a = i.toISOString();
	if (a.slice(0, 19) === t.epoch.slice(0, 19)) return {
		mode: t.mode,
		epoch: a,
		...r
	};
}
//#endregion
//#region src/data/neptuneActivityContract.ts
var De = {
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
function Oe(e) {
	return De[e]?.mode;
}
function ke(e) {
	if (!Oe(e)) throw Error("Unsupported Neptune flight site");
	return `astra.neptune.${e === "gds" ? "dark-spot-lander" : "scooter-collector"}.records.v1`;
}
//#endregion
//#region src/data/saturnActivityContract.ts
var Ae = [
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
], je = (e) => Ae.some((t) => t.id === e);
function Me(e, t) {
	if (!je(e) || !Number.isInteger(t) || t < 1) throw Error("Invalid Saturn record identity");
	return `astra.saturn.${e}.records.v${t}`;
}
var Ne = Me("hex-lander", 1), Pe = Me("south-vortex-collector", 1), Fe = "astra.flightV3.caloris.records.v1", Ie = (e, t = "mercury") => t === "mercury" && e === "prokofiev" ? "astra.flightV3.mercury.prokofiev.crater-v1.records.v1" : t === "uranus" && ["station", "relay"].includes(e) ? n(e) : t === "neptune" ? ke(e) : t === "saturn" && e === "south-vortex" ? Pe : t === "saturn" && e === "hex" ? Ne : t === "jupiter" && e === "grs" ? _ : t === "jupiter" && e === "pole" ? v : t === "mars" && e === "vmar" ? "astra.flightV3.mars.vmar.melas-floor.records.v1" : t === "mars" && e === "vm" ? "astra.flightV3.mars.vm.caldera-rim.records.v1" : t === "mercury" ? e === "pro" ? "astra.flightV3.mercury.pro.records.v1" : Fe : `astra.flightV3.${t}.${e}.records.v1`;
function Le(e) {
	return Array.isArray(e) ? e.filter((e) => !!e && (e.scoringVersion === void 0 || e.scoringVersion === "mastery-v2") && ["lander", "collector"].includes(e.mode) && ["standard", "overpower"].includes(e.drive) && typeof e.environment == "boolean" && typeof e.id == "string" && typeof e.face == "string" && [
		e.at,
		e.time,
		e.fuel,
		e.speed,
		e.score,
		e.par
	].every(Number.isFinite) && e.time >= 0 && e.fuel >= 0 && e.fuel <= 100 && e.speed >= 0 && e.score >= 0 && e.score <= 100 && e.par > 0).map((e) => {
		let { explorationTime: t, setup: n, scoreParts: r, grade: i, scoringVersion: a, rawScore: o, calibrationVersion: s, ...c } = e, l = Ee(t), u = Ce(n), d = h(r);
		return {
			...c,
			...typeof o == "number" && Number.isFinite(o) && o >= 0 && o <= 100 ? { rawScore: o } : {},
			...typeof s == "string" ? { calibrationVersion: s } : {},
			...a === "mastery-v2" ? { scoringVersion: a } : {},
			...[
				"A",
				"B",
				"C"
			].includes(i ?? "") ? { grade: i } : {},
			...d ? { scoreParts: d } : {},
			...u ? { setup: u } : {},
			...l ? { explorationTime: l } : {}
		};
	}) : [];
}
Object.freeze({
	speedCap: 30,
	acceleration: 30 / (3 - .24 * (1 - Math.exp(-3 / .24))),
	throttleOnset: .24,
	coastDeceleration: 10,
	wheelResponse: 17.57142857142857,
	wheelbase: 3.6,
	lowSpeedWheelAngle: .65 * 1.3,
	highSpeedWheelAngle: .24 * 1.3,
	maxHeading: Math.PI * .39
});
//#endregion
//#region src/data/mercurySensorCraters.json
var Re = /*#__PURE__*/ JSON.parse("[{\"x\":-108.45483082858846,\"z\":-40.4384607616812,\"r\":7.0152749560805,\"d\":0.911985744290465},{\"x\":-87.97027285862714,\"z\":-37.87361118616536,\"r\":6.818925592598066,\"d\":0.8864603270377486},{\"x\":-65.80257964553311,\"z\":-39.23703518602997,\"r\":6.598920538245279,\"d\":0.8578596699718863},{\"x\":-43.60830477811396,\"z\":-35.1159625868313,\"r\":7.167382125064306,\"d\":0.9317596762583599},{\"x\":-22.023835179861635,\"z\":-37.34186972677708,\"r\":7.1389717311098435,\"d\":0.9280663250442797},{\"x\":-0.6458583092316985,\"z\":-40.49011384183541,\"r\":6.633457392369509,\"d\":0.8623494610080362},{\"x\":22.297054783906788,\"z\":-39.24104482587427,\"r\":6.410498470613275,\"d\":0.8333648011797258},{\"x\":44.321262035518885,\"z\":-40.514575948473066,\"r\":7.331986819444753,\"d\":0.9531582865278179},{\"x\":65.07488463120535,\"z\":-35.56132090650499,\"r\":6.3439729186476645,\"d\":0.8247164794241965},{\"x\":88.90464014466852,\"z\":-36.17317906068638,\"r\":7.2512451961292665,\"d\":0.9426618754968047},{\"x\":110.69587714178488,\"z\":-39.885303747840226,\"r\":6.300130869707795,\"d\":0.8190170130620134},{\"x\":-121.78869090089574,\"z\":-67.74903263058513,\"r\":7.338761232215206,\"d\":0.9540389601879768},{\"x\":-98.42034106329083,\"z\":-72.20871469145641,\"r\":6.57340249992073,\"d\":0.854542324989695},{\"x\":-54.087034300900996,\"z\":-67.8927138526924,\"r\":7.137977983000106,\"d\":0.9279371377900139},{\"x\":11.560224941466004,\"z\":-67.32151106372476,\"r\":6.559339613856986,\"d\":0.8527141498014082},{\"x\":55.615131651517004,\"z\":-68.54686814080924,\"r\":7.0981462589764615,\"d\":0.92275901366694},{\"x\":76.12748271971941,\"z\":-71.06146931042895,\"r\":6.391327580423064,\"d\":0.8308725854549983},{\"x\":99.51368102105334,\"z\":-71.87888571061194,\"r\":6.843427881215802,\"d\":0.8896456245580543},{\"x\":120.88653094600886,\"z\":-68.81487596454099,\"r\":6.980524339563316,\"d\":0.9074681641432312},{\"x\":-43.32803296111524,\"z\":-100.77739320276305,\"r\":6.541293568408396,\"d\":0.8503681638930916},{\"x\":109.98339490173385,\"z\":-99.38716657552868,\"r\":6.526446189731814,\"d\":0.8484380046651359},{\"x\":66.3360503767617,\"z\":-163.82345433346927,\"r\":7.154061305087585,\"d\":0.9300279696613861},{\"x\":-121.16839757421985,\"z\":-196.50027706380934,\"r\":6.020514300207222,\"d\":0.7826668590269389},{\"x\":-120.80196964228526,\"z\":-259.14006676804274,\"r\":7.158939496761263,\"d\":0.9306621345789643},{\"x\":-54.4843570785597,\"z\":-264.9821609002538,\"r\":6.3195199622995215,\"d\":0.8215375950989379},{\"x\":33.10308656934649,\"z\":-260.0680677765049,\"r\":7.273710814975235,\"d\":0.9455824059467806},{\"x\":121.12721592839807,\"z\":-260.30394175695255,\"r\":6.992609760371092,\"d\":0.909039268848242},{\"x\":-66.51952515961602,\"z\":-294.4325217464939,\"r\":6.5551613737670635,\"d\":0.8521709785897182},{\"x\":-0.8928901618346572,\"z\":-292.5734756612219,\"r\":6.6814915837164905,\"d\":0.8685939058831438},{\"x\":21.834836394991726,\"z\":-295.43247135635465,\"r\":6.695768197341563,\"d\":0.8704498656544032},{\"x\":44.438403226435184,\"z\":-359.1921460865997,\"r\":6.91870229478322,\"d\":0.8994312983218186},{\"x\":-121.93300311500207,\"z\":-391.61358860414475,\"r\":6.853420591862383,\"d\":0.8909446769421098},{\"x\":-55.311749619431794,\"z\":-391.6894462821074,\"r\":6.435824928731018,\"d\":0.8366572407350323},{\"x\":-109.21510414360091,\"z\":-424.2574740815908,\"r\":6.764448646657485,\"d\":0.879378324065473},{\"x\":-44.00075207836926,\"z\":-420.1433349396102,\"r\":6.628691466565679,\"d\":0.8617298906535383},{\"x\":66.1332513098605,\"z\":-420.17395552806556,\"r\":6.859796956553646,\"d\":0.8917736043519741},{\"x\":109.04464271618053,\"z\":-420.8321409570053,\"r\":6.517594737951688,\"d\":0.8472873159337195},{\"x\":-33.970364295411855,\"z\":-451.4700534166768,\"r\":6.9973137961169725,\"d\":0.9096507934952065},{\"x\":10.875394775066525,\"z\":-454.1196893416345,\"r\":6.7711021039936945,\"d\":0.8802432735191803},{\"x\":120.77651661913842,\"z\":-451.6071780291386,\"r\":6.3026664275582585,\"d\":0.8193466355825736},{\"x\":-109.31959644658491,\"z\":-488.4093474056572,\"r\":6.881762542866186,\"d\":0.8946291305726042},{\"x\":77.88857363536954,\"z\":-519.4923517159186,\"r\":6.635114230438994,\"d\":0.8625648499570693},{\"x\":-110.99209991423413,\"z\":-551.912813866511,\"r\":6.65364260837832,\"d\":0.8649735390891816},{\"x\":-43.19142330624163,\"z\":-548.2200577179901,\"r\":7.15370876393128,\"d\":0.9299821393110664},{\"x\":-121.42590767750517,\"z\":-580.5142900189385,\"r\":6.917046188942169,\"d\":0.899216004562482},{\"x\":44.980152420699596,\"z\":-611.959397175815,\"r\":6.814468243096079,\"d\":0.8858808716024903},{\"x\":-76.06962577579543,\"z\":-647.1169598270208,\"r\":7.177704960617187,\"d\":0.9331016448802344},{\"x\":-33.9655825314112,\"z\":-645.3728838497773,\"r\":7.1843952859780185,\"d\":0.9339713871771425},{\"x\":-121.66227137902752,\"z\":-712.3851194893941,\"r\":7.102066368936914,\"d\":0.9232686279617988},{\"x\":-110.12125243945047,\"z\":-739.7339210566133,\"r\":6.472169925213956,\"d\":0.8413820902778143},{\"x\":-43.87228403799236,\"z\":-739.3486098530702,\"r\":6.793449656831248,\"d\":0.8831484553880623},{\"x\":-22.061943960841745,\"z\":-808.3978524804115,\"r\":6.7378939388453425,\"d\":0.8759262120498945},{\"x\":-120.53496425459161,\"z\":-837.711214481853,\"r\":7.097216970230602,\"d\":0.9226382061299783},{\"x\":-121.73714627558365,\"z\":-901.7966898111627,\"r\":6.5285987362162405,\"d\":0.8487178357081113},{\"x\":-54.23797227162868,\"z\":-899.969890337903,\"r\":6.784035664681063,\"d\":0.8819246364085382},{\"x\":121.50636245217174,\"z\":-903.7014886518009,\"r\":6.6750559532977105,\"d\":0.8677572739287024},{\"x\":-32.3667291929014,\"z\":-967.3130347849801,\"r\":6.893140810738274,\"d\":0.8961083053959756},{\"x\":54.3452595747076,\"z\":-964.0028216717765,\"r\":6.973260738839558,\"d\":0.9065238960491426},{\"x\":120.69672569911927,\"z\":-963.5506126550026,\"r\":7.182729917633365,\"d\":0.9337548892923375},{\"x\":-120.63962359214202,\"z\":-1029.9627227289602,\"r\":6.558667457769514,\"d\":0.8526267695100368},{\"x\":-76.36471917061135,\"z\":-1032.1159777436405,\"r\":6.721725689364972,\"d\":0.8738243396174464},{\"x\":55.56033641239628,\"z\":-1028.6830603992566,\"r\":6.574456192664917,\"d\":0.8546793050464393},{\"x\":98.66070141689852,\"z\":-1031.5057031419128,\"r\":6.4211582193059265,\"d\":0.8347505685097705},{\"x\":120.61961727496237,\"z\":-1030.249771967996,\"r\":6.894035558998713,\"d\":0.8962246226698327},{\"x\":-120.08472327003255,\"z\":-1095.5867449780926,\"r\":6.770742969279654,\"d\":0.8801965860063551},{\"x\":120.03469980787486,\"z\":-1093.4904834670015,\"r\":6.5775806808374595,\"d\":0.8550854885088698},{\"x\":-54.17948573548347,\"z\":-1155.0651590195484,\"r\":7.11344814146107,\"d\":0.9247482583899392},{\"x\":120.43759784009308,\"z\":-1157.9492493798025,\"r\":6.228681702524282,\"d\":0.8097286213281567},{\"x\":-65.62710129888728,\"z\":-1190.9521832251921,\"r\":6.610963025904127,\"d\":0.8594251933675365},{\"x\":-120.54834946850315,\"z\":-1221.7807727670297,\"r\":7.217004043947916,\"d\":0.938210525713229},{\"x\":-98.28413118049502,\"z\":-1221.9432326010428,\"r\":6.546165988170181,\"d\":0.8510015784621235},{\"x\":-55.73842189554125,\"z\":-1219.700619563926,\"r\":7.114041006139637,\"d\":0.9248253307981528},{\"x\":33.68159045744687,\"z\":-1219.5150468931533,\"r\":6.725063110654021,\"d\":0.8742582043850227},{\"x\":-65.42635943787172,\"z\":-1255.4135624589399,\"r\":6.4140298689250335,\"d\":0.8338238829602543},{\"x\":110.34164588479325,\"z\":-1252.2344357008114,\"r\":6.181159251838041,\"d\":0.8035507027389454},{\"x\":109.26685740752146,\"z\":-1317.104828205891,\"r\":6.34616172547476,\"d\":0.8250010243117188},{\"x\":-121.68080817395821,\"z\":-1413.2608655421063,\"r\":5.879989994619973,\"d\":0.7643986993005966},{\"x\":-0.1582107236608863,\"z\":-1443.6979970731772,\"r\":6.680403223620867,\"d\":0.8684524190707127},{\"x\":44.68417861685157,\"z\":-1443.3469475931488,\"r\":7.0938824926596675,\"d\":0.9222047240457568},{\"x\":-120.02359695592895,\"z\":-1478.752795076929,\"r\":6.924330070713743,\"d\":0.9001629091927866},{\"x\":121.21945095341653,\"z\":-1477.7888852325268,\"r\":6.602288003302517,\"d\":0.8582974404293272},{\"x\":44.58695913851261,\"z\":-1508.1034940495156,\"r\":7.35496256707101,\"d\":0.9561451337192314},{\"x\":-55.112106625922024,\"z\":-1541.4281307351775,\"r\":6.558352080960885,\"d\":0.8525857705249151},{\"x\":-66.79782763542607,\"z\":-1572.7181649217382,\"r\":6.819067248362906,\"d\":0.8864787422871778},{\"x\":-11.699367141351104,\"z\":-1604.8564645010047,\"r\":6.671233832215355,\"d\":0.8672603981879962},{\"x\":120.99961904715747,\"z\":-1604.900182817597,\"r\":7.243068432737292,\"d\":0.941598896255848},{\"x\":-121.71899673575535,\"z\":-1668.7083417056128,\"r\":7.022158528491607,\"d\":0.912880608703909},{\"x\":-76.38062558649108,\"z\":-1667.996654348448,\"r\":6.887111374778486,\"d\":0.8953244787212031},{\"x\":55.72874859860167,\"z\":-1667.8003298332915,\"r\":6.431050437722691,\"d\":0.8360365569039498},{\"x\":101.14791265223175,\"z\":-931.5461825183593,\"r\":2.3842113342100757,\"d\":0.30994747344730983},{\"x\":117.09146995376796,\"z\":-1139.9218701338395,\"r\":3.9131127099541656,\"d\":0.5087046522940415},{\"x\":97.24717708863318,\"z\":-325.9850125585217,\"r\":3.727541711996348,\"d\":0.48458042255952527},{\"x\":14.887516406364739,\"z\":-1690.151143653784,\"r\":3.3468232936005258,\"d\":0.4350870281680684},{\"x\":79.79056990146637,\"z\":-1372.95359509415,\"r\":4.747759034885316,\"d\":0.6172086745350911},{\"x\":22.8719627764076,\"z\":-1243.4555194957647,\"r\":3.7019317399719234,\"d\":0.4812511261963501},{\"x\":26.153650186024606,\"z\":-1163.4840851835907,\"r\":3.7732460120108797,\"d\":0.49052198156141436},{\"x\":95.51958200801164,\"z\":-854.5967325684614,\"r\":2.9860797677008653,\"d\":0.3881903698011125},{\"x\":-30.559655321761966,\"z\":-1059.4226480193902,\"r\":3.9173892714449288,\"d\":0.5092606052878408},{\"x\":-73.36938762106001,\"z\":-608.9356634265278,\"r\":2.662402553954469,\"d\":0.346112332014081},{\"x\":12.69409944023937,\"z\":-514.76423564367,\"r\":2.4824933602388652,\"d\":0.3227241368310525},{\"x\":-77.11910588201135,\"z\":-490.62595386756584,\"r\":4.6390856508394505,\"d\":0.6030811346091286},{\"x\":-3.5727041102945805,\"z\":-739.8908042989206,\"r\":5.945500615511676,\"d\":0.772915080016518},{\"x\":78.62114418204874,\"z\":-1215.7967100292444,\"r\":3.471361218396696,\"d\":0.4512769583915705},{\"x\":66.05429256986827,\"z\":-1539.6655386453494,\"r\":3.9943102194506235,\"d\":0.5192603285285811},{\"x\":-65.58438310027122,\"z\":-1317.580273434287,\"r\":4.822235457747611,\"d\":0.6268906095071896},{\"x\":-113.12295830063522,\"z\":-1334.512017640518,\"r\":2.7929154410521613,\"d\":0.363079007336781},{\"x\":0.35025051422417164,\"z\":-315.2563204721082,\"r\":6.317594288115935,\"d\":0.8212872574550716},{\"x\":-85.37719779182225,\"z\":-787.81367381569,\"r\":4.661969682392963,\"d\":0.6060560587110851},{\"x\":-37.30932182725519,\"z\":-1475.0387448514812,\"r\":2.5000894399557483,\"d\":0.3250116271942473},{\"x\":-74.38039519730955,\"z\":-1651.2310172244906,\"r\":4.598542971270033,\"d\":0.5978105862651044},{\"x\":-9.819038785994053,\"z\":-1283.321074800333,\"r\":2.3634859288006305,\"d\":0.307253170744082},{\"x\":43.86973593663424,\"z\":-550.2976873656735,\"r\":3.4530087713249107,\"d\":0.4488911402722384},{\"x\":-33.64454723428935,\"z\":-1185.342740335036,\"r\":3.7574408621527255,\"d\":0.48846731207985433},{\"x\":-20.954210250638425,\"z\":-686.5980196348391,\"r\":5.974443381411044,\"d\":0.7766776395834357},{\"x\":-47.345387865789235,\"z\":-1128.345078281127,\"r\":3.382392622073527,\"d\":0.43971104086955853},{\"x\":-23.936340112239122,\"z\":-53.027032230747864,\"r\":3.2192038860725303,\"d\":0.41849650518942894},{\"x\":21.924407374113798,\"z\":-610.6725912063848,\"r\":4.548527847783263,\"d\":0.5913086202118242},{\"x\":-67.96702779084444,\"z\":-1444.3681067915168,\"r\":4.669872569910294,\"d\":0.6070834340883382},{\"x\":8.746052357368171,\"z\":-1014.9839008459821,\"r\":3.790693114968282,\"d\":0.4927901049458767},{\"x\":38.73596010822803,\"z\":-942.0534559735097,\"r\":4.486583320325584,\"d\":0.583255831642326},{\"x\":7.406218504533172,\"z\":-1213.3150606474373,\"r\":2.536221607091801,\"d\":0.32970880892193416},{\"x\":94.02306202892214,\"z\":-627.9792524757795,\"r\":2.633390338439375,\"d\":0.3423407439971188},{\"x\":-58.307318076491356,\"z\":-112.3322448914405,\"r\":5.55460113416816,\"d\":0.7220981474418608},{\"x\":47.75120600592345,\"z\":-1582.763766902499,\"r\":2.5742712258254934,\"d\":0.33465525935731416},{\"x\":-83.14976793900132,\"z\":-1587.9942833341192,\"r\":4.73379564447982,\"d\":0.6153934337823767},{\"x\":-21.42987222969532,\"z\":-1123.2435810973402,\"r\":4.824143752160653,\"d\":0.6271386877808849},{\"x\":-114.15231538750231,\"z\":-869.6010534150992,\"r\":5.112714199943191,\"d\":0.6646528459926149},{\"x\":74.59608902595937,\"z\":-1201.6133312194142,\"r\":5.956723081459712,\"d\":0.7743740005897626},{\"x\":-98.48370578419417,\"z\":-268.04939300986007,\"r\":5.074882967565234,\"d\":0.6597347857834804},{\"x\":-95.65655162651092,\"z\":-705.1507871458307,\"r\":2.452340322956432,\"d\":0.31880424198433616},{\"x\":101.17880586441606,\"z\":-544.5486390963197,\"r\":2.4431828995887144,\"d\":0.31761377694653287},{\"x\":95.59712329693139,\"z\":-511.49915554677136,\"r\":2.59282836689804,\"d\":0.33706768769674517},{\"x\":-48.593230416066945,\"z\":-685.9773299610242,\"r\":5.305177834931767,\"d\":0.6896731185411297},{\"x\":-39.833949155174196,\"z\":-118.46556384814903,\"r\":4.425548548198267,\"d\":0.5753213112657748},{\"x\":-76.81309996265918,\"z\":-1500.850238581188,\"r\":3.8122465377652057,\"d\":0.49559204990947675},{\"x\":15.77603465411812,\"z\":-912.9404868162237,\"r\":3.440080124605447,\"d\":0.4472104161987081},{\"x\":-105.76997855957597,\"z\":-1677.8743040631525,\"r\":2.8178568744211994,\"d\":0.3663213936747559},{\"x\":34.219656634144485,\"z\":-1609.8326377989724,\"r\":3.074162344279711,\"d\":0.39964110475636244},{\"x\":-51.58583969157189,\"z\":-367.6671567023732,\"r\":4.2292269110572,\"d\":0.549799498437436},{\"x\":102.09515743330121,\"z\":-880.18968487042,\"r\":2.5046217334028125,\"d\":0.3256008253423656},{\"x\":60.556550374254584,\"z\":-1641.0154047294054,\"r\":4.12558777385147,\"d\":0.5363264106006912},{\"x\":-69.07919590268284,\"z\":-720.8914425503463,\"r\":4.144836785432367,\"d\":0.5388287821062077},{\"x\":52.64084443170577,\"z\":-1482.5155509100296,\"r\":4.522955043005447,\"d\":0.5879841555907082},{\"x\":13.609458757564425,\"z\":-856.0633826779667,\"r\":2.932240384345095,\"d\":0.38119124996486237},{\"x\":-1.033949258737266,\"z\":-814.6181307942607,\"r\":2.2888534257719955,\"d\":0.2975509453503594},{\"x\":-103.01928519271314,\"z\":-1098.7521486741025,\"r\":2.889238938689232,\"d\":0.37560106202960014},{\"x\":58.89698068238795,\"z\":-1409.4888995971996,\"r\":2.6654837614339733,\"d\":0.3465128889864165},{\"x\":-55.42754277121276,\"z\":-1054.002658512909,\"r\":5.70134725725407,\"d\":0.7411751434430291},{\"x\":-25.70024281926453,\"z\":-293.7474554742221,\"r\":3.7619559386463695,\"d\":0.48905427202402807},{\"x\":-64.23150980472565,\"z\":-1004.9905733985361,\"r\":4.053674764739776,\"d\":0.526977719416171},{\"x\":60.63179785758257,\"z\":-658.4396151208784,\"r\":5.770897949633285,\"d\":0.750216733452327},{\"x\":116.80035852268338,\"z\":-315.7542795117479,\"r\":3.1359420144716124,\"d\":0.4076724618813096},{\"x\":-77.82544085290283,\"z\":-1094.9502677074634,\"r\":6.1220724080225075,\"d\":0.795869413042926},{\"x\":107.5193404238671,\"z\":-1429.9763481656555,\"r\":3.8740007903426887,\"d\":0.5036201027445496},{\"x\":-41.60221990104765,\"z\":-1047.1738651278429,\"r\":3.1772628335072413,\"d\":0.4130441683559414},{\"x\":-88.73757671751082,\"z\":-807.0863640552852,\"r\":6.273862902852891,\"d\":0.8156021773708759},{\"x\":27.46977116074413,\"z\":-73.78756138496101,\"r\":3.8049094215671126,\"d\":0.49463822480372466},{\"x\":2.1262394255027175,\"z\":-952.392028644681,\"r\":5.298301569026363,\"d\":0.6887792039734273},{\"x\":81.33524001669139,\"z\":-188.4383770590648,\"r\":2.623382005577434,\"d\":0.3410396607250664},{\"x\":-27.509241321124136,\"z\":-305.42441023513675,\"r\":2.384402349251789,\"d\":0.3099723054027326},{\"x\":100.95411786716431,\"z\":-1474.3909174809232,\"r\":3.376729145699436,\"d\":0.43897478894092673},{\"x\":-96.37239546421915,\"z\":-1070.2745106257498,\"r\":6.099579386395156,\"d\":0.7929453202313703},{\"x\":21.08154286351055,\"z\":-1384.6450485568494,\"r\":2.343833537727107,\"d\":0.30469835990452393},{\"x\":55.817317514680326,\"z\":-1100.5981823150069,\"r\":3.3151597349904476,\"d\":0.4309707655487582},{\"x\":86.88104520086199,\"z\":-57.40634715883061,\"r\":4.52816077082285,\"d\":0.5886609002069705},{\"x\":-5.111430881544948,\"z\":-1633.4229562908877,\"r\":3.3363284182282777,\"d\":0.43372269436967614},{\"x\":63.11524789966643,\"z\":-486.5008828986902,\"r\":3.451498769146494,\"d\":0.44869483998904425},{\"x\":93.36065191030502,\"z\":-533.7561685813125,\"r\":2.418513632006943,\"d\":0.3144067721609026},{\"x\":-66.65644189622253,\"z\":-213.71425185119733,\"r\":5.311123847387142,\"d\":0.6904461001603285},{\"x\":-35.01614330243319,\"z\":-1307.6986819808371,\"r\":4.604984355456619,\"d\":0.5986479662093604},{\"x\":116.47445295378566,\"z\":-1622.6528214558493,\"r\":4.924736545025427,\"d\":0.6402157508533055},{\"x\":21.54556294810027,\"z\":-549.6332545159385,\"r\":5.454785512808954,\"d\":0.709122116665164},{\"x\":-57.85611220262945,\"z\":-1501.6289657738525,\"r\":6.162356086565242,\"d\":0.8011062912534815},{\"x\":-75.37288984749466,\"z\":-1162.7352810744196,\"r\":5.235312537454847,\"d\":0.6805906298691302},{\"x\":-22.2917565619573,\"z\":-1366.0185905802064,\"r\":4.99258709059508,\"d\":0.6490363217773605},{\"x\":13.226061777211726,\"z\":-402.48915871372446,\"r\":4.074866202095986,\"d\":0.5297326062724782},{\"x\":-31.66811361722648,\"z\":-929.6295751736034,\"r\":2.6766974307596683,\"d\":0.34797066599875687},{\"x\":107.71128076780587,\"z\":-602.0995088410564,\"r\":2.4907135887990863,\"d\":0.3237927665438812},{\"x\":-54.27851678337902,\"z\":-1638.576388375368,\"r\":2.3520872500267136,\"d\":0.30577134250347277},{\"x\":-68.42474412731826,\"z\":-346.31041956250556,\"r\":4.0106392003137366,\"d\":0.5213830960407858},{\"x\":74.64230564888567,\"z\":-832.8486314788461,\"r\":4.107051771174162,\"d\":0.5339167302526411},{\"x\":-47.6038358239457,\"z\":-1658.688857278321,\"r\":3.3635197170884625,\"d\":0.43725756322150017},{\"x\":-37.280254318378866,\"z\":-1529.6524580731057,\"r\":3.7000123537605294,\"d\":0.4810016059888688},{\"x\":54.65371661633253,\"z\":-1240.575382852694,\"r\":2.5635528126222558,\"d\":0.3332618656408933},{\"x\":-84.6379372458905,\"z\":-995.3216320753563,\"r\":2.7689367053246547,\"d\":0.3599617716922051},{\"x\":104.2664106162265,\"z\":-898.4839506284334,\"r\":2.844938244907269,\"d\":0.369841971837945},{\"x\":-52.18472477514297,\"z\":-440.6776390830055,\"r\":4.0146331055272215,\"d\":0.5219023037185389},{\"x\":-109.3274444816634,\"z\":-1450.5615673982538,\"r\":3.129233390730056,\"d\":0.4068003407949073},{\"x\":-42.05906069558114,\"z\":-577.4246181757189,\"r\":3.9781348868915845,\"d\":0.517157535295906},{\"x\":106.78429224900901,\"z\":-183.37985846796073,\"r\":3.955818467285424,\"d\":0.5142564007471051},{\"x\":60.67206229176372,\"z\":-615.2571566682309,\"r\":3.041430487530883,\"d\":0.39538596337901477},{\"x\":19.000879423692822,\"z\":-1136.8522395484615,\"r\":2.910976043162422,\"d\":0.37842688561111487},{\"x\":100.38042755518109,\"z\":-473.83330872049555,\"r\":4.990816478678153,\"d\":0.6488061422281599},{\"x\":-37.282669614069164,\"z\":-1403.2651227642782,\"r\":3.751800115138878,\"d\":0.48773401496805413},{\"x\":-80.31956345122308,\"z\":-283.4951029182412,\"r\":2.9805925294676756,\"d\":0.3874770288307978},{\"x\":-41.97230709437281,\"z\":-145.06832109764218,\"r\":3.367095046188233,\"d\":0.43772235600447035},{\"x\":85.49371251091361,\"z\":-210.13742879847996,\"r\":2.3835199690005946,\"d\":0.3098575959700773},{\"x\":-14.324771632440388,\"z\":-357.20269156154245,\"r\":5.562273904650785,\"d\":0.723095607604602},{\"x\":-18.091494825668633,\"z\":-464.7039561579004,\"r\":6.047842884794619,\"d\":0.7862195750233005},{\"x\":-77.03419567737728,\"z\":-52.50201812945306,\"r\":4.1881255176100645,\"d\":0.5444563172893084},{\"x\":-114.75957817770541,\"z\":-625.0939849449787,\"r\":3.945823768322573,\"d\":0.5129570898819346},{\"x\":94.17517950106412,\"z\":-253.30599787877873,\"r\":3.368619765846117,\"d\":0.4379205695599952},{\"x\":-26.108557688072324,\"z\":-744.8042215185706,\"r\":3.1151459020253274,\"d\":0.40496896726329257},{\"x\":82.36135703790933,\"z\":-1182.4364826572128,\"r\":2.5017059477975234,\"d\":0.32522177321367807},{\"x\":2.6895278552547097,\"z\":-643.6192132695578,\"r\":5.201861546761309,\"d\":0.6762420010789703},{\"x\":-30.155593760311604,\"z\":-612.3697022290435,\"r\":4.448387801167337,\"d\":0.5782904141517539},{\"x\":86.95732620172203,\"z\":-112.59342018165626,\"r\":2.49003168605268,\"d\":0.32370411918684844},{\"x\":-66.05897480156273,\"z\":-136.48087441688403,\"r\":2.5443492966131855,\"d\":0.33076540855971415},{\"x\":51.11767767928541,\"z\":-1465.2198625786696,\"r\":2.639686134830117,\"d\":0.34315919752791524},{\"x\":70.25029033888131,\"z\":-372.8158869338222,\"r\":2.561041660736691,\"d\":0.33293541589576986},{\"x\":12.533047857694328,\"z\":-843.1041199946776,\"r\":2.8052255054396045,\"d\":0.3646793157071486},{\"x\":-39.52040991559625,\"z\":-1605.6748399965,\"r\":5.2438815256245865,\"d\":0.6817045983311962},{\"x\":67.4851148687303,\"z\":-438.1441098905634,\"r\":2.7540626234057632,\"d\":0.3580281410427492},{\"x\":77.55192647408694,\"z\":-249.5883955201134,\"r\":2.9583080830983817,\"d\":0.3845800508027896},{\"x\":23.975612349808216,\"z\":-1673.44535132288,\"r\":5.309571730920407,\"d\":0.6902443250196529},{\"x\":73.69021093659103,\"z\":-400.65892256447114,\"r\":4.814740126890106,\"d\":0.6259162164957138},{\"x\":37.024214622564614,\"z\":-711.845963767264,\"r\":4.580682746987531,\"d\":0.595488757108379},{\"x\":-11.523585859686136,\"z\":-231.85519863734953,\"r\":4.8644101234008135,\"d\":0.6323733160421058},{\"x\":-58.699909675866365,\"z\":-195.39563628728501,\"r\":3.557290122201775,\"d\":0.46244771588623074},{\"x\":-86.32248274143785,\"z\":-204.02439133031294,\"r\":5.133332140122758,\"d\":0.6673331782159586},{\"x\":-29.919951268471777,\"z\":-624.806761238724,\"r\":2.5771335194802143,\"d\":0.33502735753242785},{\"x\":-33.64300193078816,\"z\":-823.7485559436027,\"r\":3.4832707203204825,\"d\":0.45282519364166274},{\"x\":13.820977414958179,\"z\":-340.996077763848,\"r\":2.4320979478484883,\"d\":0.3161727332203035},{\"x\":-15.964344691485167,\"z\":-260.8010312344413,\"r\":3.3557573497331177,\"d\":0.43624845546530533},{\"x\":92.30638122092932,\"z\":-1081.847479562275,\"r\":3.5272287443381556,\"d\":0.45853973676396026},{\"x\":55.56577339209616,\"z\":-531.2417831842322,\"r\":4.815496455397454,\"d\":0.626014539201669},{\"x\":-12.81508390698582,\"z\":-128.75331009738147,\"r\":2.872233337121511,\"d\":0.37339033382579645},{\"x\":14.620535733178258,\"z\":-1568.5492238134611,\"r\":2.9861390300095083,\"d\":0.3881980739012361},{\"x\":31.650384799577296,\"z\":-680.1565694599412,\"r\":2.757197313476354,\"d\":0.358435650751926},{\"x\":-90.63577483221889,\"z\":-348.07140333461575,\"r\":2.847779849628332,\"d\":0.3702113804516832},{\"x\":-40.56851417198777,\"z\":-333.64741702447645,\"r\":2.3334741583094,\"d\":0.303351640580222},{\"x\":-9.002295678295194,\"z\":-202.06900976598263,\"r\":5.648510422776513,\"d\":0.7343063549609468},{\"x\":100.41278881393373,\"z\":-1356.7796964442823,\"r\":2.526159060460624,\"d\":0.32840067785988114},{\"x\":95.49504414014518,\"z\":-613.1483434478287,\"r\":2.550411341981403,\"d\":0.33155347445758243},{\"x\":92.44303005281836,\"z\":-343.5334407235496,\"r\":2.8921326130712277,\"d\":0.3759772396992596},{\"x\":-29.502263474278152,\"z\":-560.6357191526331,\"r\":3.3061267473734914,\"d\":0.4297964771585539},{\"x\":-74.52688395790756,\"z\":-949.3573718995322,\"r\":5.166176577534502,\"d\":0.6716029550794853},{\"x\":-16.87894341815263,\"z\":-1226.2368804542348,\"r\":4.974919169318168,\"d\":0.6467394920113619},{\"x\":27.697363051585853,\"z\":-869.6591308573261,\"r\":5.101802935785434,\"d\":0.6632343816521065},{\"x\":-42.65750839281827,\"z\":-954.8636925360188,\"r\":3.7905582211719215,\"d\":0.4927725687523498},{\"x\":-91.49356866814196,\"z\":-55.123130498686805,\"r\":4.036452081052684,\"d\":0.5247387705368489},{\"x\":103.03831985034049,\"z\":-1570.1840363268275,\"r\":3.158154572546482,\"d\":0.4105600944310427},{\"x\":81.22509657684714,\"z\":-727.5675880606286,\"r\":3.1832446967276384,\"d\":0.413821810574593},{\"x\":29.857667619362473,\"z\":-94.33723250520416,\"r\":4.663294802606106,\"d\":0.6062283243387937},{\"x\":46.47031869832426,\"z\":-900.0083927134983,\"r\":6.05213932140477,\"d\":0.7867781117826201},{\"x\":-6.640012927353382,\"z\":-919.0084205509629,\"r\":5.0056931142136225,\"d\":0.6507401048477709},{\"x\":17.62911417055875,\"z\":-566.3211667840369,\"r\":2.6147316070448,\"d\":0.33991510891582405},{\"x\":42.82069728896022,\"z\":-746.940715824021,\"r\":2.976511974610908,\"d\":0.386946556699418},{\"x\":95.15149267017841,\"z\":-278.7932206725236,\"r\":2.6516156931213684,\"d\":0.3447100401057779},{\"x\":76.43870566785336,\"z\":-1588.4568361600395,\"r\":3.7082630546404474,\"d\":0.48207419710325816},{\"x\":39.04932631645352,\"z\":-1639.119436123874,\"r\":2.924028736339246,\"d\":0.38012373572410196},{\"x\":60.58527105115354,\"z\":-95.89126963750459,\"r\":3.21909852296866,\"d\":0.41848280798592585},{\"x\":16.18890801165253,\"z\":-1004.4711567810737,\"r\":3.3695872250281464,\"d\":0.43804633925365905},{\"x\":116.03732866700739,\"z\":-1374.9923688173294,\"r\":3.2130647302345157,\"d\":0.41769841493048704},{\"x\":-74.41261155810207,\"z\":-847.0676944567822,\"r\":4.018046897627537,\"d\":0.5223460966915798},{\"x\":2.26519497577101,\"z\":-1180.0594334374182,\"r\":3.764931452864151,\"d\":0.4894410888723396},{\"x\":15.373808851465583,\"z\":-1172.6378835423384,\"r\":4.337334690164036,\"d\":0.5638535097213248},{\"x\":-114.185193432495,\"z\":-1259.5785466500092,\"r\":3.3593954129715025,\"d\":0.43672140368629536},{\"x\":-115.04953256808221,\"z\":-377.00527137261815,\"r\":2.9719972216482033,\"d\":0.38635963881426644},{\"x\":-4.8647540006786585,\"z\":-1023.2912588177714,\"r\":4.269714385847033,\"d\":0.5550628701601144},{\"x\":12.395690196193755,\"z\":-1583.4748376603238,\"r\":3.00172627375615,\"d\":0.3902244155882995},{\"x\":-64.09141474217176,\"z\":-1365.5260862910654,\"r\":2.4082973769899523,\"d\":0.3130786590086938},{\"x\":73.46846057102084,\"z\":-324.29157587583177,\"r\":2.632977273081974,\"d\":0.3422870455006566},{\"x\":12.501742095686495,\"z\":-1553.6707754037343,\"r\":2.7486777041899115,\"d\":0.3573281015446885},{\"x\":106.94809480477124,\"z\":-1299.1219411347993,\"r\":3.9374916364062638,\"d\":0.5118739127328144},{\"x\":-37.410300539806485,\"z\":-721.7100950109307,\"r\":4.551748633002438,\"d\":0.591727322290317},{\"x\":19.462767909280956,\"z\":-178.79856502171606,\"r\":3.4768984921340538,\"d\":0.45199680397742703},{\"x\":89.7778485165909,\"z\":-1356.8034761515446,\"r\":2.6926338666336482,\"d\":0.3500424026623743},{\"x\":93.37515549827367,\"z\":-1590.7959024538286,\"r\":3.739185366580314,\"d\":0.48609409765544087},{\"x\":83.29227620922029,\"z\":-608.7396630144212,\"r\":2.616904821123416,\"d\":0.3401976267460441},{\"x\":-48.12221061158925,\"z\":-1175.7255202298984,\"r\":2.6746336611919106,\"d\":0.3477023759549484},{\"x\":69.0002234922722,\"z\":-1048.5298718628474,\"r\":5.372784945655115,\"d\":0.698462042935165},{\"x\":-71.45617589075118,\"z\":-681.173296556808,\"r\":3.175667623400464,\"d\":0.41283679104206034},{\"x\":-47.11670152004808,\"z\":-917.796885825228,\"r\":3.04255823758857,\"d\":0.3955325708865141},{\"x\":9.314165773801506,\"z\":-817.2694600606337,\"r\":2.3831031487630603,\"d\":0.30980340933919787},{\"x\":-46.02538442797959,\"z\":-1412.7498137170915,\"r\":2.7038796414712674,\"d\":0.3515043533912648},{\"x\":95.48141559958458,\"z\":-171.9126707909163,\"r\":2.955124510081725,\"d\":0.38416618631062427},{\"x\":-4.356361182406545,\"z\":-59.53137021162547,\"r\":3.16927188983441,\"d\":0.4120053456784733},{\"x\":70.00817524362355,\"z\":-1608.8975474913605,\"r\":2.4865855224460316,\"d\":0.32325611791798414},{\"x\":108.98206208832562,\"z\":-287.3112638958264,\"r\":2.4174450152496054,\"d\":0.3142678519824487},{\"x\":-111.24876225553453,\"z\":-759.8786144156475,\"r\":3.415520266843915,\"d\":0.44401763468970895},{\"x\":61.61637438647449,\"z\":-1695.15407470637,\"r\":3.0581415140851407,\"d\":0.3975583968310683},{\"x\":12.624643039889634,\"z\":-941.3975837850012,\"r\":2.5050238852159934,\"d\":0.32565310507807915},{\"x\":-30.023127792403102,\"z\":-1659.2388121515978,\"r\":4.83609223565854,\"d\":0.6286919906356102},{\"x\":-4.4109044671058655,\"z\":-1143.2196904195007,\"r\":4.65736962713072,\"d\":0.6054580515269936},{\"x\":-20.795259001664817,\"z\":-1025.7708865613677,\"r\":5.417745192346593,\"d\":0.7043068750050571},{\"x\":-73.03848128672689,\"z\":-272.707564632874,\"r\":4.252224195104409,\"d\":0.5527891453635732},{\"x\":-104.43850290682167,\"z\":-1655.2538786060177,\"r\":3.9900930827021863,\"d\":0.5187121007512843},{\"x\":-95.79463916271925,\"z\":-915.4473858082201,\"r\":3.503334989347415,\"d\":0.45543354861516394},{\"x\":-18.860786174423993,\"z\":-940.4412487475201,\"r\":2.3900123117990137,\"d\":0.3107016005338718},{\"x\":-25.216878939419985,\"z\":-1011.6907698928844,\"r\":3.633436323566032,\"d\":0.47234672206358413},{\"x\":-115.77725847810507,\"z\":-1440.8026648440864,\"r\":2.7919681460449426,\"d\":0.36295585898584254},{\"x\":72.15204419568181,\"z\":-1114.7056737344246,\"r\":3.83949938993901,\"d\":0.4991349206920713},{\"x\":-113.30459495447576,\"z\":-988.9053497102577,\"r\":2.4173539576222662,\"d\":0.31425601449089463},{\"x\":-39.017273316159844,\"z\":-382.0380353613291,\"r\":6.026252416345921,\"d\":0.7834128141249698},{\"x\":-47.35051171481609,\"z\":-630.4736243223306,\"r\":3.2116312763709898,\"d\":0.4175120659282287},{\"x\":36.63234388642013,\"z\":-1097.125900160754,\"r\":2.6318598445504904,\"d\":0.34214177979156374},{\"x\":17.108911976218224,\"z\":-481.8984473904129,\"r\":3.846194096564757,\"d\":0.5000052325534184},{\"x\":87.5871535660699,\"z\":-893.2976723485626,\"r\":2.8097357647509402,\"d\":0.36526564941762224},{\"x\":88.82165737170726,\"z\":-1051.9958779239096,\"r\":2.710664294836476,\"d\":0.3523863583287419},{\"x\":62.51694795768708,\"z\":-1014.9705456802621,\"r\":2.857453402351421,\"d\":0.3714689423056848},{\"x\":95.37042139936239,\"z\":-709.3417700310238,\"r\":5.9745349717119485,\"d\":0.7766895463225534},{\"x\":-72.38058701716363,\"z\":-902.4985626910347,\"r\":2.7816870691639544,\"d\":0.36161931899131405},{\"x\":86.630147267133,\"z\":-1487.1052547718864,\"r\":4.243810400180519,\"d\":0.5516953520234674},{\"x\":-9.586944728158414,\"z\":-1197.6702427468263,\"r\":2.7757340138668765,\"d\":0.36084542180269397},{\"x\":-62.29204538837075,\"z\":-1658.3056783757638,\"r\":3.7845065615342506,\"d\":0.4919858529994526},{\"x\":59.30173486378044,\"z\":-550.5135168600827,\"r\":4.486325500835061,\"d\":0.583222315108558},{\"x\":115.86322582792491,\"z\":-1518.8750713830814,\"r\":3.7897345699801495,\"d\":0.49266549409741944},{\"x\":-114.5214839046821,\"z\":-1686.4636788959615,\"r\":2.9961302708133406,\"d\":0.3894969352057343},{\"x\":-112.3520908774808,\"z\":-1275.230793361552,\"r\":4.877897539419359,\"d\":0.6341266801245167},{\"x\":4.658198689110577,\"z\":-1278.889172237832,\"r\":3.444215390781466,\"d\":0.4477480008015906},{\"x\":37.16405093483627,\"z\":-1699.8124767059926,\"r\":2.670560414645387,\"d\":0.3471728539039003},{\"x\":90.54159824643284,\"z\":-574.7731737210415,\"r\":3.752650272603545,\"d\":0.4878445354384609},{\"x\":-22.080497808754444,\"z\":-1449.2054012359586,\"r\":4.526379114959406,\"d\":0.5884292849447228},{\"x\":-68.06628184951842,\"z\":-1279.366745451698,\"r\":2.413272762571199,\"d\":0.3137254591342559},{\"x\":71.66698637790978,\"z\":-585.0959480658639,\"r\":3.2686160037280008,\"d\":0.42492008048464014},{\"x\":32.85116661339998,\"z\":-1399.414712464204,\"r\":4.777844740943763,\"d\":0.6211198163226892},{\"x\":-111.78625197988003,\"z\":-925.708923379425,\"r\":5.336232104995118,\"d\":0.6937101736493654},{\"x\":98.11023022048175,\"z\":-956.6152266936842,\"r\":4.877251726510106,\"d\":0.6340427244463137},{\"x\":-99.30247838515788,\"z\":-762.2990771057084,\"r\":2.8172329476281166,\"d\":0.3662402831916552},{\"x\":-99.13886781781912,\"z\":-608.5633330920245,\"r\":3.163089481471953,\"d\":0.4112016325913539},{\"x\":113.96799952257425,\"z\":-917.8420162689872,\"r\":2.854250528448594,\"d\":0.37105256869831726},{\"x\":-69.85660159215331,\"z\":-368.38772214832716,\"r\":2.507269329019532,\"d\":0.3259450127725392},{\"x\":88.23640516959131,\"z\":-1676.0026936104987,\"r\":2.836196886979933,\"d\":0.36870559530739133},{\"x\":-23.717542269267142,\"z\":-759.0832567028701,\"r\":2.357262794045106,\"d\":0.3064441632258638},{\"x\":5.950274295173585,\"z\":-1645.7164289057255,\"r\":2.9436041910543156,\"d\":0.38266854483706103},{\"x\":-66.77224509324878,\"z\":-1044.3932328163646,\"r\":2.985661741942504,\"d\":0.38813602645252554},{\"x\":103.38185120932758,\"z\":-1396.0277439432684,\"r\":2.458624011516636,\"d\":0.3196211214971627},{\"x\":-15.05494833458215,\"z\":-397.07620821427554,\"r\":2.9040565334946518,\"d\":0.37752734935430476},{\"x\":-91.98297386430204,\"z\":-735.9064525377471,\"r\":6.0645663831263565,\"d\":0.7883936298064264},{\"x\":-11.523850489407778,\"z\":-710.6230253993999,\"r\":5.505307169909546,\"d\":0.715689932088241},{\"x\":97.55927190929651,\"z\":-1140.681801600149,\"r\":3.19812616663434,\"d\":0.4157564016624642},{\"x\":-20.074151911772788,\"z\":-1098.3641368709505,\"r\":2.4304039640781254,\"d\":0.31595251533015634},{\"x\":25.08797525241971,\"z\":-152.25799025851302,\"r\":4.055515047508804,\"d\":0.5272169561761445},{\"x\":4.921500811353326,\"z\":-1597.362132446142,\"r\":2.7851367987056257,\"d\":0.3620677838317313},{\"x\":64.93303347099572,\"z\":-388.188590828795,\"r\":4.782458591212494,\"d\":0.6217196168576242},{\"x\":-31.99747975822538,\"z\":-775.0515726092272,\"r\":2.8020990755767134,\"d\":0.36427287982497275},{\"x\":-102.33927653823048,\"z\":-1636.5872583072633,\"r\":4.030633671506455,\"d\":0.5239823772958392},{\"x\":-63.80940896924585,\"z\":-1390.730147853028,\"r\":3.460703341383487,\"d\":0.4498914343798533},{\"x\":-37.78942047525197,\"z\":-864.3422457342967,\"r\":2.4685858069224005,\"d\":0.3209161548999121},{\"x\":-56.896584008820355,\"z\":-144.59709409158677,\"r\":4.147108548825068,\"d\":0.5391241113472589},{\"x\":-57.049823629669845,\"z\":-825.4448831849732,\"r\":5.90656668938163,\"d\":0.7678536696196119},{\"x\":-70.74981405027211,\"z\":-756.2535783799831,\"r\":3.0360294412618365,\"d\":0.39468382736403873},{\"x\":18.312680050730705,\"z\":-1424.5442396809813,\"r\":3.5279273943818548,\"d\":0.45863056126964113},{\"x\":-51.306774902157485,\"z\":-1314.3289408111013,\"r\":2.442308566812426,\"d\":0.31750011368561537},{\"x\":-113.05790889728814,\"z\":-610.7993525965139,\"r\":3.8031070839438894,\"d\":0.49440392091270563},{\"x\":83.3598995981738,\"z\":-438.9306365000084,\"r\":3.5374543837954073,\"d\":0.459869069893403},{\"x\":98.08813891373575,\"z\":-1632.1088046452496,\"r\":2.716530491636715,\"d\":0.35314896391277295},{\"x\":105.21989930700511,\"z\":-986.0281052952632,\"r\":2.6788006136777205,\"d\":0.3482440797781037},{\"x\":-0.6487443232908845,\"z\":-377.812827359885,\"r\":2.9000678105257114,\"d\":0.3770088153683425},{\"x\":-65.11200981587172,\"z\":-180.4245789849665,\"r\":3.162440469302237,\"d\":0.41111726100929086},{\"x\":40.218544552102685,\"z\":-134.9946172547061,\"r\":2.2630453310283563,\"d\":0.2941958930336863},{\"x\":26.333695105277002,\"z\":-696.6626811958849,\"r\":6.027352621700356,\"d\":0.7835558408210462},{\"x\":116.50207120832056,\"z\":-882.4890078604221,\"r\":4.668285409024694,\"d\":0.6068771031732103},{\"x\":-34.460804424248636,\"z\":-752.4218319240026,\"r\":2.7495324816459017,\"d\":0.3574392226139672},{\"x\":-71.22139064315706,\"z\":-527.9639405570924,\"r\":5.144300417789594,\"d\":0.6687590543126473},{\"x\":-49.57618290092796,\"z\":-1278.6437076306902,\"r\":3.38677161431442,\"d\":0.44028030986087463},{\"x\":-72.4274029051885,\"z\":-200.44596816180274,\"r\":3.171874267103888,\"d\":0.4123436547235055},{\"x\":-29.470471532084048,\"z\":-1388.2630564365536,\"r\":5.7778401194978155,\"d\":0.7511192155347161},{\"x\":-6.116002284921706,\"z\":-506.0436663404107,\"r\":2.602786224665086,\"d\":0.3383622092064612},{\"x\":3.680730347521603,\"z\":-724.5618377369829,\"r\":4.706364006114292,\"d\":0.611827320794858},{\"x\":-99.86325019504875,\"z\":-174.46755990153179,\"r\":3.895409758223247,\"d\":0.5064032685690222},{\"x\":113.64135611150414,\"z\":-1493.2069987780415,\"r\":4.67048854961932,\"d\":0.6071635114505116},{\"x\":75.36510596424341,\"z\":-957.3350350686815,\"r\":5.694565116917902,\"d\":0.7402934651993273},{\"x\":-69.77476507052779,\"z\":-1081.379794179229,\"r\":2.7804199470207096,\"d\":0.36145459311269224},{\"x\":57.91922029200941,\"z\":-640.631041682791,\"r\":3.6254667370673506,\"d\":0.4713106758187556},{\"x\":-17.707105703651905,\"z\":-909.8413279594388,\"r\":3.7773384574949356,\"d\":0.49105399947434164},{\"x\":18.08780407626182,\"z\":-1186.3330993265845,\"r\":3.3148749498310095,\"d\":0.43093374347803126},{\"x\":84.8867960581556,\"z\":-1552.8638295806013,\"r\":4.069005621525603,\"d\":0.5289707307983285},{\"x\":9.976014653220773,\"z\":-1060.4116848495323,\"r\":4.758966536097477,\"d\":0.618665649692672},{\"x\":-53.91118133254349,\"z\":-1077.1487090701703,\"r\":4.660465462339645,\"d\":0.6058605101041539},{\"x\":-49.223999314941466,\"z\":-1193.3247205615044,\"r\":4.1228012311016435,\"d\":0.5359641600432137},{\"x\":95.65612654853612,\"z\":-1064.248087250162,\"r\":5.643695011911348,\"d\":0.7336803515484752},{\"x\":-79.72331384010613,\"z\":-1686.869852055097,\"r\":5.352420433669607,\"d\":0.695814656377049},{\"x\":-32.65734550822526,\"z\":-485.85875901859254,\"r\":2.9701151646044295,\"d\":0.38611497139857587},{\"x\":22.012615559622645,\"z\":-1107.8632397169713,\"r\":4.178351797184096,\"d\":0.5431857336339325},{\"x\":35.46080173365772,\"z\":-1200.3947591560427,\"r\":2.649452279135585,\"d\":0.34442879628762607},{\"x\":74.41300932690501,\"z\":-218.22856246377341,\"r\":5.320949110183163,\"d\":0.6917233843238112},{\"x\":61.50264976359904,\"z\":-1308.1276256975252,\"r\":5.4156356641708,\"d\":0.704032636342204},{\"x\":77.07344648521394,\"z\":-1132.1139394352213,\"r\":2.845061136169027,\"d\":0.3698579477019735},{\"x\":31.1795392902568,\"z\":-1012.5073105678894,\"r\":4.247586054487794,\"d\":0.5521861870834133},{\"x\":14.748943349346519,\"z\":-378.9262550382409,\"r\":2.6375861529260876,\"d\":0.3428861998803914},{\"x\":37.882007194682956,\"z\":-972.8386012243573,\"r\":3.0849529414793966,\"d\":0.4010438823923216},{\"x\":51.24853042792529,\"z\":-1156.4150991430506,\"r\":3.31447152403682,\"d\":0.4308812981247866},{\"x\":-91.79281477071345,\"z\":-1473.6456099210773,\"r\":3.176501002585775,\"d\":0.41294513033615077},{\"x\":85.13187933620065,\"z\":-83.06529484689236,\"r\":2.5374062321148814,\"d\":0.3298628101749346},{\"x\":-37.202144152484834,\"z\":-1230.758927881252,\"r\":3.4580535449596046,\"d\":0.4495469608447486},{\"x\":76.13229417707771,\"z\":-1078.2523457426578,\"r\":2.623922982353401,\"d\":0.34110998770594214},{\"x\":6.746649034321308,\"z\":-1245.6346802168991,\"r\":2.7949035675943623,\"d\":0.3633374637872671},{\"x\":-118,\"z\":-91.0054292140518,\"r\":4.292772253862583,\"d\":0.5580603930021357},{\"x\":-118,\"z\":-282.77882320176843,\"r\":4.293963785624784,\"d\":0.5582152921312219},{\"x\":-120,\"z\":-414.3296794128445,\"r\":4.294169488015424,\"d\":0.5582420334420051},{\"x\":-118,\"z\":-643.3148975722717,\"r\":4.05,\"d\":0.5265},{\"x\":-122,\"z\":-934.1245277280564,\"r\":4.297929945214495,\"d\":0.5587308928778844},{\"x\":-118,\"z\":-1502.6116705263726,\"r\":4.36598333186384,\"d\":0.5675778331422993},{\"x\":-120,\"z\":-115.87771053732081,\"r\":4.292094258806154,\"d\":0.5579722536448001},{\"x\":-120,\"z\":-433.1977287671019,\"r\":3.6441962726478194,\"d\":0.47374551544421656},{\"x\":-116,\"z\":-1523.4839518496415,\"r\":4.371770476259596,\"d\":0.5683301619137475},{\"x\":-114,\"z\":-234.23806272186954,\"r\":4.05,\"d\":0.5265},{\"x\":-114,\"z\":-1008.3139268794088,\"r\":4.363562992667698,\"d\":0.5672631890468007},{\"x\":-112,\"z\":-271.11034404513856,\"r\":4.0991292766112615,\"d\":0.532886805959464},{\"x\":-112,\"z\":-1178.7968797067886,\"r\":4.363978384150961,\"d\":0.567317189939625},{\"x\":-112,\"z\":-1512.6331568165565,\"r\":3.5928199985484786,\"d\":0.4670665998113022},{\"x\":-116,\"z\":-1635.5549624039963,\"r\":3.5022998781175327,\"d\":0.45529898415527925},{\"x\":-112,\"z\":-78.84183954913439,\"r\":3.855455032443541,\"d\":0.5012091542176603},{\"x\":-110,\"z\":-1019.3395037544547,\"r\":3.765177153978343,\"d\":0.4894730300171846},{\"x\":-114,\"z\":-1201.6691610300575,\"r\":3.6491242159475017,\"d\":0.47438614807317525},{\"x\":-106,\"z\":-1666.4022132491025,\"r\":3.6670663496861304,\"d\":0.47671862545919697},{\"x\":-106,\"z\":-96.3700656525393,\"r\":3.7549799092582705,\"d\":0.48814738820357517},{\"x\":-108,\"z\":-252.22781679507642,\"r\":3.513699542030684,\"d\":0.4567809404639889},{\"x\":-106,\"z\":-584.9038589256927,\"r\":3.6281598230415795,\"d\":0.4716607769954054},{\"x\":-110,\"z\":-851.0714680138625,\"r\":3.7247275554529,\"d\":0.484214582208877},{\"x\":-106,\"z\":-1188.865073869444,\"r\":3.7564539328298063,\"d\":0.4883390112678748},{\"x\":-104,\"z\":-1472.5511920998945,\"r\":4.278205660366218,\"d\":0.5561667358476085},{\"x\":-106,\"z\":-305.10009811834544,\"r\":4.199785756935849,\"d\":0.5459721484016604},{\"x\":-102,\"z\":-860.8810423554361,\"r\":4.317094500018252,\"d\":0.5612222850023727},{\"x\":-104,\"z\":-969.0442475345205,\"r\":4.05,\"d\":0.5265},{\"x\":-110,\"z\":-1065.3643612134508,\"r\":4.312691088265346,\"d\":0.560649841474495},{\"x\":-104,\"z\":-1503.4234734231634,\"r\":3.5137459059179306,\"d\":0.456786967769331},{\"x\":-104,\"z\":-714.9864428910562,\"r\":4.348960881646107,\"d\":0.565364914613994},{\"x\":-108,\"z\":-895.7533236787051,\"r\":3.774147404912712,\"d\":0.4906391626386526},{\"x\":-108,\"z\":-1232.265693913013,\"r\":4.0295637798152395,\"d\":0.5238432913759812},{\"x\":-100,\"z\":-411.93626407363456,\"r\":3.464226755634209,\"d\":0.4503494782324472},{\"x\":-102,\"z\":-563.4538151166229,\"r\":3.92842221113172,\"d\":0.5106948874471237},{\"x\":-104,\"z\":-907.308363394584,\"r\":4.338610306687421,\"d\":0.5640193398693648},{\"x\":-104,\"z\":-1326.2907629037873,\"r\":4.295848359966681,\"d\":0.5584602867956685},{\"x\":-102,\"z\":-316.0167347666497,\"r\":3.826604728124383,\"d\":0.4974586146561698},{\"x\":-100,\"z\":-435.43626407363456,\"r\":3.7188990057800146,\"d\":0.4834568707514019},{\"x\":-98,\"z\":-685.9004708456482,\"r\":4.05,\"d\":0.5265},{\"x\":-104,\"z\":-806.1729030689937,\"r\":3.5387167285010945,\"d\":0.4600331747051423},{\"x\":-98,\"z\":-926.5594801145178,\"r\":4.225489146222184,\"d\":0.5493135890088839},{\"x\":-96,\"z\":-1289.3737957044536,\"r\":3.9797374438619655,\"d\":0.5173658677020555},{\"x\":-102,\"z\":-330.2689874783357,\"r\":3.66965997703436,\"d\":0.4770557970144668},{\"x\":-98,\"z\":-468.3085453969036,\"r\":3.7237690349771575,\"d\":0.4840899745470305},{\"x\":-96,\"z\":-819.8160840931843,\"r\":4.313391441843225,\"d\":0.5607408874396194},{\"x\":-96,\"z\":-950.0594801145178,\"r\":4.05,\"d\":0.5265},{\"x\":-94,\"z\":-1310.2460770277225,\"r\":3.5628645004953845,\"d\":0.4631723850644},{\"x\":-94,\"z\":-338.67796782586316,\"r\":3.5299273838309593,\"d\":0.45889055989802474},{\"x\":-96,\"z\":-590.9695562722915,\"r\":3.698807004953277,\"d\":0.480844910643926},{\"x\":-100,\"z\":-773.420805491644,\"r\":3.4879590431249468,\"d\":0.4534346756062431},{\"x\":-94,\"z\":-1001.5594801145178,\"r\":4.085208487627723,\"d\":0.531077103391604},{\"x\":-96,\"z\":-1354.3094128153975,\"r\":4.29958505462517,\"d\":0.5589460571012721},{\"x\":-94,\"z\":-1484.1108159814285,\"r\":3.9189281389677357,\"d\":0.5094606580658056},{\"x\":-92,\"z\":-141.65303752848143,\"r\":4.05,\"d\":0.5265},{\"x\":-94,\"z\":-360.17796782586316,\"r\":3.540173662264919,\"d\":0.4602225760944395},{\"x\":-92,\"z\":-714.2798958532379,\"r\":3.7818345579879815,\"d\":0.4916384925384376},{\"x\":-92,\"z\":-1505.6108159814285,\"r\":4.372659583747225,\"d\":0.5684457458871393},{\"x\":-88,\"z\":-177.15303752848143,\"r\":3.936765669623225,\"d\":0.5117795370510193},{\"x\":-88,\"z\":-541.5721161438883,\"r\":3.590299521583446,\"d\":0.466738937805848},{\"x\":-88,\"z\":-664.2989127551429,\"r\":3.56324410092796,\"d\":0.4632217331206348},{\"x\":-92,\"z\":-1192.6831180411145,\"r\":4.237730732043243,\"d\":0.5509049951656216},{\"x\":-94,\"z\":-1581.8191189247934,\"r\":4.150602268905024,\"d\":0.5395782949576531},{\"x\":-94,\"z\":-224.32049610235393,\"r\":4.05,\"d\":0.5265},{\"x\":-88,\"z\":-562.4443974671573,\"r\":4.2647516454808745,\"d\":0.5544177139125137},{\"x\":-86,\"z\":-1613.9906576704855,\"r\":3.9085034120912687,\"d\":0.5081054435718649},{\"x\":-90,\"z\":-1019.4691309055268,\"r\":3.4710456692578133,\"d\":0.4512359370035158},{\"x\":-86,\"z\":-1459.821167174678,\"r\":3.8685561335041316,\"d\":0.5029122973555371},{\"x\":-88,\"z\":-1646.8629389937544,\"r\":4.250906570491322,\"d\":0.5526178541638719},{\"x\":-86,\"z\":-388.3595012028124,\"r\":3.998400700439855,\"d\":0.5197920910571812},{\"x\":-86,\"z\":-451.7658749330865,\"r\":4.255708692061864,\"d\":0.5532421299680423},{\"x\":-82,\"z\":-720.0326714413497,\"r\":4.154821238523217,\"d\":0.5401267610080183},{\"x\":-82,\"z\":-1048.7289421631303,\"r\":3.4685110706096576,\"d\":0.4509064391792555},{\"x\":-88,\"z\":-484.6381562563555,\"r\":4.1633409211586105,\"d\":0.5412343197506194},{\"x\":-84,\"z\":-611.4883734572346,\"r\":4.370491244448163,\"d\":0.5681638617782613},{\"x\":-84,\"z\":-1081.6012234863992,\"r\":3.7007877980153565,\"d\":0.48110241374199636},{\"x\":-82,\"z\":-465.0630990084858,\"r\":3.664976663168653,\"d\":0.4764469662119249},{\"x\":-80,\"z\":-817.9175177129753,\"r\":4.042283706423666,\"d\":0.5254968818350766},{\"x\":-82,\"z\":-1116.2426327476617,\"r\":4.340500843440523,\"d\":0.5642651096472681},{\"x\":-82,\"z\":-1478.2300578953377,\"r\":3.8883332842516025,\"d\":0.5054833269527084},{\"x\":-84,\"z\":-750.9049527646188,\"r\":4.0712538858080105,\"d\":0.5292630051550414},{\"x\":-78,\"z\":-1137.1149140709306,\"r\":3.86209453574712,\"d\":0.5020722896471256},{\"x\":-80,\"z\":-297.9975513937645,\"r\":3.7887490644186346,\"d\":0.4925373783744225},{\"x\":-80,\"z\":-763.4454807256335,\"r\":4.335064200595076,\"d\":0.5635583460773599},{\"x\":-74,\"z\":-73.71766220465553,\"r\":3.94379722385125,\"d\":0.5126936391006626},{\"x\":-74,\"z\":-308.4830124577388,\"r\":4.345961727776872,\"d\":0.5649750246109934},{\"x\":-76,\"z\":-775.0755458568316,\"r\":4.081301293563731,\"d\":0.5305691681632851},{\"x\":-80,\"z\":-1189.0519292603076,\"r\":3.893930466377998,\"d\":0.5062109606291397},{\"x\":-80,\"z\":-1407.9540824241337,\"r\":3.606300097580292,\"d\":0.46881901268543796},{\"x\":-74,\"z\":-1287.2485785913716,\"r\":3.5505862808801205,\"d\":0.46157621651441566},{\"x\":-76,\"z\":-1528.0157006690774,\"r\":4.3564605858438235,\"d\":0.566339876159697},{\"x\":-70,\"z\":-1064.1259513455036,\"r\":3.8431194570749834,\"d\":0.49960552941974784},{\"x\":-68,\"z\":-1510.7858554261352,\"r\":3.9031877280703164,\"d\":0.5074144046491411},{\"x\":-68,\"z\":-61.38886138389631,\"r\":4.32285214507801,\"d\":0.5619707788601414},{\"x\":-70,\"z\":-858.0065566006731,\"r\":4.1772846265707315,\"d\":0.5430470014541952},{\"x\":-68,\"z\":-984.4084138211132,\"r\":3.962944860540975,\"d\":0.5151828318703268},{\"x\":-66,\"z\":-1135.456973906189,\"r\":4.344300475504018,\"d\":0.5647590618155224},{\"x\":-70,\"z\":-1302.5764161036032,\"r\":3.7479880677804194,\"d\":0.48723844881145456},{\"x\":-66,\"z\":-1678.7377316398874,\"r\":4.3309351139662775,\"d\":0.563021564815616},{\"x\":-72,\"z\":-94.88886138389631,\"r\":4.05,\"d\":0.5265},{\"x\":-70,\"z\":-395.73950115816785,\"r\":4.363235284660894,\"d\":0.5672205870059163},{\"x\":-72,\"z\":-660.989422670252,\"r\":3.67937217453879,\"d\":0.47831838269004273},{\"x\":-66,\"z\":-742.0117190877555,\"r\":3.6960777997008676,\"d\":0.4804901139611128},{\"x\":-64,\"z\":-888.8788379239421,\"r\":4.333750704932676,\"d\":0.5633875916412479},{\"x\":-64,\"z\":-1342.9216268913106,\"r\":3.569420555481098,\"d\":0.4640246722125428},{\"x\":-62,\"z\":-374.7720499328977,\"r\":4.016259198063562,\"d\":0.522113695748263},{\"x\":-66,\"z\":-539.7742638933025,\"r\":4.1687417316915685,\"d\":0.5419364251199039},{\"x\":-62,\"z\":-687.0327711902537,\"r\":4.343861578073652,\"d\":0.5647020051495747},{\"x\":-62,\"z\":-866.8070497264399,\"r\":4.11593525942604,\"d\":0.5350715837253852},{\"x\":-66,\"z\":-911.7511192472111,\"r\":4.321189158622432,\"d\":0.5617545906209161},{\"x\":-68,\"z\":-121.4407341116541,\"r\":4.1462506710756895,\"d\":0.5390125872398397},{\"x\":-64,\"z\":-560.6465452165716,\"r\":4.323728942574013,\"d\":0.5620847625346217},{\"x\":-60,\"z\":-800.5146708784303,\"r\":3.5188644646943827,\"d\":0.45745238041026975},{\"x\":-64,\"z\":-932.6234005704802,\"r\":4.316087825652818,\"d\":0.5610914173348663},{\"x\":-62,\"z\":-1026.2010542237108,\"r\":4.29461326205768,\"d\":0.5582997240674984},{\"x\":-62,\"z\":-485.3559047792073,\"r\":4.355198511431049,\"d\":0.5661758064860364},{\"x\":-58,\"z\":-316.313248569644,\"r\":3.7918359019922305,\"d\":0.49293866725899},{\"x\":-60,\"z\":-508.22818610247634,\"r\":3.489546129702116,\"d\":0.45364099686127507},{\"x\":-58,\"z\":-921.4547901862726,\"r\":4.348374606839572,\"d\":0.5652886988891443},{\"x\":-60,\"z\":-1354.6286568668463,\"r\":4.336579400179697,\"d\":0.5637553220233606},{\"x\":-58,\"z\":-549.6517202999216,\"r\":4.12391206210896,\"d\":0.5361085680741648},{\"x\":-58,\"z\":-1243.5515347761198,\"r\":3.980916192009135,\"d\":0.5175191049611876},{\"x\":-62,\"z\":-1645.1996984281857,\"r\":4.2208935874818145,\"d\":0.5487161663726359},{\"x\":-58,\"z\":-415.28791356483043,\"r\":3.711596050607558,\"d\":0.4825074865789825},{\"x\":-56,\"z\":-578.5240016231907,\"r\":4.371869885567291,\"d\":0.5683430851237479},{\"x\":-56,\"z\":-965.1789461312865,\"r\":4.354534966575567,\"d\":0.5660895456548237},{\"x\":-54,\"z\":-1264.4238160993887,\"r\":4.325461650118468,\"d\":0.5623100145154009},{\"x\":-56,\"z\":-1668.407810259638,\"r\":4.32776781574055,\"d\":0.5626098160462716},{\"x\":-54,\"z\":-214.23807667139926,\"r\":3.7561534415458104,\"d\":0.4882999474009554},{\"x\":-50,\"z\":-467.38023247769104,\"r\":4.197480778714089,\"d\":0.5456725012328316},{\"x\":-54,\"z\":-599.3962829464597,\"r\":4.365316377250585,\"d\":0.5674911290425761},{\"x\":-52,\"z\":-986.0512274545555,\"r\":4.044985141169866,\"d\":0.5258480683520825},{\"x\":-54,\"z\":-1565.0023483259513,\"r\":4.365966577635319,\"d\":0.5675756550925916},{\"x\":-48,\"z\":-135.85300765213333,\"r\":3.9808122194775613,\"d\":0.517505588532083},{\"x\":-48,\"z\":-527.5357362694348,\"r\":4.217928353319898,\"d\":0.5483306859315868},{\"x\":-50,\"z\":-1430.9218952791714,\"r\":3.7377041430364684,\"d\":0.4859015385947409},{\"x\":-54,\"z\":-156.72528897540235,\"r\":4.317991136146171,\"d\":0.5613388476990022},{\"x\":-50,\"z\":-588.4080175927038,\"r\":3.590732403086887,\"d\":0.46679521240129535},{\"x\":-50,\"z\":-718.1903201358905,\"r\":3.7766415379745113,\"d\":0.4909633999366865},{\"x\":-48,\"z\":-928.1466692555756,\"r\":3.7448491992930824,\"d\":0.48683039590810073},{\"x\":-50,\"z\":-1452.4218952791714,\"r\":4.293888532812071,\"d\":0.5582055092655692},{\"x\":-46,\"z\":-233.44211308322306,\"r\":4.200247321535107,\"d\":0.5460321517995639},{\"x\":-46,\"z\":-971.6466692555756,\"r\":3.812328794430941,\"d\":0.49560274327602233},{\"x\":-48,\"z\":-1232.48948780596,\"r\":3.877600461853271,\"d\":0.5040880600409252},{\"x\":-48,\"z\":-1511.2941766024403,\"r\":4.041963821053212,\"d\":0.5254552967369176},{\"x\":-48,\"z\":-453.5924996481144,\"r\":3.5919587718760106,\"d\":0.4669546403438814},{\"x\":-44,\"z\":-1440.7517237744248,\"r\":4.17861159795015,\"d\":0.5432195077335195},{\"x\":-42,\"z\":-1546.1664579257092,\"r\":3.783637903760805,\"d\":0.49187292748890465},{\"x\":-40,\"z\":-473.9476770820869,\"r\":4.166269830179775,\"d\":0.5416150779233708},{\"x\":-48,\"z\":-641.5174875576513,\"r\":3.769949572241099,\"d\":0.4900934443913429},{\"x\":-44,\"z\":-873.2499788541336,\"r\":4.314739711606288,\"d\":0.5609161625088175},{\"x\":-44,\"z\":-1138.42558806621,\"r\":3.638732436022901,\"d\":0.47303521668297716},{\"x\":-44,\"z\":-1571.0387392489781,\"r\":3.7147018696582985,\"d\":0.4829112430555788},{\"x\":-42,\"z\":-659.0544839890969,\"r\":4.338681706562151,\"d\":0.5640286218530797},{\"x\":-40,\"z\":-906.1222601774026,\"r\":3.896853454475028,\"d\":0.5065909490817536},{\"x\":-44,\"z\":-829.3613425416495,\"r\":4.118283792659893,\"d\":0.5353768930457862},{\"x\":-40,\"z\":-1159.4055432115629,\"r\":4.11546788962724,\"d\":0.5350108256515412},{\"x\":-42,\"z\":-247.89381303672724,\"r\":3.520825304213743,\"d\":0.4577072895477866},{\"x\":-38,\"z\":-589.8019921070841,\"r\":4.367229460207254,\"d\":0.567739829826943},{\"x\":-36,\"z\":-1071.2769630977405,\"r\":3.7362326287892595,\"d\":0.48571024174260374},{\"x\":-32,\"z\":-25,\"r\":4.3200507375031645,\"d\":0.5616065958754114},{\"x\":-34,\"z\":-280.0768568022926,\"r\":3.8282122491617208,\"d\":0.4976675923910237},{\"x\":-40,\"z\":-493.249530680669,\"r\":3.8480459373622895,\"d\":0.5002459718570976},{\"x\":-34,\"z\":-1092.7769630977405,\"r\":3.9087167753053715,\"d\":0.5081331807896983},{\"x\":-32,\"z\":-1349.5001265770711,\"r\":4.037488430690228,\"d\":0.5248734959897297},{\"x\":-34,\"z\":-45.872281323269014,\"r\":3.6554440012178984,\"d\":0.4752077201583268},{\"x\":-38,\"z\":-301.5768568022926,\"r\":3.8699334757190917,\"d\":0.503091351843482},{\"x\":-30,\"z\":-505.48709621000137,\"r\":3.9015378227855986,\"d\":0.5071999169621279},{\"x\":-32,\"z\":-1114.2769630977405,\"r\":3.874475767694331,\"d\":0.5036818498002631},{\"x\":-32,\"z\":-1466.017315679143,\"r\":4.367722297789808,\"d\":0.567803898712675},{\"x\":-34,\"z\":-1588.1564885824741,\"r\":4.331009743909936,\"d\":0.5630312667082917},{\"x\":-32,\"z\":-66.74456264653803,\"r\":4.36690481051547,\"d\":0.5676976253670111},{\"x\":-30,\"z\":-314.9491381255616,\"r\":3.8606126422569873,\"d\":0.5018796434934084},{\"x\":-36,\"z\":-687.3805688584624,\"r\":3.7659914763605893,\"d\":0.48957889192687665},{\"x\":-28,\"z\":-1680.6962247361153,\"r\":3.5923338416838386,\"d\":0.467003399418899},{\"x\":-30,\"z\":-87.61684396980704,\"r\":3.9014200049478673,\"d\":0.5071846006432228},{\"x\":-26,\"z\":-668.2952764629214,\"r\":3.9054702471165412,\"d\":0.5077111321251504},{\"x\":-30,\"z\":-793.5918686291955,\"r\":4.068744388417887,\"d\":0.5289367704943253},{\"x\":-28,\"z\":-1145.1492444210094,\"r\":3.49664654339206,\"d\":0.45456405064096783},{\"x\":-26,\"z\":-1597.604217137729,\"r\":4.331009743909936,\"d\":0.5630312667082917},{\"x\":-28,\"z\":-108.48912529307606,\"r\":3.5282714274027867,\"d\":0.45867528556236226},{\"x\":-28,\"z\":-1410.9758754726627,\"r\":4.330597873893103,\"d\":0.5629777236061034},{\"x\":-26,\"z\":-142.61893110652247,\"r\":3.4754433066726533,\"d\":0.45180762986744494},{\"x\":-26,\"z\":-414.9378021124684,\"r\":3.778659059586617,\"d\":0.49122567774626025},{\"x\":-28,\"z\":-943.9955505965507,\"r\":3.8160210852286514,\"d\":0.4960827410797247},{\"x\":-22,\"z\":-1066.477595242726,\"r\":3.574949505901438,\"d\":0.4647434357671869},{\"x\":-30,\"z\":-1291.3386786854112,\"r\":3.5486195150938076,\"d\":0.461320536962195},{\"x\":-22,\"z\":-203.4912124297915,\"r\":3.8267707616343523,\"d\":0.4974801990124658},{\"x\":-28,\"z\":-473.8100834357374,\"r\":3.8094981895008018,\"d\":0.49523476463510424},{\"x\":-20,\"z\":-952.4823789341859,\"r\":4.247008333944038,\"d\":0.552111083412725},{\"x\":-20,\"z\":-1312.8060936926229,\"r\":3.5328278678441882,\"d\":0.4592676228197445},{\"x\":-26,\"z\":-224.9912124297915,\"r\":4.161815790753346,\"d\":0.541036052797935},{\"x\":-26,\"z\":-362.7329958860236,\"r\":3.756519512539683,\"d\":0.48834753663015884},{\"x\":-20,\"z\":-617.9994590237321,\"r\":3.5632548988050963,\"d\":0.46322313684466254},{\"x\":-22,\"z\":-719.6847237864528,\"r\":4.316847902069757,\"d\":0.5611902272690684},{\"x\":-18,\"z\":-1418.2877560467898,\"r\":4.330597873893103,\"d\":0.5629777236061034},{\"x\":-26,\"z\":-1647.4943794891694,\"r\":3.978304882056071,\"d\":0.5171796346672892},{\"x\":-16,\"z\":-109.67339776910364,\"r\":4.347085202334782,\"d\":0.5651210763035216},{\"x\":-22,\"z\":-238.3634937530605,\"r\":3.869006214036095,\"d\":0.5029708078246924},{\"x\":-20,\"z\":-528.4741813985206,\"r\":4.202843766131295,\"d\":0.5463696895970683},{\"x\":-14,\"z\":-140.54567909237267,\"r\":4.341110901078497,\"d\":0.5643444171402046},{\"x\":-14,\"z\":-1678.8903732480703,\"r\":3.779765414182687,\"d\":0.49136950384374933},{\"x\":-12,\"z\":-513.9620734165205,\"r\":3.662435502900523,\"d\":0.476116615377068},{\"x\":-16,\"z\":-930.3466391114513,\"r\":4.326835952364192,\"d\":0.562488673807345},{\"x\":-12,\"z\":-49,\"r\":3.955788393047141,\"d\":0.5142524910961284},{\"x\":-18,\"z\":-639.5977438445044,\"r\":3.848099012993948,\"d\":0.5002528716892133},{\"x\":-18,\"z\":-965.2189204347203,\"r\":4.025406727294913,\"d\":0.5233028745483387},{\"x\":-18,\"z\":-1040.0147614926684,\"r\":3.7498154213221304,\"d\":0.48747600477187697},{\"x\":-14,\"z\":-1293.8529970317911,\"r\":3.7362086449285603,\"d\":0.48570712384071285},{\"x\":-18,\"z\":-1380.92282331133,\"r\":4.076725552274066,\"d\":0.5299743217956286},{\"x\":-16,\"z\":-271.95690454178794,\"r\":4.081162961498771,\"d\":0.5305511849948403},{\"x\":-12,\"z\":-649.7936088193153,\"r\":3.6961507468795882,\"d\":0.4804995970943465},{\"x\":-10,\"z\":-892.5991393970348,\"r\":3.6999633924001247,\"d\":0.48099524101201624},{\"x\":-10,\"z\":-1080.4584378070065,\"r\":3.4151992379374216,\"d\":0.44397590093186484},{\"x\":-12,\"z\":-1209.2009913893523,\"r\":4.3399689329414555,\"d\":0.5641959612823892},{\"x\":-8,\"z\":-1404.5357724910116,\"r\":4.20942281906448,\"d\":0.5472249664783825},{\"x\":-10,\"z\":-69.87228132326902,\"r\":4.304217286168343,\"d\":0.5595482472018846},{\"x\":-10,\"z\":-282.1851230991971,\"r\":3.533620379540823,\"d\":0.459370649340307},{\"x\":-14,\"z\":-1433.4080538142805,\"r\":4.097365376931176,\"d\":0.5326574990010529},{\"x\":-14,\"z\":-1640.4093997846762,\"r\":4.341860345376211,\"d\":0.5644418448989075},{\"x\":-2,\"z\":-104.74456264653804,\"r\":4.301360239297967,\"d\":0.5591768311087357},{\"x\":-4,\"z\":-341.0574044224661,\"r\":4.029184476881429,\"d\":0.5237939819945858},{\"x\":-10,\"z\":-1238.7914797240007,\"r\":3.4920008903429207,\"d\":0.45396011574457973},{\"x\":-4,\"z\":-1647.3328047136383,\"r\":3.5371016027677658,\"d\":0.45982320835980955},{\"x\":-4,\"z\":-147.61684396980706,\"r\":4.306393853926165,\"d\":0.5598312010104015},{\"x\":-8,\"z\":-369.9296857457351,\"r\":4.278841305571756,\"d\":0.5562493697243284},{\"x\":-2,\"z\":-970.3121976155136,\"r\":3.7268903248187395,\"d\":0.48449574222643615},{\"x\":-4,\"z\":-1250.265451559159,\"r\":4.302597440393531,\"d\":0.5593376672511591},{\"x\":-10,\"z\":-1453.4080538142805,\"r\":3.519729761708066,\"d\":0.45756486902204857},{\"x\":-2,\"z\":-1670.2050860369072,\"r\":3.938767613585386,\"d\":0.5120397897661002},{\"x\":-4,\"z\":-388.5574044224661,\"r\":3.476477957953479,\"d\":0.45194213453395227},{\"x\":-8,\"z\":-1186.9975483765575,\"r\":4.142773003579528,\"d\":0.5385604904653386},{\"x\":-4,\"z\":-1271.765451559159,\"r\":4.167912009844697,\"d\":0.5418285612798106},{\"x\":0,\"z\":-1693.0773673601761,\"r\":4.151001611410232,\"d\":0.5396302094833302},{\"x\":0,\"z\":-178.48912529307609,\"r\":3.6145436240714717,\"d\":0.46989067112929134},{\"x\":-2,\"z\":-460.52469989414675,\"r\":4.009438594867509,\"d\":0.5212270173327762},{\"x\":0,\"z\":-886.1369388379541,\"r\":4.354684881626159,\"d\":0.5661090346114007},{\"x\":4,\"z\":-205.98912529307609,\"r\":4.331879801792628,\"d\":0.5631443742330416},{\"x\":0,\"z\":-399.76902458877856,\"r\":4.354810058146006,\"d\":0.5661253075589808},{\"x\":2,\"z\":-1005.1844789387826,\"r\":3.4217742118493164,\"d\":0.44483064754041113},{\"x\":0,\"z\":-1106.3420973382354,\"r\":4.213426695404831,\"d\":0.547745470402628},{\"x\":2,\"z\":-1607.8628903547503,\"r\":3.754145181829173,\"d\":0.48803887363779247},{\"x\":0,\"z\":-236.8614066163451,\"r\":4.099631797673679,\"d\":0.5329521336975782},{\"x\":2,\"z\":-420.6413059120476,\"r\":4.312895317901981,\"d\":0.5606763913272576},{\"x\":6,\"z\":-750.189921116017,\"r\":4.36690481051547,\"d\":0.5676976253670111},{\"x\":4,\"z\":-257.4891252930761,\"r\":3.6869148959589757,\"d\":0.47929893647466687},{\"x\":6,\"z\":-469.5135872353166,\"r\":4.348335443057671,\"d\":0.5652836075974973},{\"x\":6,\"z\":-771.062202439286,\"r\":4.295550181748304,\"d\":0.5584215236272795},{\"x\":4,\"z\":-1032.0567602620517,\"r\":3.6893375847904646,\"d\":0.4796138860227604},{\"x\":4,\"z\":-1222.4594582546956,\"r\":3.6219714684860222,\"d\":0.47085629090318293},{\"x\":10,\"z\":-304.5821614118055,\"r\":4.328193699272554,\"d\":0.562665180905432},{\"x\":8,\"z\":-431.8823445820499,\"r\":3.6924571593949245,\"d\":0.4800194307213402},{\"x\":10,\"z\":-572.6210506325875,\"r\":3.6793029356808984,\"d\":0.47830938163851683},{\"x\":8,\"z\":-792.562202439286,\"r\":4.187679856662097,\"d\":0.5443983813660727},{\"x\":8,\"z\":-1086.9290415853206,\"r\":3.657286662642368,\"d\":0.47544726614350785},{\"x\":6,\"z\":-1366.296689082239,\"r\":4.030121591652602,\"d\":0.5239158069148383},{\"x\":4,\"z\":-1540.743820187436,\"r\":3.862462174427361,\"d\":0.502120082675557},{\"x\":12,\"z\":-595.4933319558565,\"r\":3.5005052778192485,\"d\":0.45506568611650233},{\"x\":8,\"z\":-1133.7090103882854,\"r\":4.308088360545711,\"d\":0.5600514868709425},{\"x\":6,\"z\":-481.97377036946875,\"r\":3.662973237062841,\"d\":0.4761865208181693},{\"x\":6,\"z\":-933.1563905374586,\"r\":4.083499937656031,\"d\":0.5308549918952841},{\"x\":10,\"z\":-1154.5812917115543,\"r\":4.36690481051547,\"d\":0.5676976253670111},{\"x\":12,\"z\":-1376.1675489909599,\"r\":3.921236568217267,\"d\":0.5097607538682447},{\"x\":14,\"z\":-1604.4113498535294,\"r\":4.044167858907738,\"d\":0.5257418216580059},{\"x\":12,\"z\":-1195.835993522749,\"r\":3.9423560695772024,\"d\":0.5125062890450364},{\"x\":10,\"z\":-1675.8597161332873,\"r\":4.291759290748569,\"d\":0.557928707797314},{\"x\":18,\"z\":-253.86758510776113,\"r\":4.350000000000001,\"d\":0.5655000000000002},{\"x\":16,\"z\":-533.8020711619037,\"r\":4.029960196057225,\"d\":0.5238948254874393},{\"x\":18,\"z\":-1121.1303055454669,\"r\":4.062400152011556,\"d\":0.5281120197615022},{\"x\":16,\"z\":-620.9522557872622,\"r\":3.716130033074418,\"d\":0.48309690429967433},{\"x\":20,\"z\":-833.9271360497673,\"r\":3.982070358441138,\"d\":0.517669146597348},{\"x\":22,\"z\":-347.62620280872653,\"r\":4.189811529353642,\"d\":0.5446754988159735},{\"x\":22,\"z\":-944.6781343436925,\"r\":3.8277164263807824,\"d\":0.49760313542950174},{\"x\":22,\"z\":-1231.7993086147249,\"r\":3.6312857928196247,\"d\":0.4720671530665512},{\"x\":22,\"z\":-1368.5625935486557,\"r\":3.5463603837391706,\"d\":0.4610268498860922},{\"x\":20,\"z\":-1658.1170187242885,\"r\":4.209115284856395,\"d\":0.5471849870313313},{\"x\":24,\"z\":-855.4271360497673,\"r\":3.8777623573764326,\"d\":0.5041091064589363},{\"x\":24,\"z\":-965.5504156669615,\"r\":4.35,\"d\":0.5655},{\"x\":22,\"z\":-1549.081052017935,\"r\":4.200372678427797,\"d\":0.5460484481956137},{\"x\":26,\"z\":-449.8301621632666,\"r\":4.312701102766873,\"d\":0.5606511433596935},{\"x\":26,\"z\":-741.2816674428847,\"r\":4.04413104727991,\"d\":0.5257370361463883},{\"x\":20,\"z\":-470.7024434865356,\"r\":4.089675368010402,\"d\":0.5316577978413524},{\"x\":20,\"z\":-1395.4348748719246,\"r\":4.309520821041872,\"d\":0.5602377067354434},{\"x\":30,\"z\":-325.52409515732694,\"r\":3.6198356261032543,\"d\":0.4705786313934231},{\"x\":30,\"z\":-495.3301621632666,\"r\":4.102626903826691,\"d\":0.5333414974974698},{\"x\":30,\"z\":-1184.5291024683218,\"r\":4.296606482977584,\"d\":0.5585588427870859},{\"x\":24,\"z\":-1407.7421726239234,\"r\":3.7749221509981132,\"d\":0.49073987962975474},{\"x\":30,\"z\":-1557.9298188426858,\"r\":4.128611952244256,\"d\":0.5367195537917533},{\"x\":30,\"z\":-356.39637648059596,\"r\":4.0809907280656805,\"d\":0.5305287946485385},{\"x\":30,\"z\":-953.3115147391826,\"r\":4.342383702897353,\"d\":0.5645098813766558},{\"x\":24,\"z\":-1255.4366864077504,\"r\":3.7579452166018608,\"d\":0.4885328781582419},{\"x\":32,\"z\":-1383.8951421795325,\"r\":3.6639530135075096,\"d\":0.47631389175597627},{\"x\":34,\"z\":-116.51624804007996,\"r\":3.6709445262254135,\"d\":0.47722278840930377},{\"x\":30,\"z\":-752.6126172572389,\"r\":4.349187167881267,\"d\":0.5653943318245647},{\"x\":30,\"z\":-1143.2374245798394,\"r\":4.143800805050953,\"d\":0.5386941046566238},{\"x\":34,\"z\":-1242.249923898298,\"r\":3.891221220400291,\"d\":0.5058587586520379},{\"x\":32,\"z\":-25,\"r\":4.190695100349322,\"d\":0.5447903630454118},{\"x\":36,\"z\":-1455.9959314278653,\"r\":4.320125999293532,\"d\":0.5616163799081593},{\"x\":36,\"z\":-294.4891826025943,\"r\":3.900768479947787,\"d\":0.5070999023932123},{\"x\":36,\"z\":-427.25438567134876,\"r\":4.128111685745662,\"d\":0.5366545191469361},{\"x\":38,\"z\":-663.1983366983328,\"r\":3.4492522129777874,\"d\":0.4484027876871124},{\"x\":36,\"z\":-734.3753700938976,\"r\":4.128126093384113,\"d\":0.5366563921399347},{\"x\":32,\"z\":-1271.3138461489316,\"r\":3.4318032814396484,\"d\":0.4461344265871543},{\"x\":32,\"z\":-49,\"r\":3.7512002601794285,\"d\":0.48765603382332573},{\"x\":36,\"z\":-335.9891826025943,\"r\":4.349549530910864,\"d\":0.5654414390184124},{\"x\":34,\"z\":-1289.122205221567,\"r\":3.7460720384241895,\"d\":0.48698936499514467},{\"x\":38,\"z\":-59.94444403031808,\"r\":4.325938995103914,\"d\":0.5623720693635088},{\"x\":40,\"z\":-869.4671570573836,\"r\":3.602331727991183,\"d\":0.46830312463885376},{\"x\":40,\"z\":-1299.7970120554037,\"r\":4.337726570599931,\"d\":0.5639044541779911},{\"x\":44,\"z\":-1249.805493488894,\"r\":3.972356737285732,\"d\":0.5164063758471452},{\"x\":40,\"z\":-1321.2970120554037,\"r\":4.335672669527358,\"d\":0.5636374470385566},{\"x\":40,\"z\":-1565.129978679411,\"r\":4.333878458268197,\"d\":0.5634041995748656},{\"x\":46,\"z\":-979.8735804956822,\"r\":4.057148367629102,\"d\":0.5274292877917833},{\"x\":38,\"z\":-1586.0022600026798,\"r\":3.811911362047596,\"d\":0.49554847706618754},{\"x\":40,\"z\":-468.7491529116991,\"r\":3.566341958759415,\"d\":0.463624454638724},{\"x\":44,\"z\":-1008.7458618189512,\"r\":3.5094261245370393,\"d\":0.4562253961898151},{\"x\":48,\"z\":-1271.305493488894,\"r\":4.298844732479829,\"d\":0.5588498152223778},{\"x\":48,\"z\":-1592.8538511338734,\"r\":3.9188798305949155,\"d\":0.5094543779773391},{\"x\":48,\"z\":-82.77434553686697,\"r\":3.7683382374013,\"d\":0.489883970862169},{\"x\":48,\"z\":-429.4950844648285,\"r\":3.655671948140497,\"d\":0.47523735325826466},{\"x\":46,\"z\":-829.5016327493464,\"r\":3.7912634923808803,\"d\":0.49286425400951445},{\"x\":50,\"z\":-1041.61814314222,\"r\":3.905093039690892,\"d\":0.507662095159816},{\"x\":44,\"z\":-1617.7261324571423,\"r\":3.64119474298429,\"d\":0.4733553165879577},{\"x\":48,\"z\":-478.9950844648285,\"r\":3.6383540076190175,\"d\":0.47298602099047227},{\"x\":48,\"z\":-1644.3538511338734,\"r\":3.8448506576086827,\"d\":0.4998305854891288},{\"x\":48,\"z\":-117.646626860136,\"r\":3.4476891302327055,\"d\":0.44819958693025175},{\"x\":52,\"z\":-512.4862636817212,\"r\":3.4351844393454223,\"d\":0.44657397711490493},{\"x\":54,\"z\":-1529.6970361606452,\"r\":3.8934016303048753,\"d\":0.5061422119396338},{\"x\":50,\"z\":-95.69099776806942,\"r\":3.7680669167548655,\"d\":0.4898486991781325},{\"x\":52,\"z\":-326.80318531605593,\"r\":4.05,\"d\":0.5265},{\"x\":54,\"z\":-623.4701765953143,\"r\":3.940162565872997,\"d\":0.5122211335634896},{\"x\":52,\"z\":-868.4034396482065,\"r\":4.347647331859096,\"d\":0.5651941531416825},{\"x\":48,\"z\":-1287.4339408475776,\"r\":3.6377417844736093,\"d\":0.47290643198156923},{\"x\":56,\"z\":-1377.046996940958,\"r\":3.649283722578598,\"d\":0.47440688393521774},{\"x\":58,\"z\":-126.62326478916293,\"r\":3.6710666991387826,\"d\":0.4772386708880417},{\"x\":54,\"z\":-560.8616859147861,\"r\":3.54092676917892,\"d\":0.4603204799932596},{\"x\":58,\"z\":-1264.2782865993406,\"r\":4.32333333317548,\"d\":0.5620333333128125},{\"x\":58,\"z\":-365.8149272022509,\"r\":4.324147398089883,\"d\":0.5621391617516848},{\"x\":56,\"z\":-1428.8909833900937,\"r\":3.41093620665367,\"d\":0.4434217068649771},{\"x\":56,\"z\":-439.3149272022509,\"r\":4.316696535246121,\"d\":0.5611705495819957},{\"x\":60,\"z\":-587.8828842455263,\"r\":3.714561967422314,\"d\":0.4828930557649008},{\"x\":60,\"z\":-828.4589803375031,\"r\":3.7032127444971192,\"d\":0.4814176567846255},{\"x\":56,\"z\":-1166.0306044045333,\"r\":3.8109377701557654,\"d\":0.4954219101202495},{\"x\":58,\"z\":-1449.7632647133626,\"r\":3.4341970244469606,\"d\":0.4464456131781049},{\"x\":62,\"z\":-1176.0668518636162,\"r\":4.282062831056409,\"d\":0.5566681680373332},{\"x\":64,\"z\":-1346.1559984030366,\"r\":3.681113962341254,\"d\":0.47854481510436303},{\"x\":64,\"z\":-1486.6355460366315,\"r\":3.9602885226905298,\"d\":0.5148375079497689},{\"x\":66,\"z\":-741.562332483927,\"r\":4.2343082186066106,\"d\":0.5504600684188594},{\"x\":66,\"z\":-1137.5010875514004,\"r\":3.765353150686161,\"d\":0.489495909589201},{\"x\":62,\"z\":-1197.5668518636162,\"r\":3.673373438475204,\"d\":0.4775385470017765},{\"x\":60,\"z\":-1399.0282797263055,\"r\":3.9365141963357693,\"d\":0.51174684552365},{\"x\":68,\"z\":-559.019793569566,\"r\":4.079880145884454,\"d\":0.530384418964979},{\"x\":62,\"z\":-600.401634257323,\"r\":4.329378409463189,\"d\":0.5628191932302146},{\"x\":64,\"z\":-848.434613807196,\"r\":3.4195491741906117,\"d\":0.44454139264477954},{\"x\":60,\"z\":-1218.439133186885,\"r\":4.05,\"d\":0.5265},{\"x\":66,\"z\":-1383.6559984030366,\"r\":3.445063247691951,\"d\":0.4478582221999537},{\"x\":68,\"z\":-1598.6243905101571,\"r\":3.4718682416140383,\"d\":0.451342871409825},{\"x\":68,\"z\":-59.10710714566629,\"r\":4.328993354603493,\"d\":0.5627691360984541},{\"x\":68,\"z\":-266.2531164154641,\"r\":4.1768616705388855,\"d\":0.5429920171700551},{\"x\":70,\"z\":-609.892074892835,\"r\":4.1193559310084815,\"d\":0.5355162710311027},{\"x\":70,\"z\":-900.8022578714961,\"r\":3.587202022064638,\"d\":0.46633626286840296},{\"x\":66,\"z\":-1651.496671833426,\"r\":4.084920425792296,\"d\":0.5310396553529985},{\"x\":66,\"z\":-80.60710714566629,\"r\":3.9257521391060988,\"d\":0.5103477780837928},{\"x\":72,\"z\":-858.434613807196,\"r\":3.551661569518511,\"d\":0.4617160040374065},{\"x\":68,\"z\":-925.6745391947651,\"r\":3.4475889124885515,\"d\":0.4481865586235117},{\"x\":68,\"z\":-1087.291379730851,\"r\":3.5080145020266786,\"d\":0.4560418852634682},{\"x\":66,\"z\":-1245.901985107575,\"r\":3.6106912027267177,\"d\":0.46938985635447333},{\"x\":70,\"z\":-101.9793884689353,\"r\":4.3713235585731764,\"d\":0.5682720626145129},{\"x\":70,\"z\":-724.7884296608443,\"r\":4.3122911620743265,\"d\":0.5605978510696624},{\"x\":68,\"z\":-968.5468205180341,\"r\":3.8177038430397707,\"d\":0.4963014995951702},{\"x\":70,\"z\":-1263.7977610976982,\"r\":4.086283844642001,\"d\":0.5312168998034601},{\"x\":70,\"z\":-1664.3269534513024,\"r\":3.5297715188318146,\"d\":0.4588702974481359},{\"x\":76,\"z\":-275.9944614686509,\"r\":4.319734572887646,\"d\":0.5615654944753941},{\"x\":70,\"z\":-753.6607109841133,\"r\":4.312876067131029,\"d\":0.5606738887270337},{\"x\":74,\"z\":-978.8247561230216,\"r\":4.354945464053356,\"d\":0.5661429103269362},{\"x\":74,\"z\":-1286.670042420967,\"r\":3.5182865594003725,\"d\":0.45737725272204843},{\"x\":74,\"z\":-112.83970934563894,\"r\":3.6022052699633,\"d\":0.46828668509522897},{\"x\":78,\"z\":-428.71826013155044,\"r\":4.162954687102907,\"d\":0.5411841093233779},{\"x\":78,\"z\":-737.3936272198747,\"r\":3.558529497724129,\"d\":0.4626088347041368},{\"x\":76,\"z\":-1000.3247561230216,\"r\":3.6354600028294377,\"d\":0.4726098003678269},{\"x\":78,\"z\":-1226.6670868625786,\"r\":3.727498420271592,\"d\":0.48457479463530695},{\"x\":76,\"z\":-1308.170042420967,\"r\":3.5940278100902296,\"d\":0.46722361531172985},{\"x\":72,\"z\":-147.71199066890796,\"r\":3.5773661800393035,\"d\":0.4650576034051095},{\"x\":76,\"z\":-310.63505190126534,\"r\":4.259111959477014,\"d\":0.5536845547320118},{\"x\":78,\"z\":-449.59054145481946,\"r\":4.232181140801682,\"d\":0.5501835483042187},{\"x\":82,\"z\":-100.27054352250178,\"r\":4.149738731958596,\"d\":0.5394660351546176},{\"x\":82,\"z\":-331.50733322453436,\"r\":4.348923966162676,\"d\":0.565360115601148},{\"x\":78,\"z\":-868.8936272198747,\"r\":3.991570777946991,\"d\":0.5189042011331089},{\"x\":80,\"z\":-1248.1670868625786,\"r\":4.26153629128631,\"d\":0.5539997178672204},{\"x\":82,\"z\":-352.3796145478034,\"r\":4.26298683445971,\"d\":0.5541882884797623},{\"x\":80,\"z\":-651.5441463200585,\"r\":4.320408471452859,\"d\":0.5616531012888716},{\"x\":84,\"z\":-846.2659085431437,\"r\":3.7330511299430174,\"d\":0.4852966468925923},{\"x\":84,\"z\":-1008.7562487982098,\"r\":4.3688587333277935,\"d\":0.5679516353326132},{\"x\":82,\"z\":-1086.3002914903532,\"r\":3.7359666948571113,\"d\":0.4856756703314245},{\"x\":80,\"z\":-1328.540413343963,\"r\":3.6567292656557577,\"d\":0.4753748045352485},{\"x\":78,\"z\":-25,\"r\":4.315543634580411,\"d\":0.5610206724954535},{\"x\":86,\"z\":-224.13751707860098,\"r\":4.085745223831234,\"d\":0.5311468790980604},{\"x\":86,\"z\":-947.7480719103223,\"r\":3.9833797831972713,\"d\":0.5178393718156453},{\"x\":88,\"z\":-265.7985198309432,\"r\":3.5698197123644664,\"d\":0.46407656260738067},{\"x\":80,\"z\":-664.4249983469862,\"r\":4.356073698683369,\"d\":0.5662895808288381},{\"x\":88,\"z\":-1200.5470578514144,\"r\":3.8895317240730374,\"d\":0.5056391241294949},{\"x\":80,\"z\":-1573.9775111871813,\"r\":3.6910888111726083,\"d\":0.4798415454524391},{\"x\":86,\"z\":-286.6708011542122,\"r\":4.342210051421362,\"d\":0.5644873066847771},{\"x\":86,\"z\":-564.0333689572628,\"r\":4.307946667351345,\"d\":0.5600330667556749},{\"x\":82,\"z\":-1609.9039278322664,\"r\":4.1497674996725955,\"d\":0.5394697749574374},{\"x\":90,\"z\":-307.5430824774812,\"r\":4.1150841534727185,\"d\":0.5349609399514534},{\"x\":92,\"z\":-487.8549469941712,\"r\":4.253337055107545,\"d\":0.5529338171639809},{\"x\":88,\"z\":-673.2056236412498,\"r\":3.922452327649253,\"d\":0.5099188025944029},{\"x\":90,\"z\":-1222.0470578514144,\"r\":4.307067911704512,\"d\":0.5599188285215866},{\"x\":90,\"z\":-1621.7523010840268,\"r\":3.5683229603343043,\"d\":0.46388198484345955},{\"x\":86,\"z\":-176.78318566792422,\"r\":4.104104211509775,\"d\":0.5335335474962707},{\"x\":94,\"z\":-355.0430824774812,\"r\":4.374914078228083,\"d\":0.5687388301696508},{\"x\":92,\"z\":-520.7272283174402,\"r\":3.711545569605295,\"d\":0.4825009240486884},{\"x\":90,\"z\":-694.0779049645188,\"r\":3.6907178408159154,\"d\":0.479793319306069},{\"x\":90,\"z\":-1422.3144107606186,\"r\":3.81846765445508,\"d\":0.4964007950791604},{\"x\":90,\"z\":-1516.6698250655045,\"r\":4.333289170347706,\"d\":0.5633275921452019},{\"x\":96,\"z\":-601.2843486899558,\"r\":3.9576253601907534,\"d\":0.514491296824798},{\"x\":96,\"z\":-1168.9287401985468,\"r\":4.125378874876468,\"d\":0.5362992537339408},{\"x\":92,\"z\":-1254.9193391746833,\"r\":4.317806893616693,\"d\":0.56131489617017},{\"x\":92,\"z\":-1443.1866920838875,\"r\":4.05,\"d\":0.5265},{\"x\":96,\"z\":-1275.7916204979522,\"r\":4.205048176422592,\"d\":0.546656262934937},{\"x\":94,\"z\":-1366.892459167876,\"r\":4.3217051833154505,\"d\":0.5618216738310086},{\"x\":98,\"z\":-1464.0589734071564,\"r\":3.769241295193543,\"d\":0.4900013683751606},{\"x\":98,\"z\":-193.9555788427309,\"r\":3.742299742107799,\"d\":0.48649896647401386},{\"x\":94,\"z\":-500.5007182150866,\"r\":4.309852497912138,\"d\":0.560280824728578},{\"x\":94,\"z\":-551.1782097237614,\"r\":3.7285344695952776,\"d\":0.4847094810473861},{\"x\":92,\"z\":-934.7267203685498,\"r\":3.7008352278543586,\"d\":0.4811085796210666},{\"x\":98,\"z\":-1307.2916204979522,\"r\":4.335987839015746,\"d\":0.563678419072047},{\"x\":98,\"z\":-1387.764740491145,\"r\":3.492450152147929,\"d\":0.4540185197792308},{\"x\":100,\"z\":-1652.1125933024427,\"r\":4.147214345874153,\"d\":0.5391378649636399},{\"x\":94,\"z\":-215.4555788427309,\"r\":4.0484113874309156,\"d\":0.5262934803660191},{\"x\":102,\"z\":-346.7793347218862,\"r\":3.526804357210248,\"d\":0.45848456643733226},{\"x\":98,\"z\":-583.434391038313,\"r\":3.6052375806906567,\"d\":0.46868088548978537},{\"x\":96,\"z\":-866.2186023172692,\"r\":3.770861652078802,\"d\":0.4902120147702443},{\"x\":102,\"z\":-1519.5216488616336,\"r\":4.237471602211512,\"d\":0.5508713082874965},{\"x\":98,\"z\":-288.61076214281206,\"r\":3.970816235186152,\"d\":0.5162061105741997},{\"x\":96,\"z\":-367.6516160451552,\"r\":4.346333064764165,\"d\":0.5650232984193415},{\"x\":98,\"z\":-890.1930182746147,\"r\":3.94772557659458,\"d\":0.5132043249572954},{\"x\":100,\"z\":-1286.6792538445532,\"r\":3.79411385753562,\"d\":0.4932348014796306},{\"x\":102,\"z\":-310.42294605277414,\"r\":3.5416092465161344,\"d\":0.4604092020470975},{\"x\":102,\"z\":-637.1610789029783,\"r\":4.256721475691326,\"d\":0.5533737918398725},{\"x\":108,\"z\":-248.4450201649827,\"r\":3.437741635302672,\"d\":0.4469064125893474},{\"x\":104,\"z\":-920.4561058364686,\"r\":3.850820007401976,\"d\":0.500606600962257},{\"x\":104,\"z\":-1336.8266690523315,\"r\":4.153222373097767,\"d\":0.5399189085027097},{\"x\":110,\"z\":-269.3173014882517,\"r\":3.6924862479132767,\"d\":0.480023212228726},{\"x\":108,\"z\":-1146.7299973244365,\"r\":3.8449426589727893,\"d\":0.49984254566646263},{\"x\":110,\"z\":-1529.08181813943,\"r\":4.368556230965856,\"d\":0.5679123100255613},{\"x\":108,\"z\":-909.1470340541015,\"r\":4.091826183704866,\"d\":0.5319374038816326},{\"x\":108,\"z\":-1364.4992322657147,\"r\":3.836335349046721,\"d\":0.49872359537607375},{\"x\":108,\"z\":-1595.9540994626989,\"r\":3.899353297373032,\"d\":0.5069159286584942},{\"x\":116,\"z\":-1079.6353695039793,\"r\":4.059935947219202,\"d\":0.5277916731384963},{\"x\":108,\"z\":-1632.4547010262297,\"r\":3.6013641690145417,\"d\":0.4681773419718904},{\"x\":116,\"z\":-279.2219456932986,\"r\":4.287754545290001,\"d\":0.5574080908877002},{\"x\":110,\"z\":-953.8365253399684,\"r\":3.666610311121301,\"d\":0.47665934044576913},{\"x\":118,\"z\":-1108.5076508272482,\"r\":4.024309422493806,\"d\":0.5231602249241948},{\"x\":116,\"z\":-384.7532709707628,\"r\":4.2528029283581175,\"d\":0.5528643806865553},{\"x\":122,\"z\":-92.45245352931686,\"r\":3.747595871649455,\"d\":0.48718746331442914},{\"x\":118,\"z\":-474.81444413643027,\"r\":4.1084934993517495,\"d\":0.5341041549157275},{\"x\":118,\"z\":-599.4973556087581,\"r\":4.327525480556038,\"d\":0.562578312472285},{\"x\":-118,\"z\":-454.07001009037094,\"r\":4.037879620191742,\"d\":0.5249243506249265},{\"x\":-122,\"z\":-958.1245277280564,\"r\":3.8983087040387443,\"d\":0.5067801315250368},{\"x\":-114,\"z\":-125.87771053732081,\"r\":3.7698095308844475,\"d\":0.4900752390149782},{\"x\":-116,\"z\":-1043.8139268794089,\"r\":3.5075559874944164,\"d\":0.45598227837427413},{\"x\":-116,\"z\":-1655.5549624039963,\"r\":3.720725097745262,\"d\":0.4836942627068841},{\"x\":-108,\"z\":-1534.5511920998945,\"r\":3.418990762162472,\"d\":0.4444687990811214},{\"x\":-102,\"z\":-502.3085453969036,\"r\":4.293113554795507,\"d\":0.558104762123416},{\"x\":-98,\"z\":-1367.1630442270562,\"r\":4.29958505462517,\"d\":0.5589460571012721},{\"x\":-96,\"z\":-373.1412688016047,\"r\":3.459992150408979,\"d\":0.4497989795531673},{\"x\":-104,\"z\":-1339.3737957044536,\"r\":3.851125899195123,\"d\":0.500646366895366},{\"x\":-94,\"z\":-1516.9830973046974,\"r\":3.574148741308267,\"d\":0.4646393363700747},{\"x\":-98,\"z\":-196.52531885175046,\"r\":4.297870191124486,\"d\":0.5587231248461831},{\"x\":-96,\"z\":-573.5721161438883,\"r\":3.4348261011785737,\"d\":0.4465273931532146},{\"x\":-92,\"z\":-1624.6914002480623,\"r\":4.336595786386402,\"d\":0.5637574522302323},{\"x\":-86,\"z\":-272.3204961023539,\"r\":4.292274320959354,\"d\":0.557995661724716},{\"x\":-90,\"z\":-1058.341412228796,\"r\":3.8284012945411336,\"d\":0.4976921682903474},{\"x\":-80,\"z\":-503.9353803317548,\"r\":3.9238092021828774,\"d\":0.5100951962837741},{\"x\":-86,\"z\":-1169.1149140709306,\"r\":3.559653673215253,\"d\":0.4627549775179829},{\"x\":-74,\"z\":-329.35529378100784,\"r\":3.6543888053621294,\"d\":0.4750705446970768},{\"x\":-72,\"z\":-1221.0519292603076,\"r\":4.080940072667683,\"d\":0.5305222094467988},{\"x\":-80,\"z\":-1447.9540824241337,\"r\":4.28606791354345,\"d\":0.5571888287606485},{\"x\":-68,\"z\":-1536.7858554261352,\"r\":3.540133808601776,\"d\":0.4602173951182309},{\"x\":-70,\"z\":-1147.456973906189,\"r\":4.317544467966324,\"d\":0.5612807808356222},{\"x\":-72,\"z\":-1352.0764161036032,\"r\":4.055603808405534,\"d\":0.5272284950927194},{\"x\":-64,\"z\":-698.989422670252,\"r\":4.178906860453315,\"d\":0.543257891858931},{\"x\":-72,\"z\":-1372.9216268913106,\"r\":3.6488825939947502,\"d\":0.47435473721931753},{\"x\":-66,\"z\":-406.7720499328977,\"r\":3.7720590221212213,\"d\":0.4903676728757588},{\"x\":-56,\"z\":-616.5240016231907,\"r\":3.679311100500105,\"d\":0.47831044306501364},{\"x\":-54,\"z\":-661.3962829464597,\"r\":4.287684162194825,\"d\":0.5573989410853273},{\"x\":-54,\"z\":-494.16019488809945,\"r\":3.940831259947965,\"d\":0.5123080637932355},{\"x\":-54,\"z\":-998.6789461312865,\"r\":4.334857603343631,\"d\":0.563531488434672},{\"x\":-54,\"z\":-246.72528897540235,\"r\":4.347162027403102,\"d\":0.5651310635624033},{\"x\":-46,\"z\":-1593.911020572247,\"r\":4.32377721591233,\"d\":0.5620910380686029},{\"x\":-38,\"z\":-76.74456264653803,\"r\":3.6949989791751316,\"d\":0.48034986729276713},{\"x\":-34,\"z\":-523.2495306806691,\"r\":3.6869132967709333,\"d\":0.4792987285802213},{\"x\":-36,\"z\":-1125.6492444210094,\"r\":4.347238060061082,\"d\":0.5651409478079407},{\"x\":-38,\"z\":-1359.5001265770711,\"r\":4.024415359000374,\"d\":0.5231739966700486},{\"x\":-32,\"z\":-127.61684396980704,\"r\":3.570552968959596,\"d\":0.46417188596474745},{\"x\":-34,\"z\":-345.5768568022926,\"r\":4.17372462504452,\"d\":0.5425842012557877},{\"x\":-34,\"z\":-600.7495306806691,\"r\":3.6881813356476765,\"d\":0.47946357363419795},{\"x\":-28,\"z\":-374.4491381255616,\"r\":3.7501186355227696,\"d\":0.48751542261796005},{\"x\":-36,\"z\":-709.3805688584624,\"r\":3.5950068714998697,\"d\":0.4673508932949831},{\"x\":-28,\"z\":-1535.517315679143,\"r\":3.6781329792582897,\"d\":0.4781572873035777},{\"x\":-26,\"z\":-250.48912529307606,\"r\":4.311582150460571,\"d\":0.5605056795598742},{\"x\":-34,\"z\":-762.2952764629214,\"r\":3.5346593305617016,\"d\":0.45950571297302123},{\"x\":-28,\"z\":-833.0918686291955,\"r\":3.831900498292516,\"d\":0.4981470647780271},{\"x\":-34,\"z\":-1617.604217137729,\"r\":4.300887951771747,\"d\":0.5591154337303271},{\"x\":-28,\"z\":-213.4912124297915,\"r\":3.910801739175406,\"d\":0.5084042260928028},{\"x\":-22,\"z\":-1108.477595242726,\"r\":4.085483899959138,\"d\":0.531112906994688},{\"x\":-26,\"z\":-1329.3386786854112,\"r\":4.017962518904467,\"d\":0.5223351274575807},{\"x\":-22,\"z\":-978.4823789341859,\"r\":4.314647387656413,\"d\":0.5609041603953336},{\"x\":-22,\"z\":-281.86349375306054,\"r\":3.900741450164396,\"d\":0.5070963885213715},{\"x\":-22,\"z\":-1669.4943794891694,\"r\":4.146727284625481,\"d\":0.5390745470013125},{\"x\":-14,\"z\":-543.9620734165205,\"r\":3.425961617208601,\"d\":0.4453750102371182},{\"x\":-12,\"z\":-1114.8870428159373,\"r\":4.1756269726156905,\"d\":0.5428315064400397},{\"x\":-18,\"z\":-991.2189204347203,\"r\":4.045275135940946,\"d\":0.525885767672323},{\"x\":-12,\"z\":-1050.0147614926684,\"r\":3.637604679798137,\"d\":0.47288860837375785},{\"x\":-12,\"z\":-1001.4714207203039,\"r\":3.404835012098341,\"d\":0.4426285515727843},{\"x\":-4,\"z\":-160.74456264653804,\"r\":3.9310687465289216,\"d\":0.5110389370487598},{\"x\":-10,\"z\":-1319.6637610472696,\"r\":4.348892333898884,\"d\":0.5653560034068549},{\"x\":-2,\"z\":-1328.6377328824278,\"r\":3.449537861611615,\"d\":0.44843992200950994},{\"x\":0,\"z\":-1206.9975483765575,\"r\":3.5984090397076725,\"d\":0.4677931751619974},{\"x\":2,\"z\":-512.1413059120475,\"r\":3.948602913499483,\"d\":0.5133183787549328},{\"x\":0,\"z\":-760.189921116017,\"r\":3.6949989791751316,\"d\":0.48034986729276713},{\"x\":0,\"z\":-801.934483762555,\"r\":4.333883823450282,\"d\":0.5634048970485367},{\"x\":0,\"z\":-1053.5567602620517,\"r\":3.745200492712122,\"d\":0.48687606405257583},{\"x\":8,\"z\":-326.5821614118055,\"r\":3.7496417231063295,\"d\":0.48745342400382285},{\"x\":6,\"z\":-606.6210506325875,\"r\":3.5147709197885164,\"d\":0.45692021957250717},{\"x\":2,\"z\":-825.434483762555,\"r\":4.281818838167794,\"d\":0.5566364489618133},{\"x\":4,\"z\":-1164.5812917115543,\"r\":3.6949989791751316,\"d\":0.48034986729276713},{\"x\":2,\"z\":-1413.796689082239,\"r\":3.5150242321965117,\"d\":0.45695315018554655},{\"x\":4,\"z\":-659.4933319558565,\"r\":3.6581778101457707,\"d\":0.4755631153189502},{\"x\":10,\"z\":-493.97377036946875,\"r\":3.489594211544834,\"d\":0.4536472475008284},{\"x\":18,\"z\":-265.8675851077611,\"r\":4.0499999999999705,\"d\":0.5264999999999962},{\"x\":16,\"z\":-865.9271360497673,\"r\":3.576474125930161,\"d\":0.46494163637092095},{\"x\":22,\"z\":-409.62620280872653,\"r\":3.6352792590070204,\"d\":0.47258630367091264},{\"x\":20,\"z\":-1269.7993086147249,\"r\":4.27757217621328,\"d\":0.5560843829077263},{\"x\":22,\"z\":-883.4271360497673,\"r\":4.241449427973302,\"d\":0.5513884256365293},{\"x\":24,\"z\":-977.5504156669615,\"r\":3.9179514427142066,\"d\":0.5093336875528469},{\"x\":20,\"z\":-506.7024434865356,\"r\":4.079310687224085,\"d\":0.5303103893391311},{\"x\":24,\"z\":-335.52409515732694,\"r\":4.059459850871853,\"d\":0.527729780613341},{\"x\":22,\"z\":-523.3301621632666,\"r\":3.964114037054537,\"d\":0.5153348248170898},{\"x\":26,\"z\":-1587.9298188426858,\"r\":3.953731065587576,\"d\":0.5139850385263849},{\"x\":28,\"z\":-381.268657803865,\"r\":4.031870777177755,\"d\":0.5241432010331081},{\"x\":24,\"z\":-1281.4366864077504,\"r\":4.334718434581363,\"d\":0.5635133964955773},{\"x\":34,\"z\":-160.51624804007997,\"r\":4.156966862777244,\"d\":0.5404056921610417},{\"x\":36,\"z\":-1475.9959314278653,\"r\":4.018608566678884,\"d\":0.5224191136682549},{\"x\":38,\"z\":-454.1266669946178,\"r\":3.6153059546923827,\"d\":0.46998977411000975},{\"x\":32,\"z\":-1330.622205221567,\"r\":4.347238060061082,\"d\":0.5651409478079407},{\"x\":36,\"z\":-1341.9944865448358,\"r\":3.955077855651282,\"d\":0.5141601212346667},{\"x\":36,\"z\":-1362.8667678681047,\"r\":4.194284395120716,\"d\":0.5452569713656932},{\"x\":44,\"z\":-1394.7970120554037,\"r\":3.689451681519818,\"d\":0.47962871859757633},{\"x\":44,\"z\":-1053.61814314222,\"r\":4.234270426138831,\"d\":0.5504551553980481},{\"x\":42,\"z\":-1666.5984137804112,\"r\":3.7502100373491962,\"d\":0.4875273048553955},{\"x\":40,\"z\":-488.7491529116991,\"r\":4.268575323569552,\"d\":0.5549147920640417},{\"x\":44,\"z\":-534.4950844648286,\"r\":3.5991231132634467,\"d\":0.4678860047242481},{\"x\":54,\"z\":-1545.6970361606452,\"r\":4.080589291799832,\"d\":0.5304766079339782},{\"x\":54,\"z\":-1297.4339408475776,\"r\":4.047466920790889,\"d\":0.5261706997028156},{\"x\":50,\"z\":-1405.046996940958,\"r\":3.678698682101069,\"d\":0.478230828673139},{\"x\":52,\"z\":-136.62326478916293,\"r\":4.060047412551176,\"d\":0.5278061636316529},{\"x\":58,\"z\":-907.3312616607722,\"r\":4.006482883530781,\"d\":0.5208427748590015},{\"x\":60,\"z\":-1507.2632647133626,\"r\":4.004263972489634,\"d\":0.5205543164236524},{\"x\":60,\"z\":-977.934613807196,\"r\":4.3332937027238305,\"d\":0.563328181354098},{\"x\":70,\"z\":-643.892074892835,\"r\":4.320408471452859,\"d\":0.5616531012888716},{\"x\":68,\"z\":-1296.670042420967,\"r\":4.155991973813963,\"d\":0.5402789565958153},{\"x\":70,\"z\":-1335.542323744236,\"r\":4.340389284537118,\"d\":0.5642506069898254},{\"x\":66,\"z\":-1685.8269534513024,\"r\":3.64774827895508,\"d\":0.4742072762641604},{\"x\":68,\"z\":-297.9944614686509,\"r\":3.817060516990082,\"d\":0.4962178672087107},{\"x\":74,\"z\":-492.71826013155044,\"r\":3.688457728316082,\"d\":0.4794995046810907},{\"x\":74,\"z\":-1021.1970374462907,\"r\":4.2283296969121515,\"d\":0.5496828605985797},{\"x\":76,\"z\":-1347.042323744236,\"r\":3.9240614504740896,\"d\":0.5101279885616317},{\"x\":74,\"z\":-177.71199066890796,\"r\":4.331787061256543,\"d\":0.5631323179633506},{\"x\":74,\"z\":-362.13505190126534,\"r\":4.319189889988039,\"d\":0.5614946856984452},{\"x\":74,\"z\":-126.27054352250178,\"r\":3.8664327029377588,\"d\":0.5026362513819087},{\"x\":80,\"z\":-373.50733322453436,\"r\":3.613155822895951,\"d\":0.4697102569764736},{\"x\":78,\"z\":-47,\"r\":4.327842055971805,\"d\":0.5626194672763347},{\"x\":82,\"z\":-706.4249983469862,\"r\":3.568459101735056,\"d\":0.4638996832255573},{\"x\":82,\"z\":-1262.5470578514144,\"r\":4.346749930355858,\"d\":0.5650774909462616},{\"x\":84,\"z\":-1650.7762091555353,\"r\":4.009553838026756,\"d\":0.5212419989434783},{\"x\":86,\"z\":-320.1708011542122,\"r\":4.072596710583795,\"d\":0.5294375723758934},{\"x\":86,\"z\":-585.5333689572628,\"r\":4.326729683267466,\"d\":0.5624748588247706},{\"x\":92,\"z\":-379.0430824774812,\"r\":4.127005639952536,\"d\":0.5365107331938297},{\"x\":86,\"z\":-198.78318566792422,\"r\":4.303266307397989,\"d\":0.5594246199617385},{\"x\":88,\"z\":-619.2843486899558,\"r\":3.5359836011404204,\"d\":0.4596778681482547},{\"x\":92,\"z\":-1184.9287401985468,\"r\":3.7613573995863816,\"d\":0.4889764619462296},{\"x\":88,\"z\":-1314.4193391746833,\"r\":4.344255380669328,\"d\":0.5647531994870126},{\"x\":90,\"z\":-1538.0589734071564,\"r\":3.5477997162024066,\"d\":0.46121396310631285},{\"x\":94,\"z\":-1686.1125933024427,\"r\":4.2951807665163235,\"d\":0.5583734996471221},{\"x\":102,\"z\":-1537.5216488616336,\"r\":3.467913048774783,\"d\":0.4508286963407218},{\"x\":104,\"z\":-377.6516160451552,\"r\":4.345979762689423,\"d\":0.564977369149625},{\"x\":108,\"z\":-321.3173014882517,\"r\":3.6752790300951816,\"d\":0.4777862739123736},{\"x\":110,\"z\":-974.7088066632374,\"r\":4.343132534564705,\"d\":0.5646072294934117},{\"x\":114,\"z\":-1121.6353695039793,\"r\":3.550974254437358,\"d\":0.4616266530768565},{\"x\":114,\"z\":-1642.4547010262297,\"r\":3.5088969436334962,\"d\":0.4561566026723545},{\"x\":118,\"z\":-983.8365253399684,\"r\":4.194216774141191,\"d\":0.5452481806383549},{\"x\":122,\"z\":-106.45245352931686,\"r\":3.813319870968255,\"d\":0.4957315832258732},{\"x\":122,\"z\":-504.31444413643027,\"r\":4.317544467966327,\"d\":0.5612807808356225},{\"x\":-118,\"z\":-475.57001009037094,\"r\":4.303633946753843,\"d\":0.5594724130779996},{\"x\":-122,\"z\":-970.1245277280564,\"r\":4.35,\"d\":0.5655},{\"x\":-98,\"z\":-399.1412688016047,\"r\":3.4493036181924936,\"d\":0.4484094703650242},{\"x\":-90,\"z\":-601.5721161438883,\"r\":3.619683866588565,\"d\":0.47055890265651346},{\"x\":-92,\"z\":-282.3204961023539,\"r\":3.7696294687312473,\"d\":0.49005183093506216},{\"x\":-92,\"z\":-1123.2136935520648,\"r\":3.400036936907705,\"d\":0.44200480179800167},{\"x\":-86,\"z\":-523.9353803317548,\"r\":3.7251451726566063,\"d\":0.4842688724453588},{\"x\":-80,\"z\":-372.22757510427687,\"r\":4.205799410122699,\"d\":0.546753923315951},{\"x\":-76,\"z\":-1245.0519292603076,\"r\":4.312825353863014,\"d\":0.5606672960021918},{\"x\":-74,\"z\":-1487.9540824241337,\"r\":3.716056904223327,\"d\":0.4830873975490325},{\"x\":-76,\"z\":-1560.8263637474026,\"r\":4.13510754998992,\"d\":0.5375639814986896},{\"x\":-70,\"z\":-708.989422670252,\"r\":3.882996929237286,\"d\":0.5047896008008472},{\"x\":-64,\"z\":-1406.9216268913106,\"r\":3.6273636236863838,\"d\":0.4715572710792299},{\"x\":-54,\"z\":-673.3962829464597,\"r\":4.112315837805175,\"d\":0.5346010589146728},{\"x\":-30,\"z\":-426.4491381255616,\"r\":4.340674847051393,\"d\":0.5642877301166812},{\"x\":-12,\"z\":-1130.8870428159373,\"r\":3.5993049951276386,\"d\":0.467909649366593},{\"x\":-6,\"z\":-1360.5360423705386,\"r\":3.418702315728321,\"d\":0.44443130104468176},{\"x\":2,\"z\":-846.306765085824,\"r\":4.3236212394591815,\"d\":0.5620707611296936},{\"x\":0,\"z\":-1067.5567602620517,\"r\":3.9118513262890846,\"d\":0.508540672417581},{\"x\":6,\"z\":-873.434483762555,\"r\":3.7751876193821023,\"d\":0.4907743905196733},{\"x\":6,\"z\":-1425.796689082239,\"r\":4.317544467966324,\"d\":0.5612807808356222},{\"x\":10,\"z\":-669.4933319558565,\"r\":3.75679426404171,\"d\":0.48838325432542234},{\"x\":16,\"z\":-277.8675851077611,\"r\":4.341723746970178,\"d\":0.5644240871061231},{\"x\":24,\"z\":-993.5504156669615,\"r\":3.892412477772552,\"d\":0.5060136221104318},{\"x\":28,\"z\":-533.3301621632666,\"r\":4.097789752636064,\"d\":0.5327126678426883},{\"x\":28,\"z\":-170.51624804007997,\"r\":3.9049369269133574,\"d\":0.5076418004987365},{\"x\":38,\"z\":-1411.7390491913736,\"r\":3.982092188409442,\"d\":0.5176719844932275},{\"x\":48,\"z\":-1555.6970361606452,\"r\":3.9813144978907693,\"d\":0.5175708847258},{\"x\":60,\"z\":-993.934613807196,\"r\":4.15,\"d\":0.5395000000000001},{\"x\":76,\"z\":-1096.6970374462908,\"r\":4.3498076840039,\"d\":0.565474998920507},{\"x\":82,\"z\":-162.27054352250178,\"r\":4.157668992203385,\"d\":0.5404969689864401},{\"x\":90,\"z\":-391.6708011542122,\"r\":3.735427867823732,\"d\":0.4856056228170852},{\"x\":94,\"z\":-1324.4193391746833,\"r\":3.717648409021274,\"d\":0.4832942931727656},{\"x\":96,\"z\":-1548.0589734071564,\"r\":4.36690481051547,\"d\":0.5676976253670111},{\"x\":104,\"z\":-407.6516160451552,\"r\":3.995330440260472,\"d\":0.5193929572338614},{\"x\":118,\"z\":-1009.8365253399684,\"r\":4.060395810041608,\"d\":0.527851455305409},{\"x\":116,\"z\":-116.45245352931686,\"r\":4.248583918722346,\"d\":0.5523159094339051},{\"x\":118,\"z\":-516.3144441364302,\"r\":3.7696882334610566,\"d\":0.49005947034993735},{\"x\":-122,\"z\":-497.07001009037094,\"r\":4.3107614874486035,\"d\":0.5603989933683184},{\"x\":-122,\"z\":-982.1245277280564,\"r\":3.46750777632846,\"d\":0.4507760109226998},{\"x\":-80,\"z\":-402.22757510427687,\"r\":3.9571297907123655,\"d\":0.5144268727926076},{\"x\":-70,\"z\":-1416.9216268913106,\"r\":4.36690481051547,\"d\":0.5676976253670111},{\"x\":-58,\"z\":-727.3962829464597,\"r\":4.340184963965337,\"d\":0.5642240453154937},{\"x\":-16,\"z\":-1146.8870428159373,\"r\":3.5363854431858175,\"d\":0.4597301076141563},{\"x\":20,\"z\":-1015.5504156669615,\"r\":3.7387242894652934,\"d\":0.4860341576304882},{\"x\":26,\"z\":-199.388529363349,\"r\":3.7515870647784744,\"d\":0.4877063184212017},{\"x\":118,\"z\":-1059.8365253399684,\"r\":4.01448643515017,\"d\":0.5218832365695221},{\"x\":122,\"z\":-151.32473485258586,\"r\":3.5381676354301006,\"d\":0.4599617926059131},{\"x\":-122,\"z\":-519.0700100903709,\"r\":3.735024613950111,\"d\":0.4855531998135144},{\"x\":-122,\"z\":-994.1245277280564,\"r\":4.124139427831425,\"d\":0.5361381256180853},{\"x\":32,\"z\":-209.388529363349,\"r\":3.8500802525610704,\"d\":0.5005104328329392},{\"x\":116,\"z\":-161.32473485258586,\"r\":4.36690481051547,\"d\":0.5676976253670111},{\"x\":-118,\"z\":-531.0700100903709,\"r\":4.317544467966324,\"d\":0.5612807808356222},{\"x\":118,\"z\":-182.19701617585488,\"r\":3.7220898602207675,\"d\":0.4838716818286998},{\"x\":-36.5,\"z\":-137,\"r\":2.770187112573085,\"d\":0.36012432463450106},{\"x\":-7.244670042374892,\"z\":-2329.545203298676,\"r\":14.970366547024213,\"d\":2.0634948457885156},{\"x\":93.1012491134845,\"z\":-2308.8147259012558,\"r\":18.61704357301293,\"d\":2.830663173442718},{\"x\":94.65098624319961,\"z\":-2439.8212239739187,\"r\":10.893512129231949,\"d\":1.4512120746315131},{\"x\":84.52638233952896,\"z\":-2507.4263717981685,\"r\":11.938140227049956,\"d\":2.0454974955265084},{\"x\":-63.03700540584971,\"z\":-2407.0238036763467,\"r\":17.52975501833552,\"d\":1.9856940795697275},{\"x\":28.630595854094594,\"z\":-2378.1167963976372,\"r\":13.710798589385588,\"d\":2.09369372274961},{\"x\":117.4555831439634,\"z\":-2696.6593759144253,\"r\":15.30835994017566,\"d\":2.276312768239647},{\"x\":56.98137754842875,\"z\":-2677.304179776455,\"r\":12.884988224028914,\"d\":2.0382066438402204},{\"x\":-121.85374701555929,\"z\":-1801.2714670378496,\"r\":17.436931312170742,\"d\":2.123885114536193},{\"x\":32.06902208959983,\"z\":-2443.968430473859,\"r\":10.48777306462146,\"d\":1.375056326587563},{\"x\":-45.54666660977965,\"z\":-2337.013772743434,\"r\":12.133955630995946,\"d\":1.411540819024639},{\"x\":102.04291423075475,\"z\":-2591.0211644784144,\"r\":13.49374033846438,\"d\":1.8697653582160367},{\"x\":89.04379623367231,\"z\":-2235.276958691009,\"r\":12.151865610334129,\"d\":1.59398322005237},{\"x\":-28.151812168560596,\"z\":-2255.4472949758683,\"r\":13.60726716292659,\"d\":1.6645408471405971},{\"x\":73.28569602988094,\"z\":-2746.4753159230695,\"r\":13.511668981164936,\"d\":1.749476308443199},{\"x\":-53.57681311122231,\"z\":-2505.970456855182,\"r\":16.837307601909252,\"d\":1.95565079647406},{\"x\":-0.7380832816291587,\"z\":-2191.0671034698985,\"r\":14.256144552760421,\"d\":2.2767366970763776},{\"x\":-89.4025736663547,\"z\":-2781.0876708789856,\"r\":15.421198111680662,\"d\":2.0341892962323054},{\"x\":-61.592464344850164,\"z\":-2581.1218811852827,\"r\":17.05823331592206,\"d\":2.9847236645407693},{\"x\":-39.08884715091668,\"z\":-2680.1724033575347,\"r\":10.29130849584744,\"d\":1.4796733373793085},{\"x\":67.60007905420301,\"z\":-2180.6599235476815,\"r\":17.06583406896134,\"d\":2.7241950627944274},{\"x\":-35.75474484531743,\"z\":-2833.87779346744,\"r\":16.31871476754659,\"d\":2.6851589467572894},{\"x\":-36.30483174490742,\"z\":-2790.5091408739063,\"r\":12.405370515096516,\"d\":1.263941291520344},{\"x\":-66.0945427655326,\"z\":-2818.1732564341787,\"r\":10.530011228326154,\"d\":1.7072639567724242},{\"x\":-107.71041137094818,\"z\":-2313.7789881079825,\"r\":19.29982997676302,\"d\":2.092156285460544},{\"x\":63.90165440668531,\"z\":-2836.128542503242,\"r\":12.972741599447541,\"d\":1.8525637986236891},{\"x\":-0.8812366152790077,\"z\":-2469.1713649535996,\"r\":12.675082697548564,\"d\":2.211762369518841},{\"x\":-64.24975725781367,\"z\":-2639.3603454457466,\"r\":18.790294389111548,\"d\":1.991718118351687},{\"x\":108.551928230761,\"z\":-2806.0961305300384,\"r\":14.426288501906903,\"d\":2.1162616827207885},{\"x\":-30.970786464079254,\"z\":-2549.485907189436,\"r\":16.07390161482764,\"d\":1.6866390617242013},{\"x\":39.13020170019641,\"z\":-2308.5370313876424,\"r\":13.659384128873464,\"d\":1.8637964129798044},{\"x\":-57.23371103688274,\"z\":-2309.7480381254227,\"r\":10.104480606707643,\"d\":1.4994811861979656},{\"x\":-115.79373050817682,\"z\":-2549.584002844272,\"r\":12.085736741037946,\"d\":1.8018254005504715},{\"x\":-81.70612137670834,\"z\":-2700.2852648765115,\"r\":16.71895397395143,\"d\":2.764803567044671},{\"x\":-42.991487011811984,\"z\":-2874.197599887331,\"r\":15.7269834272576,\"d\":2.4422364820974827},{\"x\":-103.7514256780116,\"z\":-2631.54781277758,\"r\":11.865055778598348,\"d\":1.5246809180846848},{\"x\":-7.057374824405841,\"z\":-2733.931806911467,\"r\":10.467518333665662,\"d\":1.2592150057086589},{\"x\":-10.720605906339955,\"z\":-2662.645721656614,\"r\":12.729317296682899,\"d\":2.028616231580499},{\"x\":-119.58095646718053,\"z\":-2840.0633729849214,\"r\":16.093775012925782,\"d\":1.7329860900628733},{\"x\":-21.867964095986707,\"z\":-2409.7011208521726,\"r\":13.358621802542686,\"d\":1.474736332475498},{\"x\":17.256810464240118,\"z\":-2547.205749532324,\"r\":16.984896930842435,\"d\":1.8215124124611914},{\"x\":-116.91016588300181,\"z\":-2669.492629587941,\"r\":14.086541669669153,\"d\":2.146366757267042},{\"x\":69.46965147678972,\"z\":-2396.627644715572,\"r\":17.871641072593864,\"d\":2.017291166572084},{\"x\":112.92758075292502,\"z\":-2731.3793943168694,\"r\":14.80983794147463,\"d\":1.546700474373493},{\"x\":4.102335166118934,\"z\":-2785.34426638389,\"r\":18.684223750770506,\"d\":3.338752551084968},{\"x\":72.69829862174808,\"z\":-2707.6435253137743,\"r\":13.866000560393275,\"d\":1.776466613500834},{\"x\":104.87247552422062,\"z\":-2200.9460960294605,\"r\":15.986373521251654,\"d\":1.8046486104257957},{\"x\":61.44163595393397,\"z\":-2636.1992457810097,\"r\":16.1774145698091,\"d\":2.4082228700458086},{\"x\":12.221648594612759,\"z\":-2282.4367408840803,\"r\":13.325311510246086,\"d\":2.1415168966224636},{\"x\":-60.410664457316834,\"z\":-2206.338909581672,\"r\":11.902732951184968,\"d\":1.7453215730831833},{\"x\":-112.98694924747939,\"z\":-2468.1987605366858,\"r\":16.55310810084506,\"d\":2.7702967861672865},{\"x\":72.70628906109053,\"z\":-2793.7135219041998,\"r\":13.674566164931498,\"d\":2.4333164803932825},{\"x\":92.2905050505928,\"z\":-2662.802322144453,\"r\":11.44367283584257,\"d\":2.0449061222867897},{\"x\":12.421943401043535,\"z\":-2703.981812815889,\"r\":13.569019708687744,\"d\":1.8421150771190904},{\"x\":57.46864975670073,\"z\":-2244.9696850226946,\"r\":10.562915660946636,\"d\":1.8711909180847597},{\"x\":-109.93546894389627,\"z\":-2395.278700986782,\"r\":10.321315327269314,\"d\":1.1873522548006248},{\"x\":-110.74220171158446,\"z\":-2588.410191209211,\"r\":15.34973651894519,\"d\":2.6404467693771765},{\"x\":-91.76291138965837,\"z\":-2257.7002595824706,\"r\":10.295558739194053,\"d\":1.795573097034252},{\"x\":72.68111898938679,\"z\":-2557.701042051564,\"r\":17.78796259041744,\"d\":2.5402610374126406},{\"x\":-118.36571738555854,\"z\":-2210.6915719647595,\"r\":19.138383638851202,\"d\":2.2913463094488598},{\"x\":98.61975308019538,\"z\":-2360.9774506552367,\"r\":16.065754329135004,\"d\":1.7431267260256087},{\"x\":9.489217722449865,\"z\":-2626.570169552727,\"r\":13.186043629094286,\"d\":1.5313689427131987},{\"x\":121.6711497052332,\"z\":-2271.787525860479,\"r\":18.13214559843947,\"d\":2.034623172991288},{\"x\":-26.790203398160813,\"z\":-2603.5992988182893,\"r\":11.971796139868099,\"d\":1.4376000242393092},{\"x\":-84.04710599015856,\"z\":-2361.298982198212,\"r\":18.00760536838723,\"d\":2.074376911493751},{\"x\":76.27773454666465,\"z\":-2472.0849305499937,\"r\":14.192153766036192,\"d\":2.4314372537341438},{\"x\":47.65473510398175,\"z\":-2525.75396130436,\"r\":15.117035349490337,\"d\":1.6441305793982908},{\"x\":10.057918862727178,\"z\":-2405.593386669574,\"r\":12.612997672325385,\"d\":1.9731319946758306},{\"x\":-64.67617918052869,\"z\":-2456.746088054638,\"r\":14.25575056030853,\"d\":2.335717790040169},{\"x\":-37.13119805627947,\"z\":-2741.720581841685,\"r\":12.164253653158287,\"d\":1.8070956601958594},{\"x\":100.9518584790498,\"z\":-2106.6899970307504,\"r\":10.751144773137355,\"d\":1.7681108362194007},{\"x\":20.499777599711138,\"z\":-2584.9395477551147,\"r\":10.322281926682166,\"d\":1.2572387381850973},{\"x\":2.5929652313560467,\"z\":-1879.9924145495947,\"r\":10.191372730903828,\"d\":1.5367465310675283},{\"x\":-100.78099352091242,\"z\":-2428.608553615016,\"r\":17.549554832107106,\"d\":1.9353960220292044},{\"x\":34.545750073160576,\"z\":-2485.2207027136315,\"r\":12.393806116805102,\"d\":1.3889313614062113},{\"x\":-120.11870570715413,\"z\":-2739.5204794510573,\"r\":16.584837278490326,\"d\":2.040451369971833},{\"x\":106.41276386856444,\"z\":-2853.224280288462,\"r\":12.580512414890036,\"d\":1.3510747258702787},{\"x\":16.21393360770361,\"z\":-2817.0991642245012,\"r\":10.554925869335657,\"d\":1.104141402014676},{\"x\":-7.9049926866466365,\"z\":-2504.3428954885067,\"r\":18.091472701015988,\"d\":3.0267373254869328},{\"x\":45.32290043976468,\"z\":-2273.044695501069,\"r\":11.678812962639249,\"d\":1.6344399164875072},{\"x\":16.60391148909244,\"z\":-2229.9540565903717,\"r\":10.894366156502599,\"d\":1.7633562880798543},{\"x\":-88.46704298158392,\"z\":-2853.104143082216,\"r\":11.94021175203556,\"d\":1.6802495848941361},{\"x\":34.76351573636538,\"z\":-2878.505109768074,\"r\":11.96242063774111,\"d\":1.2173896490575367},{\"x\":-1.964923161238488,\"z\":-2867.3338853714854,\"r\":19.32706683443727,\"d\":2.8770762297022725},{\"x\":-21.336599985707736,\"z\":-2705.236763399972,\"r\":10.353552762925684,\"d\":1.3855296382596547},{\"x\":-26.506926086138506,\"z\":-2288.620294973676,\"r\":12.91072223801951,\"d\":1.2952735923515677},{\"x\":-123.29425844828624,\"z\":-2168.153176780519,\"r\":11.604081964624053,\"d\":1.339667538423981},{\"x\":23.939901234457153,\"z\":-2732.7679724152886,\"r\":12.570181850500571,\"d\":1.9656711843733499},{\"x\":119.27758816691056,\"z\":-2460.579728751827,\"r\":13.139375168959864,\"d\":1.813454947923494},{\"x\":-120.42915011002604,\"z\":-2793.407275659735,\"r\":13.056818166325034,\"d\":1.5248420132658689},{\"x\":122.92493467228402,\"z\":-2641.9152113832283,\"r\":19.78023813635694,\"d\":3.4914560545755893},{\"x\":-30.704693288997305,\"z\":-2200.994345309726,\"r\":11.467337811678048,\"d\":1.4638354290817641},{\"x\":57.423960548519915,\"z\":-2594.6243283296044,\"r\":12.208058855307623,\"d\":1.5760233079506432},{\"x\":-43.807070340000465,\"z\":-2371.9632860944917,\"r\":13.707303689310223,\"d\":2.055956611778362},{\"x\":82.78221201073853,\"z\":-2033.7436459503651,\"r\":11.842775181510728,\"d\":2.0103293306618717},{\"x\":115.3659435620034,\"z\":-2529.245466329612,\"r\":14.883242848049754,\"d\":2.2936622193588305},{\"x\":-40.75158168860116,\"z\":-2437.621320580054,\"r\":10.03005650931635,\"d\":1.005418619661733},{\"x\":-112.47217352901234,\"z\":-2009.081931031675,\"r\":10.071317619538856,\"d\":1.4638503150587006},{\"x\":119.37507881687856,\"z\":-2765.8227402351113,\"r\":11.47896409219461,\"d\":1.611017539869641},{\"x\":90.64863833114376,\"z\":-2876.4403295881966,\"r\":10.539021465789826,\"d\":1.2105230152648465},{\"x\":-35.49947752165306,\"z\":-2474.262377694582,\"r\":11.923483517860175,\"d\":2.0795264071036526},{\"x\":7.582013088525258,\"z\":-2050.7306290728893,\"r\":10.76929870776479,\"d\":1.4033353316100432},{\"x\":-111.89387897228498,\"z\":-2511.4895675081507,\"r\":14.907297460089039,\"d\":2.215898504666035},{\"x\":113.01386848396155,\"z\":-2403.992697932644,\"r\":10.19184690239183,\"d\":1.7410088827353432},{\"x\":-65.79274281130418,\"z\":-2236.8009560425985,\"r\":13.629474082052411,\"d\":1.730838404692036},{\"x\":-72.2450428912743,\"z\":-2748.437156095661,\"r\":15.63320182387298,\"d\":2.076493921287076},{\"x\":45.03198947773356,\"z\":-2768.5289564556106,\"r\":15.913840698838742,\"d\":1.881260378382639},{\"x\":55.19039276379385,\"z\":-2341.774427455689,\"r\":10.933784380008351,\"d\":1.6874637949032716},{\"x\":-116.92542488750924,\"z\":-2268.987939361144,\"r\":12.478647879736247,\"d\":2.1365245435736857},{\"x\":52.951391498480945,\"z\":-1742.2001973741408,\"r\":12.03683774232223,\"d\":1.3967837816086686},{\"x\":-122.97815860048622,\"z\":-1960.1122596070352,\"r\":17.890204587126494,\"d\":1.922040081516846},{\"x\":-11.788735844065457,\"z\":-2375.749190398888,\"r\":11.336171335664178,\"d\":1.7525503304834547},{\"x\":-40.43235799682543,\"z\":-2168.7684837812185,\"r\":8.747412942084761,\"d\":1.4212867101262732},{\"x\":122.73604099808844,\"z\":-1847.3790782104709,\"r\":6.132564163437013,\"d\":1.0942606177073793},{\"x\":-122.14687656662844,\"z\":-2038.3900535239836,\"r\":5.811668814117809,\"d\":0.8988502275656934},{\"x\":-27.360159454305702,\"z\":-1890.896024452511,\"r\":5.542141754810711,\"d\":0.6244788483724573},{\"x\":31.54092486452413,\"z\":-2337.7592724873775,\"r\":7.093846785862681,\"d\":1.2027493380812793},{\"x\":118.75228213631769,\"z\":-2490.829076820747,\"r\":4.5709208814983135,\"d\":0.5210606570266135},{\"x\":-30.384533121781516,\"z\":-2227.0351133389527,\"r\":5.966463062199457,\"d\":0.9176072088706418},{\"x\":46.47039123268499,\"z\":-2717.0122309721887,\"r\":7.279165133223399,\"d\":1.1400445667348746},{\"x\":-119.92558972027634,\"z\":-2869.863504684458,\"r\":5.206878163011716,\"d\":0.8166939625398026},{\"x\":-39.431272098508515,\"z\":-1758.82101800897,\"r\":5.883927029481865,\"d\":0.868946468299946},{\"x\":24.04601503531842,\"z\":-2664.994244545318,\"r\":5.1352000597863,\"d\":0.5286588602840679},{\"x\":-123.65044042309339,\"z\":-2369.729698239813,\"r\":7.214105221434977,\"d\":0.9699736513343488},{\"x\":121.92669851548473,\"z\":-2567.8759486487716,\"r\":8.6188379359618,\"d\":1.1522718915173003},{\"x\":-11.245517636620875,\"z\":-2436.62215459846,\"r\":8.00364034398412,\"d\":1.0577731130386916},{\"x\":-13.472992421719795,\"z\":-2812.5093100818935,\"r\":7.892706870946176,\"d\":1.0852186260295584},{\"x\":-72.5343093325501,\"z\":-2141.404406884373,\"r\":4.638576230758654,\"d\":0.7434997627980995},{\"x\":-86.27704526914121,\"z\":-2179.0039933809594,\"r\":4.571762805458687,\"d\":0.7077022660576796},{\"x\":-39.94421382244393,\"z\":-2018.1669300461463,\"r\":8.22960008681384,\"d\":1.4451074696081996},{\"x\":84.89191020903635,\"z\":-2271.4630799297647,\"r\":6.788691200596714,\"d\":1.2058794505659693},{\"x\":31.0260425918853,\"z\":-2848.1514499106274,\"r\":9.975672647433562,\"d\":1.7378308384104468},{\"x\":-57.82784744720398,\"z\":-2285.711829254217,\"r\":5.708413468070823,\"d\":0.959014265189636},{\"x\":85.17483269984263,\"z\":-1931.6219165759057,\"r\":5.392556827852422,\"d\":0.9035438169145028},{\"x\":-88.59316770642062,\"z\":-2391.7613457506563,\"r\":4.880729659402185,\"d\":0.706402944524785},{\"x\":69.50469039552871,\"z\":-1715.6942155037977,\"r\":6.355554395279858,\"d\":0.7054788989453282},{\"x\":36.28357773124614,\"z\":-2657.0539250653146,\"r\":5.0463062379624155,\"d\":0.692797098345641},{\"x\":118.63749050240577,\"z\":-2226.21226518377,\"r\":6.5750548256306836,\"d\":0.71815949559817},{\"x\":-74.05346999178329,\"z\":-2525.871924900029,\"r\":5.009404198604493,\"d\":0.6357786270272764},{\"x\":85.39897822562477,\"z\":-2687.318218513501,\"r\":4.891611833909768,\"d\":0.5737148295983112},{\"x\":12.730274934460681,\"z\":-2311.2169709415575,\"r\":5.34452156556921,\"d\":0.8525976626050286},{\"x\":101.66496719696215,\"z\":-2617.5942860392734,\"r\":5.922705037297825,\"d\":0.9703415960650392},{\"x\":-31.98163844117586,\"z\":-1844.2731788257886,\"r\":9.889803886877328,\"d\":1.779561862504719},{\"x\":-117.02233181720916,\"z\":-2117.157799095352,\"r\":5.530653347912417,\"d\":0.6369782033219177},{\"x\":49.55983856624596,\"z\":-2734.974896562538,\"r\":4.863415370972563,\"d\":0.7894728873102713},{\"x\":-116.7223681228538,\"z\":-2347.245024717904,\"r\":4.530159379271062,\"d\":0.4689149871450737},{\"x\":66.98714587635422,\"z\":-2265.0716187483663,\"r\":4.5967214178544555,\"d\":0.4754226429215339},{\"x\":51.41465640779904,\"z\":-2430.1209221776553,\"r\":8.275732629620956,\"d\":1.1619831193502135},{\"x\":110.1467446974107,\"z\":-2167.137949195041,\"r\":8.11001640679497,\"d\":1.1040751908853639},{\"x\":-2.879367955468524,\"z\":-2598.5413784574694,\"r\":6.004822173909501,\"d\":0.7949605997427063},{\"x\":32.650178864235784,\"z\":-2796.384233853166,\"r\":6.574206246970872,\"d\":0.9821735646882417},{\"x\":-92.63684286351125,\"z\":-2881.134924378781,\"r\":5.724314029603345,\"d\":0.666632118993961},{\"x\":106.5180264016615,\"z\":-1936.5432165268396,\"r\":7.288289978039704,\"d\":1.2175664692978936},{\"x\":-86.4005976471745,\"z\":-2503.8777846208277,\"r\":5.132510630228659,\"d\":0.7110323966867017},{\"x\":-92.84395328707672,\"z\":-2655.6286553509262,\"r\":6.020906565489854,\"d\":0.9285749099571278},{\"x\":-41.48443276702159,\"z\":-1794.1705593462304,\"r\":8.26655609321936,\"d\":1.4859016534297045},{\"x\":-28.542422834617298,\"z\":-2353.9681185363243,\"r\":4.9290829941617105,\"d\":0.7534075775349238},{\"x\":69.43051590779666,\"z\":-2366.853766990349,\"r\":5.737796976304204,\"d\":0.6684139110198468},{\"x\":-117.29125675033907,\"z\":-2702.7397435473586,\"r\":6.695360160009111,\"d\":1.0230789266616236},{\"x\":62.328096588630245,\"z\":-2494.5790490055224,\"r\":5.550975991715989,\"d\":0.586544786859029},{\"x\":120.37861102831445,\"z\":-1960.546956892556,\"r\":5.949376058020761,\"d\":0.6103419667305422},{\"x\":5.862258014754445,\"z\":-2081.234908732358,\"r\":7.159083743116858,\"d\":1.1403556709988123},{\"x\":-92.04050319708007,\"z\":-2821.0376954633857,\"r\":7.397149967472991,\"d\":0.9786813972326036},{\"x\":123.87118920039796,\"z\":-1788.057718283744,\"r\":6.442993678737816,\"d\":1.1352809998632538},{\"x\":-58.33355298808746,\"z\":-2551.5659165165894,\"r\":7.415263308659995,\"d\":0.903803840121335},{\"x\":48.722078367617456,\"z\":-1997.665795172449,\"r\":4.815078441812502,\"d\":0.5014743749370766},{\"x\":77.96428030877124,\"z\":-2140.927928860083,\"r\":6.591165507306997,\"d\":1.0450903299694665},{\"x\":-123.99868205098242,\"z\":-1927.3080129760344,\"r\":8.782766239738649,\"d\":0.9577555639435256},{\"x\":68.10703167577549,\"z\":-2865.575104999356,\"r\":8.159579071182433,\"d\":1.2741403668429097},{\"x\":61.42868227843272,\"z\":-2295.9824431184315,\"r\":7.775357650079319,\"d\":0.9530777432088894},{\"x\":45.070739976569854,\"z\":-2203.1797683297023,\"r\":5.720636547498115,\"d\":0.6113749141519875},{\"x\":123.63696157449334,\"z\":-2329.6590110099537,\"r\":6.601478449452687,\"d\":0.8099538300748087},{\"x\":-5.5711238654535435,\"z\":-2574.7920832527207,\"r\":8.008346396364319,\"d\":0.961131580137624},{\"x\":-82.1493607241654,\"z\":-2284.6998034798116,\"r\":5.310373618330578,\"d\":0.6900225397456221},{\"x\":-68.47399346776095,\"z\":-2838.577368701272,\"r\":5.372613450221163,\"d\":0.5647605335258208},{\"x\":93.29184147298562,\"z\":-2130.569738187163,\"r\":5.837926690346187,\"d\":1.048951664851426},{\"x\":99.2692449935679,\"z\":-2487.7201241437065,\"r\":6.7412907153465085,\"d\":0.81632038820056},{\"x\":92.85316308943081,\"z\":-2781.3186518200814,\"r\":5.581964849914583,\"d\":0.9731051597130026},{\"x\":-81.98819702247506,\"z\":-2606.2164155142245,\"r\":6.674207298462356,\"d\":0.9223877239585859},{\"x\":123.72606825119539,\"z\":-1899.1622383999595,\"r\":5.870605615344155,\"d\":0.668863708519888},{\"x\":-104.31757997254903,\"z\":-2810.9010012828785,\"r\":4.824383447865832,\"d\":0.5841858244801067},{\"x\":120.44249302556241,\"z\":-2832.3588277977283,\"r\":6.802147760926836,\"d\":0.8424106755717224},{\"x\":-62.80134436187521,\"z\":-2857.7244743563747,\"r\":4.9805518103108835,\"d\":0.8023651199115311},{\"x\":-68.21769170468215,\"z\":-2182.240238455641,\"r\":8.261732881110994,\"d\":1.2262982654349037},{\"x\":-8.144051050085721,\"z\":-1898.4796666540321,\"r\":5.379352676395019,\"d\":0.674088033477156},{\"x\":41.5222014048166,\"z\":-2405.811170673118,\"r\":5.6810260191163895,\"d\":0.7065969323928878},{\"x\":-83.00345191349261,\"z\":-2546.4784510991317,\"r\":6.076003619202173,\"d\":1.0416153273117217},{\"x\":41.98484007443636,\"z\":-2564.603613398371,\"r\":4.803351989136081,\"d\":0.5830541064494651},{\"x\":109.67793675475289,\"z\":-2425.2202762710335,\"r\":5.630235648607653,\"d\":0.580666285878997},{\"x\":52.62716987880427,\"z\":-2367.200507133127,\"r\":6.3006035706757775,\"d\":0.7314112154528863},{\"x\":25.805463193594647,\"z\":-2512.5345675569147,\"r\":4.814573377774587,\"d\":0.8059023723431618},{\"x\":36.78167848932364,\"z\":-2620.3906620360553,\"r\":5.224387331528193,\"d\":0.751470250499306},{\"x\":60.818907871949506,\"z\":-2083.1229151655807,\"r\":5.023861050552637,\"d\":0.7171401640659333},{\"x\":-9.642126155705867,\"z\":-2134.977174094123,\"r\":5.754459607142701,\"d\":0.952019682594113},{\"x\":77.90523556298893,\"z\":-1737.0052803515791,\"r\":4.6816739202110815,\"d\":0.5683227760452098},{\"x\":-57.36331840818835,\"z\":-2079.973804907272,\"r\":5.398708006473846,\"d\":0.9433742027427358},{\"x\":105.1644555819291,\"z\":-1828.5983400353302,\"r\":6.744496436049638,\"d\":1.1835573581840597},{\"x\":89.22910345585771,\"z\":-1795.67215763495,\"r\":4.816075501511387,\"d\":0.7554671307195105},{\"x\":-95.92243876856055,\"z\":-2491.2921368804805,\"r\":5.055275649882259,\"d\":0.8717099576476249},{\"x\":10.803125753793637,\"z\":-2252.940888696158,\"r\":6.530001908113343,\"d\":0.6706043000059354},{\"x\":-120.10970440242566,\"z\":-2245.711566452537,\"r\":6.170143387750831,\"d\":1.0293107106121329},{\"x\":-6.055534144708972,\"z\":-2218.765788246982,\"r\":7.563299447658435,\"d\":0.8468410362271173},{\"x\":88.64581877203057,\"z\":-2074.127888573986,\"r\":8.154976531554897,\"d\":1.3825928013446571},{\"x\":-24.12974316429569,\"z\":-2106.7141437493838,\"r\":6.185592145712194,\"d\":1.0607856869902208},{\"x\":44.49237601263226,\"z\":-2222.80392064407,\"r\":5.3017814347718595,\"d\":0.5850151348642781},{\"x\":-31.928578638946973,\"z\":-2319.2001322183933,\"r\":5.965667299475562,\"d\":0.9376980404827637},{\"x\":6.046093332160126,\"z\":-2358.7262206317528,\"r\":5.892976055520639,\"d\":0.8900019917913371},{\"x\":-61.35467818263081,\"z\":-2265.107752451424,\"r\":5.419699931149523,\"d\":0.6423468643015235},{\"x\":-43.334094932632,\"z\":-2719.504978205446,\"r\":4.8650708783910845,\"d\":0.5975843680720044},{\"x\":14.88548332469776,\"z\":-2678.7736630462055,\"r\":4.91717408496848,\"d\":0.49552959876536945},{\"x\":-81.4825571728299,\"z\":-1993.6343875608425,\"r\":5.106536122145687,\"d\":0.8308429816761459},{\"x\":116.78801922686259,\"z\":-2043.579973762051,\"r\":6.670670681614373,\"d\":1.0088274123752026},{\"x\":82.09405045495873,\"z\":-2818.3279415343104,\"r\":4.940153331444526,\"d\":0.7127098392064498},{\"x\":-117.21607592914478,\"z\":-1898.3325027440092,\"r\":8.580715193902263,\"d\":1.1182790809937513},{\"x\":26.09084084248792,\"z\":-2013.197190181323,\"r\":5.560669838235821,\"d\":0.8861168744947364},{\"x\":23.114591740264927,\"z\":-2464.733599178708,\"r\":5.321696883240019,\"d\":0.9393048532009162},{\"x\":-114.95372442660071,\"z\":-2142.537858176147,\"r\":6.522053410714312,\"d\":1.1622277951741287},{\"x\":36.13171738381925,\"z\":-2694.192512068748,\"r\":5.943547821043332,\"d\":0.8619959217414669},{\"x\":-86.73135667321051,\"z\":-2196.6195548643204,\"r\":4.528022835924464,\"d\":0.47495187365829633},{\"x\":-28.976166308481197,\"z\":-2637.869506497775,\"r\":6.1889091423565485,\"d\":0.7209248461796587},{\"x\":-88.6377292691084,\"z\":-2221.6581505570452,\"r\":4.771588856737148,\"d\":0.5849748021654213},{\"x\":-80.38622263608329,\"z\":-2480.435051831414,\"r\":9.226755851726285,\"d\":1.4582651939497724},{\"x\":33.53859964453332,\"z\":-2181.4125270165227,\"r\":7.960837863044535,\"d\":1.2835808420865815},{\"x\":-73.13544001547187,\"z\":-2158.9170921163877,\"r\":5.143333838221086,\"d\":0.6399996282878346},{\"x\":32.45411644430445,\"z\":-2638.394914474172,\"r\":5.671000044758599,\"d\":0.6272088389341802},{\"x\":47.0607900315664,\"z\":-1813.651711702663,\"r\":5.722856227099334,\"d\":0.9973840711800258},{\"x\":-75.85614131545071,\"z\":-2327.9337311781023,\"r\":5.754714645773947,\"d\":0.5851100346835593},{\"x\":3.6735004965358513,\"z\":-2755.584088048659,\"r\":5.035118364066786,\"d\":0.6157775080722535},{\"x\":-118.72710759229363,\"z\":-2079.5272851833406,\"r\":8.966524111473452,\"d\":1.4240770278334822},{\"x\":28.493470017008832,\"z\":-2422.770357320623,\"r\":4.680168200279717,\"d\":0.6167959104683678},{\"x\":28.659219316792615,\"z\":-2604.985872661666,\"r\":4.593884788914525,\"d\":0.6805635463465638},{\"x\":33.94515010166492,\"z\":-2249.9133712778284,\"r\":7.847142115556618,\"d\":0.7927824068594179},{\"x\":115.47909188220359,\"z\":-1763.670037497613,\"r\":5.769598384919231,\"d\":0.6301744851234076},{\"x\":-5.318693466804973,\"z\":-2829.958687711608,\"r\":4.706549670113688,\"d\":0.6866171315836846},{\"x\":-122.34422640485758,\"z\":-2616.7460225089685,\"r\":5.276719131940429,\"d\":0.7003909548045546},{\"x\":123.33053720723345,\"z\":-1979.396979475997,\"r\":5.507984567383912,\"d\":0.5821820853307386},{\"x\":120.60079092815778,\"z\":-2383.6914304717125,\"r\":5.021339687884497,\"d\":0.8089539883417948},{\"x\":-18.944073473712336,\"z\":-2762.5500167591445,\"r\":5.767320737072641,\"d\":0.6004256987285258},{\"x\":65.50438134569475,\"z\":-1908.0230500846005,\"r\":4.591568831897688,\"d\":0.7641972697494953},{\"x\":-85.5914702416115,\"z\":-2131.713740008625,\"r\":5.963566188898524,\"d\":1.0157061402420078},{\"x\":12.327351212002128,\"z\":-2653.6378363908007,\"r\":4.6387866138748715,\"d\":0.8096603646017237},{\"x\":-87.81577393386237,\"z\":-2565.215637264605,\"r\":4.881963456240132,\"d\":0.666259710232439},{\"x\":-55.00208441081587,\"z\":-2772.3305548980074,\"r\":8.460396175331143,\"d\":0.953720720567123},{\"x\":69.53286590359224,\"z\":-1787.7194032398872,\"r\":6.981957014837574,\"d\":0.9308759132370373},{\"x\":64.39127533089965,\"z\":-2109.9095043813286,\"r\":4.5103891345300795,\"d\":0.7709991343304554},{\"x\":-64.56407411459536,\"z\":-2797.117677338625,\"r\":6.453977760511862,\"d\":0.7112474660025019},{\"x\":-73.81215400006022,\"z\":-2029.7496709975549,\"r\":8.133053694164127,\"d\":1.1129921452941294},{\"x\":-94.30734123306097,\"z\":-1863.587167644846,\"r\":7.383079068358905,\"d\":1.0866195432261865},{\"x\":-123.27116918206376,\"z\":-1740.019800913333,\"r\":5.836154281104777,\"d\":0.6982888333704784},{\"x\":93.0827610971304,\"z\":-2765.438689113842,\"r\":5.516345033843349,\"d\":0.7178385617168229},{\"x\":36.31814952012678,\"z\":-1933.1632669525352,\"r\":4.52759244068711,\"d\":0.7860742902409926},{\"x\":119.75718241584713,\"z\":-2877.2840726399695,\"r\":7.690211014693241,\"d\":0.8688947151217566},{\"x\":25.596925805251857,\"z\":-2203.8709038572024,\"r\":7.719680693673764,\"d\":1.2028572708372294},{\"x\":-67.31472072155621,\"z\":-1855.5354183809886,\"r\":5.108694534966165,\"d\":0.6246374047360984},{\"x\":-119.28003417509736,\"z\":-1831.9200172094847,\"r\":7.409333612099209,\"d\":0.8957472619492554},{\"x\":-34.255451375045226,\"z\":-1988.065331687594,\"r\":6.85904508591697,\"d\":0.9456203092352667},{\"x\":-10.88657415414832,\"z\":-2536.8529078199367,\"r\":3.5970010117622793,\"d\":0.3627982682552606},{\"x\":-96.17312280603619,\"z\":-2757.4122074322086,\"r\":3.413616891196763,\"d\":0.5669871858695203},{\"x\":-74.72505615967165,\"z\":-1921.136782071243,\"r\":2.873560518913983,\"d\":0.360478739623186},{\"x\":10.039261771572853,\"z\":-1958.5234566949575,\"r\":4.372696525552423,\"d\":0.7321923806347941},{\"x\":22.198424145966413,\"z\":-1877.798737748422,\"r\":3.5975665077974615,\"d\":0.6024710106138828},{\"x\":-82.32068599616774,\"z\":-2102.4349782244763,\"r\":3.720852432166771,\"d\":0.4686822683008899},{\"x\":-14.64830971825188,\"z\":-2235.1853714522686,\"r\":3.573243752188061,\"d\":0.5513204198210365},{\"x\":16.92810846886644,\"z\":-2497.0394724560515,\"r\":2.6310769191003867,\"d\":0.41584182960634614},{\"x\":-89.7305749747758,\"z\":-1935.5435896526292,\"r\":3.8223482751858198,\"d\":0.39271829251969653},{\"x\":-55.38250012331662,\"z\":-1939.5043556344594,\"r\":3.767069729147563,\"d\":0.43416006919655453},{\"x\":21.16542653929804,\"z\":-1809.9748124771438,\"r\":2.202820836786736,\"d\":0.22167295802957748},{\"x\":-89.50620135900803,\"z\":-2145.9335090648424,\"r\":3.565516403364919,\"d\":0.6262713534143721},{\"x\":120.73908793126208,\"z\":-2073.3451870542467,\"r\":2.7124573279832926,\"d\":0.3369797611953174},{\"x\":-55.67255472625712,\"z\":-2690.8101611437614,\"r\":2.5133307636799973,\"d\":0.3664122420759352},{\"x\":72.62400355746433,\"z\":-2426.3566685402034,\"r\":2.5148569064988564,\"d\":0.3689209240245597},{\"x\":-61.67384613198666,\"z\":-1782.779952070891,\"r\":3.9084152656139204,\"d\":0.4475987536514622},{\"x\":-96.45056975171775,\"z\":-2233.018582101797,\"r\":2.5057444921328127,\"d\":0.40230650263607887},{\"x\":112.58665578691813,\"z\":-2669.9705432636106,\"r\":4.115091204762205,\"d\":0.6089873162844959},{\"x\":108.93403685448868,\"z\":-2503.997195510559,\"r\":2.279049110302053,\"d\":0.3826926587278212},{\"x\":76.87314083535688,\"z\":-1878.453117291152,\"r\":4.242994102302175,\"d\":0.542071056811528},{\"x\":74.28667584945836,\"z\":-2349.2663470801976,\"r\":3.1393280911592987,\"d\":0.49072623571978835},{\"x\":39.541503894981105,\"z\":-2821.5939312098153,\"r\":4.006591024028992,\"d\":0.5697608720419826},{\"x\":48.08739929279176,\"z\":-2801.490048519589,\"r\":3.674689020354671,\"d\":0.6305751854110099},{\"x\":11.903111539724506,\"z\":-2437.0379349871614,\"r\":3.5981623485537844,\"d\":0.5088547465506287},{\"x\":90.69159057413103,\"z\":-2000.913709124523,\"r\":2.2995225972754723,\"d\":0.2596391392533525},{\"x\":-55.18246446913817,\"z\":-1828.9106120818085,\"r\":3.5377678141178137,\"d\":0.48454585289620156},{\"x\":23.56814333726564,\"z\":-1857.405486957724,\"r\":3.0801370186122137,\"d\":0.55036542350057},{\"x\":-47.306268623574525,\"z\":-1894.3001481143026,\"r\":4.854732289068086,\"d\":0.778920461530015},{\"x\":48.764850463663976,\"z\":-1870.0374951982128,\"r\":3.1501262261991947,\"d\":0.4483095431432892},{\"x\":-60.422215440657524,\"z\":-2725.3369686427945,\"r\":2.675672399812509,\"d\":0.32551902896618873},{\"x\":46.9530875230937,\"z\":-2035.2978268950774,\"r\":2.32119073162547,\"d\":0.396198718943731},{\"x\":5.124682385822467,\"z\":-1784.9222274421995,\"r\":4.186927630252585,\"d\":0.6790623326553702},{\"x\":-0.3829907048661312,\"z\":-1758.7094126873562,\"r\":3.7435828171411254,\"d\":0.4022001237242686},{\"x\":16.81831073451022,\"z\":-2172.376431259565,\"r\":2.381273791406142,\"d\":0.4085620711077728},{\"x\":122.1791749742087,\"z\":-2787.5324600965855,\"r\":2.534578959360697,\"d\":0.428504765031417},{\"x\":11.388962209745841,\"z\":-2451.9691225338884,\"r\":4.049336054166624,\"d\":0.5823663453481788},{\"x\":29.21386914090479,\"z\":-2829.4642517576835,\"r\":2.8781032486173257,\"d\":0.5160157656237933},{\"x\":47.59235805499705,\"z\":-2549.761932934696,\"r\":3.9752988856322196,\"d\":0.5620741710074343},{\"x\":-75.7404264644486,\"z\":-2874.136946572996,\"r\":2.4081190397853387,\"d\":0.24090541667695747},{\"x\":106.66384833666069,\"z\":-2334.3352264292284,\"r\":2.2938402976415966,\"d\":0.39807031267528203},{\"x\":-87.65941127160634,\"z\":-2450.5925316796734,\"r\":3.7355909911852567,\"d\":0.3967826413470539},{\"x\":-92.35328856046677,\"z\":-1717.9717852498973,\"r\":3.8416661432429575,\"d\":0.6274517878912103},{\"x\":53.292850768174304,\"z\":-2452.0486036987295,\"r\":3.6524510376029005,\"d\":0.37597783703306226},{\"x\":82.39354680512321,\"z\":-2594.465329575275,\"r\":2.449709744862482,\"d\":0.2725806739022881},{\"x\":-8.271398446820896,\"z\":-1813.283660217764,\"r\":4.236807298198801,\"d\":0.6634972277048565},{\"x\":104.35605958275505,\"z\":-1898.4751401980616,\"r\":4.2226851098219,\"d\":0.43937178151047457},{\"x\":40.51003815361358,\"z\":-1916.3571204306663,\"r\":3.723821702931348,\"d\":0.5886090826452762},{\"x\":69.74679487265254,\"z\":-2075.1852097644974,\"r\":2.2895485571278518,\"d\":0.4076697066448448},{\"x\":-104.3746873185385,\"z\":-2377.4284557633355,\"r\":2.564081062266142,\"d\":0.4546197812257063},{\"x\":-70.76089378291368,\"z\":-2667.2526727199934,\"r\":4.422011153029218,\"d\":0.6049518370734271},{\"x\":119.69585467476998,\"z\":-2109.70234135886,\"r\":2.8075102783188677,\"d\":0.44959642071696215},{\"x\":-118.84839827300392,\"z\":-1765.52437916081,\"r\":3.8135838986611628,\"d\":0.4108414571275084},{\"x\":64.58597681716006,\"z\":-2316.707407684098,\"r\":2.45071335951272,\"d\":0.36429357893465936},{\"x\":-63.77767551224806,\"z\":-2534.6234767016003,\"r\":2.549116049839955,\"d\":0.31119571657936496},{\"x\":-1.4801479619066669,\"z\":-1936.647011681084,\"r\":4.181654481730018,\"d\":0.5323364822882998},{\"x\":-14.1397301668663,\"z\":-2639.560594547392,\"r\":4.353872410606757,\"d\":0.515729827254346},{\"x\":-93.04706321965281,\"z\":-2672.231575098248,\"r\":2.450469262496169,\"d\":0.35213832702970754},{\"x\":-61.959273965643014,\"z\":-2133.5189723219746,\"r\":3.3183628404706003,\"d\":0.4822366277009252},{\"x\":-24.699201912856708,\"z\":-1768.11660512077,\"r\":4.5670050877153034,\"d\":0.5179551461722459},{\"x\":-83.32063925016556,\"z\":-2676.775945101675,\"r\":2.303711710103086,\"d\":0.31840233526351197},{\"x\":63.82802903392928,\"z\":-2225.5940667042446,\"r\":3.4411020111502113,\"d\":0.43978354264430947},{\"x\":84.38849994122165,\"z\":-2620.1102105087484,\"r\":3.7220002004059047,\"d\":0.6117720052639749},{\"x\":-22.71981654905123,\"z\":-2175.259401795063,\"r\":2.8232466995921848,\"d\":0.4918640158068364},{\"x\":-57.14395281140531,\"z\":-2163.4941660592494,\"r\":3.605608865702952,\"d\":0.5057232794248606},{\"x\":118.46799778630924,\"z\":-2181.749833022628,\"r\":3.209428185126992,\"d\":0.4940566619089848},{\"x\":-22.105726749949085,\"z\":-2454.7028443494437,\"r\":2.6347413662323205,\"d\":0.37035390490126985},{\"x\":62.38278199372343,\"z\":-2207.540566120393,\"r\":2.5074365082769288,\"d\":0.3959881145580223},{\"x\":98.51908120438893,\"z\":-2256.1017473393586,\"r\":2.3357615096330533,\"d\":0.36743108226629595},{\"x\":-62.03332178002633,\"z\":-2092.026172534164,\"r\":2.6600238257915327,\"d\":0.43463422230453264},{\"x\":69.40835467050562,\"z\":-1893.9829707516074,\"r\":3.012051057244117,\"d\":0.31664692107794956},{\"x\":54.81772394110868,\"z\":-2051.9780662382605,\"r\":3.388341597509102,\"d\":0.5843505901898771},{\"x\":-35.16915284972907,\"z\":-1879.217839708021,\"r\":3.5395458826711095,\"d\":0.42298594037246595},{\"x\":9.561159778104752,\"z\":-2841.4418141690862,\"r\":2.660585835454596,\"d\":0.44443933680816183},{\"x\":13.782817954016451,\"z\":-2340.640569743675,\"r\":4.504387407068123,\"d\":0.7044415938389352},{\"x\":-65.48261574149102,\"z\":-1756.8461382445548,\"r\":4.173750251638483,\"d\":0.6819046291889057},{\"x\":-50.97796995447992,\"z\":-1848.0513801056716,\"r\":2.442769578608875,\"d\":0.42688231729500214},{\"x\":-55.69073927337769,\"z\":-2712.333017438616,\"r\":2.3829223673506705,\"d\":0.3986205344366404},{\"x\":-0.9694003740297461,\"z\":-2263.379962544378,\"r\":3.703028146333981,\"d\":0.5208034069952542},{\"x\":-2.6727858442385326,\"z\":-2300.2473138822425,\"r\":3.0992346592067253,\"d\":0.46179497320700413},{\"x\":-34.028855706969836,\"z\":-1778.691597715295,\"r\":2.566264385199889,\"d\":0.45679654983216855},{\"x\":-47.63801126113758,\"z\":-2187.3191579843915,\"r\":3.0666900958432053,\"d\":0.33318754421352564},{\"x\":-20.741234120680772,\"z\":-1868.0171307651135,\"r\":4.536761955382399,\"d\":0.7594151843418552},{\"x\":37.67838507000795,\"z\":-2234.2539556378533,\"r\":2.762982180238188,\"d\":0.2964196258736395},{\"x\":61.73341756955122,\"z\":-1994.8907498581912,\"r\":4.098969077471735,\"d\":0.41643112653705927},{\"x\":-12.01115442976976,\"z\":-1732.4568334003332,\"r\":3.7477148014879624,\"d\":0.44292599678803957},{\"x\":117.0431807018235,\"z\":-1809.3927618914513,\"r\":4.235662380016488,\"d\":0.6129099815078461},{\"x\":-46.73523012782245,\"z\":-2049.847523485176,\"r\":2.8329162202954152,\"d\":0.4344153062853839},{\"x\":-51.93471328753718,\"z\":-1817.7911064938291,\"r\":3.0293779893468895,\"d\":0.33380347295218654},{\"x\":-59.86594558861677,\"z\":-1961.385147254678,\"r\":3.655347725742813,\"d\":0.3714565777620384},{\"x\":-60.82451940935171,\"z\":-1796.4610708143182,\"r\":3.9897869815647273,\"d\":0.6347269989245596},{\"x\":-83.6799648259212,\"z\":-1726.0350887239258,\"r\":2.387524753457246,\"d\":0.3549074540460557},{\"x\":40.619239792601206,\"z\":-2146.8383540694554,\"r\":3.2973186505393386,\"d\":0.36658748020788046},{\"x\":-112.49849632539514,\"z\":-1916.3696081057828,\"r\":2.9139067578044195,\"d\":0.44840827606067757},{\"x\":10.163729573608833,\"z\":-2096.4506534354923,\"r\":2.290664399645543,\"d\":0.33144534161446687},{\"x\":-16.662621952283587,\"z\":-2686.3288374557333,\"r\":2.8174191507005673,\"d\":0.44513891001986877},{\"x\":-99.85361601403008,\"z\":-2608.4851779203073,\"r\":2.8014113043195374,\"d\":0.5035105497936755},{\"x\":-20.77672846284412,\"z\":-2624.01142161583,\"r\":3.4438138423250093,\"d\":0.5593979158916579},{\"x\":-55.061114619697605,\"z\":-1952.4534234673426,\"r\":2.2579684337890606,\"d\":0.306381693462107},{\"x\":50.81107188807297,\"z\":-1858.9800002161005,\"r\":2.7670256763831915,\"d\":0.49105899993535734},{\"x\":43.9907231277391,\"z\":-1946.2397789900942,\"r\":2.533545181979303,\"d\":0.3096788237223565},{\"x\":104.45384146084203,\"z\":-1856.16264451838,\"r\":3.110756522396453,\"d\":0.356251336384321},{\"x\":57.77972653311659,\"z\":-2070.379447742459,\"r\":2.619224840975951,\"d\":0.284372231200551},{\"x\":33.69097441124748,\"z\":-2674.9646576768246,\"r\":3.9180128087179646,\"d\":0.6185726762266184},{\"x\":83.32759871273569,\"z\":-2605.974030431257,\"r\":4.467547681644026,\"d\":0.7617886858063251},{\"x\":-75.43904342347338,\"z\":-2726.3183401960023,\"r\":2.3081610973745916,\"d\":0.3236107095227474},{\"x\":-43.08280841866805,\"z\":-1922.3810701007155,\"r\":4.22759835968338,\"d\":0.68913838003231},{\"x\":77.28989395839321,\"z\":-2251.304295519172,\"r\":3.1869954511576486,\"d\":0.5683065415329278},{\"x\":7.542977160230805,\"z\":-1826.8804611295336,\"r\":3.622336437603216,\"d\":0.36740762528947213},{\"x\":-8.670319881321035,\"z\":-1948.401255560104,\"r\":2.7768461765828216,\"d\":0.40910507922470946},{\"x\":55.79525250930857,\"z\":-1803.117737883719,\"r\":2.3987222013216094,\"d\":0.3060505636763508},{\"x\":78.67236817672705,\"z\":-2770.139106863032,\"r\":4.146070008298274,\"d\":0.5930370769154016},{\"x\":39.1623676903572,\"z\":-2464.7080468856548,\"r\":2.4487105560275064,\"d\":0.4010353337637141},{\"x\":12.856389792469344,\"z\":-1895.3329889595186,\"r\":3.158182324586246,\"d\":0.3810626039049285},{\"x\":-5.767513960784342,\"z\":-1718.7874622204458,\"r\":2.2257533500570763,\"d\":0.3729817444645891},{\"x\":56.39151142975021,\"z\":-1776.4237596133228,\"r\":3.5833723228756127,\"d\":0.4434124865976328},{\"x\":-115.16027031766922,\"z\":-2881.884031007953,\"r\":3.085140972852615,\"d\":0.48690797826008053},{\"x\":48.09636467322537,\"z\":-2161.1358354181066,\"r\":3.294936473434978,\"d\":0.37523200075555396},{\"x\":21.811422635502083,\"z\":-2354.506601073236,\"r\":4.320116482912734,\"d\":0.520125219696168},{\"x\":34.89262362743031,\"z\":-2033.5998831129646,\"r\":3.6302635174928524,\"d\":0.5485698682152993},{\"x\":-65.83413334873791,\"z\":-1906.7140183236006,\"r\":2.440887081034969,\"d\":0.38891406349954527},{\"x\":69.91379087828275,\"z\":-2328.141578753315,\"r\":4.3476226367140605,\"d\":0.5734681264883906},{\"x\":-38.30514956236621,\"z\":-2653.1245739867118,\"r\":4.215896410541385,\"d\":0.6287258941229544},{\"x\":100.49083588215623,\"z\":-2047.2702953083176,\"r\":2.213302680931339,\"d\":0.24594244986634553},{\"x\":-10.84863755821145,\"z\":-1972.766690796674,\"r\":3.2912048288331697,\"d\":0.45640846830113074},{\"x\":93.49077383129858,\"z\":-1909.0718058161215,\"r\":3.354609224021263,\"d\":0.4202665639008427},{\"x\":88.10016529942962,\"z\":-2420.1205607332126,\"r\":3.5807313548122113,\"d\":0.3784546176501752},{\"x\":11.559143425874908,\"z\":-2604.5824099605134,\"r\":4.11680006229785,\"d\":0.6809870411771269},{\"x\":-33.42903175807206,\"z\":-2767.147388830109,\"r\":2.674014661654381,\"d\":0.3026694135367308},{\"x\":-30.214982770616942,\"z\":-2048.6240926506125,\"r\":3.9982042314725064,\"d\":0.6375688560848348},{\"x\":61.56275625632205,\"z\":-2024.5570642386751,\"r\":4.63259636739161,\"d\":0.7754271682697035},{\"x\":-73.55991930534654,\"z\":-2261.6904009450873,\"r\":2.4353485663497074,\"d\":0.4127980854456091},{\"x\":91.7679361464906,\"z\":-2636.9047999042514,\"r\":3.182730929063334,\"d\":0.49358843073296604},{\"x\":-80.63401368268097,\"z\":-2805.7847410002564,\"r\":3.1893240707414687,\"d\":0.4273343858963133},{\"x\":-1.7537781714740106,\"z\":-2236.8506214200256,\"r\":3.6757133824806454,\"d\":0.569006087584964},{\"x\":-33.65566847506433,\"z\":-2580.1002572877933,\"r\":4.088978078427372,\"d\":0.5293348929527711},{\"x\":-87.84558377279403,\"z\":-2529.0025873243994,\"r\":4.512815107611106,\"d\":0.623098116529367},{\"x\":-103.37358622324126,\"z\":-2719.749876587948,\"r\":3.700694734524006,\"d\":0.39804245631187646},{\"x\":14.281535194504698,\"z\":-1817.1223762959307,\"r\":2.312158557640517,\"d\":0.34683091689044665},{\"x\":-47.29757281680094,\"z\":-2267.6418538469816,\"r\":3.365118224533352,\"d\":0.41795497348826266},{\"x\":122.2935330467983,\"z\":-2095.244308532463,\"r\":3.083891863546265,\"d\":0.4366957121126701},{\"x\":75.9487161560134,\"z\":-2215.0837041829,\"r\":4.037283684542725,\"d\":0.5722912941436815},{\"x\":56.76125426508435,\"z\":-2813.182645705925,\"r\":4.916347346675726,\"d\":0.5205635458253494},{\"x\":83.36343611054335,\"z\":-2338.932990484607,\"r\":2.6519997221916563,\"d\":0.3081843824401863},{\"x\":-53.50117993158064,\"z\":-2031.7982397786789,\"r\":2.6950343670237222,\"d\":0.29737443301734034},{\"x\":-53.93069784889735,\"z\":-2152.142575978838,\"r\":3.091531311739706,\"d\":0.5469212174576671},{\"x\":56.72631756582854,\"z\":-1893.3791437975212,\"r\":3.754115407628868,\"d\":0.587465627377196},{\"x\":12.639341196817725,\"z\":-2118.1451111127426,\"r\":2.792751943997192,\"d\":0.5021411680796378},{\"x\":-9.926904409083093,\"z\":-2355.254783558592,\"r\":4.093257887039418,\"d\":0.5480150706487777},{\"x\":-21.231176611077572,\"z\":-2035.1282212125948,\"r\":2.9486200594717022,\"d\":0.3831400348084518},{\"x\":-109.42235572854382,\"z\":-2764.4883097063885,\"r\":4.886523708136959,\"d\":0.5728822143904824},{\"x\":-96.93094289527035,\"z\":-2074.7064241235707,\"r\":2.6703945146811283,\"d\":0.3406861568762635},{\"x\":-107.20065237827353,\"z\":-2185.8454966153845,\"r\":2.570725616326969,\"d\":0.4485716067732753},{\"x\":115.01259069560871,\"z\":-1858.336320968659,\"r\":2.465384144481892,\"d\":0.3458896196194836},{\"x\":-52.454397412717114,\"z\":-2607.863181159414,\"r\":3.6796437225755874,\"d\":0.6468694773503355},{\"x\":-86.08077232333784,\"z\":-2046.6356374332754,\"r\":2.7046760331120425,\"d\":0.3776667372247286},{\"x\":46.9430815857657,\"z\":-1840.4149737442792,\"r\":3.455939872994086,\"d\":0.6069090799412783},{\"x\":-92.35759554485416,\"z\":-1786.0663073207938,\"r\":3.7140015635335204,\"d\":0.4893121127526564},{\"x\":76.10067539772561,\"z\":-2287.143568886079,\"r\":2.751333207475154,\"d\":0.46063937569458596},{\"x\":19.919246895665395,\"z\":-1776.9132501343142,\"r\":3.0793898480103503,\"d\":0.4555732679927556},{\"x\":-67.83228706463237,\"z\":-2100.6372770141134,\"r\":2.3316669136509884,\"d\":0.25115687905736356},{\"x\":-5.435433676515331,\"z\":-2248.7285363737046,\"r\":3.6032739590902834,\"d\":0.626430424354711},{\"x\":-67.69188507575632,\"z\":-1722.4528464954583,\"r\":2.365889394528173,\"d\":0.36163680085795646},{\"x\":123.19252758732526,\"z\":-1914.2036392557295,\"r\":3.0595442990758874,\"d\":0.4550018254556777},{\"x\":-23.932335215011932,\"z\":-1828.9342201609425,\"r\":3.2093694663797723,\"d\":0.5175090641842461},{\"x\":85.36959319092531,\"z\":-2531.5708856236824,\"r\":2.4601485712281144,\"d\":0.38456670176177277},{\"x\":67.96883739127222,\"z\":-2448.0112657002423,\"r\":3.218481511403823,\"d\":0.5730703015451193},{\"x\":37.88604022766819,\"z\":-2597.1882451772813,\"r\":2.2793130339284318,\"d\":0.24288864653857012},{\"x\":-102.77743232561,\"z\":-2534.2538937430477,\"r\":2.338086860699544,\"d\":0.33142269221343745},{\"x\":121.78611275624033,\"z\":-2435.579116347826,\"r\":2.7041900132491588,\"d\":0.3760544768567859},{\"x\":-92.61134140975133,\"z\":-1775.3810907845389,\"r\":2.427578462439716,\"d\":0.24767208940027824},{\"x\":55.29949790892539,\"z\":-2473.3413349490042,\"r\":2.771588082711439,\"d\":0.3287537334241433},{\"x\":-93.51768575860967,\"z\":-1732.5171737235771,\"r\":3.3319538848356354,\"d\":0.49990783164880004},{\"x\":85.50652649162734,\"z\":-2846.8603813327463,\"r\":2.5702302217390414,\"d\":0.27390311040013493},{\"x\":85.10312276922497,\"z\":-2726.547946790818,\"r\":2.4998969897115386,\"d\":0.34066694487816956},{\"x\":121.46245797267295,\"z\":-2347.084072152887,\"r\":4.860741471876443,\"d\":0.4983509594711608},{\"x\":68.76491809030153,\"z\":-2094.924726468955,\"r\":3.79613775637761,\"d\":0.4279453888919908},{\"x\":-100.15715804091306,\"z\":-2122.0031517471525,\"r\":4.691671293933529,\"d\":0.746524963892681},{\"x\":84.64533468426302,\"z\":-2859.5623016796476,\"r\":2.423478577618017,\"d\":0.36929743100511697},{\"x\":-45.06729237864596,\"z\":-2702.9341556022373,\"r\":3.143678381446656,\"d\":0.5460449466638073},{\"x\":92.94116516889105,\"z\":-2827.0768295390467,\"r\":3.61995624838932,\"d\":0.4998892131553366},{\"x\":-20.364824866708886,\"z\":-2157.827547250874,\"r\":2.974738775178457,\"d\":0.4486545952062595},{\"x\":4.581923008225402,\"z\":-1985.3192793716116,\"r\":2.328951449156967,\"d\":0.36622734960510206},{\"x\":-6.29771893387543,\"z\":-1790.196661494227,\"r\":3.3599560617616655,\"d\":0.421262221792329},{\"x\":118.40180803911039,\"z\":-2611.9830677341934,\"r\":2.4829713778266305,\"d\":0.2487903783704625},{\"x\":21.20149071352796,\"z\":-2755.4603314863634,\"r\":2.649320284873693,\"d\":0.4678841101067034},{\"x\":-42.91592878110386,\"z\":-1814.4172015025863,\"r\":2.200217611760529,\"d\":0.35986286260049666},{\"x\":57.55736003216754,\"z\":-2009.972517716642,\"r\":2.259373337519726,\"d\":0.31484745645136325},{\"x\":-39.74581246559738,\"z\":-2105.5150772032266,\"r\":3.7607800482925136,\"d\":0.38592410182117126},{\"x\":-117.58953227521864,\"z\":-2129.7949989442695,\"r\":2.3507952124628604,\"d\":0.2904716950317712},{\"x\":-96.94236297577376,\"z\":-1946.3535088999836,\"r\":3.1875101163655426,\"d\":0.41979595583869445},{\"x\":-95.95210827369982,\"z\":-2094.255399889713,\"r\":3.0609220630562888,\"d\":0.3359380928766268},{\"x\":-120.70040221486377,\"z\":-2409.265617105411,\"r\":2.538624257782949,\"d\":0.3134588630410844},{\"x\":101.20929504342772,\"z\":-2551.6936915210817,\"r\":2.3008577829137433,\"d\":0.3628535154523566},{\"x\":-91.16175064535807,\"z\":-2728.798894391566,\"r\":3.0983651911734578,\"d\":0.5146091784828074},{\"x\":33.27876237344185,\"z\":-1989.5201687459064,\"r\":3.1784951682691625,\"d\":0.5481093758360154},{\"x\":-46.6015399017801,\"z\":-1837.3428149745253,\"r\":2.3432050429828712,\"d\":0.328271350358971},{\"x\":-47.00712845536276,\"z\":-2813.5738810450603,\"r\":3.203676839316934,\"d\":0.47613298753554145},{\"x\":-42.86988562367809,\"z\":-2622.062271694425,\"r\":2.909132802385502,\"d\":0.43629021330133655},{\"x\":38.68637818407407,\"z\":-1905.5860130532983,\"r\":2.8456180252381134,\"d\":0.4772906042562334},{\"x\":123.73516914855551,\"z\":-2241.314728899347,\"r\":2.3755104676446477,\"d\":0.377922804816551},{\"x\":79.99662040615269,\"z\":-1969.4016344226457,\"r\":4.0380925239830265,\"d\":0.4711308743699428},{\"x\":19.846075871179323,\"z\":-2028.8575579592634,\"r\":3.2706957084463673,\"d\":0.46293294732518975},{\"x\":83.84236706332817,\"z\":-2058.5316158463697,\"r\":2.4930755628553687,\"d\":0.37103328010850295},{\"x\":0.7257987658532716,\"z\":-80.20015800884258,\"r\":5.584958769461506,\"d\":0.7260446400299958},{\"x\":0.3125353375968185,\"z\":-906.9328549588187,\"r\":3.5893001556726194,\"d\":0.46660902023744055},{\"x\":1.4743281215124369,\"z\":-1459.1629353470291,\"r\":1.9365505334364634,\"d\":0.25175156934674026},{\"x\":2.286473485788974,\"z\":-1813.3743622846953,\"r\":2.306941277651476,\"d\":0.2999023660946919},{\"x\":0.07228494042374223,\"z\":-2681.6770769699933,\"r\":5.244826752499941,\"d\":0.6818274778249924},{\"x\":4.109723329776881,\"z\":-1748.1931755115993,\"r\":4.078204820523033,\"d\":0.5301666266679943},{\"x\":1.6449937522598597,\"z\":-2124.948701999553,\"r\":5.006062057246714,\"d\":0.6507880674420728},{\"x\":24.25969978151707,\"z\":-57.6687645985545,\"r\":4.185865538587217,\"d\":0.5441625200163382},{\"x\":21.062501446805438,\"z\":-1533.0421909598301,\"r\":1.9733816706198781,\"d\":0.25653961718058416},{\"x\":21.82299337344285,\"z\":-1574.696117786521,\"r\":1.9338177785843902,\"d\":0.2513963112159707},{\"x\":23.154034913858286,\"z\":-1756.0848643362037,\"r\":2.4663500175639825,\"d\":0.32062550228331776},{\"x\":20.824038882898346,\"z\":-2328.8627196866328,\"r\":2.748631232552893,\"d\":0.3573220602318761},{\"x\":30.83322493160098,\"z\":-720.358122826536,\"r\":2.137268654791355,\"d\":0.2778449251228762},{\"x\":31.32546346955387,\"z\":-1746.5681285754658,\"r\":3.053152702218206,\"d\":0.3969098512883668},{\"x\":32.13864763689722,\"z\":-1859.8605541662,\"r\":2.1216201673736608,\"d\":0.2758106217585759},{\"x\":32.956027822672624,\"z\":-2097.797011813954,\"r\":1.9926132800023382,\"d\":0.259039726400304},{\"x\":-47.73014982599483,\"z\":-1555.5644139199803,\"r\":2.4247130905001106,\"d\":0.31521270176501437},{\"x\":-47.048847905712705,\"z\":-1614.6584986139735,\"r\":2.342210235505705,\"d\":0.3044873306157416},{\"x\":-47.146482740516404,\"z\":-1703.6595261268155,\"r\":2.1003377614057333,\"d\":0.27304390898274533},{\"x\":-47.628510833176904,\"z\":-1964.7988273893518,\"r\":2.8224629767114378,\"d\":0.3669201869724869},{\"x\":-47.1577862040893,\"z\":-1997.073442712197,\"r\":4.013523148733058,\"d\":0.5217580093352976},{\"x\":-48.19549914746635,\"z\":-2061.1929801937094,\"r\":3.2296823557509233,\"d\":0.41985870624762006},{\"x\":-46.764315329814316,\"z\":-2225.388559185925,\"r\":4.450180633486011,\"d\":0.5785234823531814},{\"x\":15.081111268380713,\"z\":-197.1727448657067,\"r\":2.265088338590061,\"d\":0.2944614840167079},{\"x\":14.216363758601098,\"z\":-681.2687685832168,\"r\":2.6779810717871038,\"d\":0.3481375393323235},{\"x\":13.235727196742513,\"z\":-1144.7476124248064,\"r\":2.363694614335107,\"d\":0.3072802998635639},{\"x\":14.517736795675473,\"z\":-1987.234103391491,\"r\":3.1352508413512536,\"d\":0.407582609375663},{\"x\":13.85045247400704,\"z\":-2163.6162356383825,\"r\":2.7987198295018088,\"d\":0.3638335778352352},{\"x\":14.631033977956909,\"z\":-2487.585164009159,\"r\":2.803163261248523,\"d\":0.36441122396230796},{\"x\":-113.45634585549865,\"z\":-674.4752156584385,\"r\":2.2150589367142293,\"d\":0.2879576617728498},{\"x\":-113.53251992136481,\"z\":-1705.280846494279,\"r\":3.552545906277965,\"d\":0.4618309678161355},{\"x\":-86.71003974739565,\"z\":-944.0920642194715,\"r\":3.169777887016296,\"d\":0.4120711253121185},{\"x\":-87.97212127561916,\"z\":-1369.2692895603916,\"r\":1.9048882326796206,\"d\":0.2476354702483507},{\"x\":-87.42571273590437,\"z\":-1493.8316783144262,\"r\":3.716076965499172,\"d\":0.48309000551489234},{\"x\":-89.14287693267529,\"z\":-1796.2532315688404,\"r\":2.624698291552538,\"d\":0.34121077790182996},{\"x\":-87.64506694966477,\"z\":-1972.714017872465,\"r\":2.8504765717543052,\"d\":0.3705619543280597},{\"x\":-86.65386739121926,\"z\":-2298.174372733083,\"r\":2.8538777080686333,\"d\":0.3710041020489223},{\"x\":8.880325667645574,\"z\":-544.7918809979051,\"r\":2.706570266579285,\"d\":0.35185413465530707},{\"x\":9.444717772347861,\"z\":-1756.3579588254806,\"r\":1.963738743588003,\"d\":0.2552860366664404},{\"x\":-110.01158527033664,\"z\":-181.4506055174869,\"r\":3.6733897736797236,\"d\":0.4775406705783641},{\"x\":-108.73696912039796,\"z\":-1627.5594495998957,\"r\":2.60344184271709,\"d\":0.3384474395532217},{\"x\":-110.0135147880275,\"z\":-1780.2717556659586,\"r\":2.101133523002778,\"d\":0.27314735799036116},{\"x\":-108.64440826752111,\"z\":-2873.3031541976957,\"r\":2.8433255996007505,\"d\":0.3696323279480976},{\"x\":13.778669324658448,\"z\":-2521.8719673245864,\"r\":4.361250989258043,\"d\":0.5669626286035455},{\"x\":71.39467674207886,\"z\":-15.396006575512509,\"r\":2.0658901416611157,\"d\":0.26856571841594507},{\"x\":72.95386369007927,\"z\":-257.7837017854964,\"r\":1.9071880140232618,\"d\":0.24793444182302404},{\"x\":72.28481558934294,\"z\":-1954.14137632464,\"r\":3.4117446161940523,\"d\":0.4435268001052268},{\"x\":71.80766285898434,\"z\":-2279.828582914734,\"r\":1.9060604657920148,\"d\":0.24778786055296192},{\"x\":18.85114436071765,\"z\":-101.34432561234642,\"r\":2.2426115412825283,\"d\":0.2915395003667287},{\"x\":18.442381401144313,\"z\":-1731.4313413754155,\"r\":2.982489379241632,\"d\":0.3877236193014122},{\"x\":20.4040555892124,\"z\":-1848.6439462980431,\"r\":2.245286019604442,\"d\":0.2918871825485775},{\"x\":20.84177375079752,\"z\":-1938.505825057137,\"r\":3.139032611481692,\"d\":0.40807423949262},{\"x\":19.27700980003962,\"z\":-2888.687411363435,\"r\":2.4130458492081734,\"d\":0.31369596039706255},{\"x\":-29.904220506459758,\"z\":-658.9665120202243,\"r\":2.384955762798725,\"d\":0.3100442491638342},{\"x\":-30.124031092495706,\"z\":-1522.915972928878,\"r\":2.4597563987281252,\"d\":0.3197683318346563},{\"x\":-27.921607588398167,\"z\":-1715.5548255296328,\"r\":3.8913911926294875,\"d\":0.5058808550418334},{\"x\":-4.834405072723404,\"z\":-614.2454326782181,\"r\":2.6978826099219018,\"d\":0.35072473928984726},{\"x\":-3.976772009342037,\"z\":-835.8950281950141,\"r\":1.9607051255713706,\"d\":0.2548916663242782},{\"x\":-3.4481367958320623,\"z\":-1704.558529888343,\"r\":2.056641536208689,\"d\":0.2673633997071296},{\"x\":-3.765198509358651,\"z\":-2063.999719764806,\"r\":2.028614665615665,\"d\":0.26371990653003646},{\"x\":-2.5571677475299537,\"z\":-2147.3481392421304,\"r\":3.0053666903804466,\"d\":0.3906976697494581},{\"x\":44.646151676942964,\"z\":-313.551337110891,\"r\":3.510659196471262,\"d\":0.45638569554126407},{\"x\":42.21784050313133,\"z\":-927.3409354195824,\"r\":4.3923798955671725,\"d\":0.5710093864237324},{\"x\":43.21263599985067,\"z\":-1710.8501931356452,\"r\":3.9508888790990344,\"d\":0.5136155542828745},{\"x\":43.87832013419941,\"z\":-2008.3132957694766,\"r\":2.6412103942436977,\"d\":0.3433573512516807},{\"x\":46.89769798834163,\"z\":-2118.4908453184976,\"r\":4.862027088715681,\"d\":0.6320635215330386},{\"x\":43.79642696670944,\"z\":-2393.2300769093167,\"r\":2.542086579175499,\"d\":0.3304712552928149},{\"x\":44.761501625391126,\"z\":-2608.649196881346,\"r\":2.5584825247525855,\"d\":0.33260272821783615},{\"x\":44.79776689301128,\"z\":-2859.414639999288,\"r\":3.4087867100285747,\"d\":0.4431422723037147},{\"x\":-72.51202793969561,\"z\":-440.940107215094,\"r\":3.4776196306063554,\"d\":0.4520905519788262},{\"x\":-74.83183554287974,\"z\":-1716.2245143497125,\"r\":2.6851349280152537,\"d\":0.349067540641983},{\"x\":-72.73048209257732,\"z\":-2296.6949437312487,\"r\":4.540952904975333,\"d\":0.5903238776467933},{\"x\":89.40144657849437,\"z\":-721.8822908196983,\"r\":2.4469342164905274,\"d\":0.31810144814376856},{\"x\":87.29494576800151,\"z\":-1564.5969373703153,\"r\":2.8839752816179827,\"d\":0.3749167866103378},{\"x\":89.05056085765258,\"z\":-1744.3705769002838,\"r\":4.918348433676654,\"d\":0.639385296377965},{\"x\":87.5584977577354,\"z\":-1865.5270360688442,\"r\":3.210318585416071,\"d\":0.41734141610408926},{\"x\":88.43173890920922,\"z\":-1976.373841544525,\"r\":2.91739735958353,\"d\":0.3792616567458589},{\"x\":89.4090277513449,\"z\":-2170.4596426172507,\"r\":2.3565358131431084,\"d\":0.3063496557086041},{\"x\":86.60126926286159,\"z\":-2836.983359927939,\"r\":2.8333667793196913,\"d\":0.36833768131155986},{\"x\":73.49309436072546,\"z\":-1036.27162264639,\"r\":3.0245616998728675,\"d\":0.3931930209834728},{\"x\":73.0384456912351,\"z\":-2226.342188042161,\"r\":2.1101237061344484,\"d\":0.2743160817974783},{\"x\":-68.2694804141399,\"z\":-260.8704486505084,\"r\":2.4868388703847213,\"d\":0.32328905315001377},{\"x\":-68.90216901620549,\"z\":-795.2249592576328,\"r\":2.2454467244169742,\"d\":0.29190807417420667},{\"x\":-67.72507589155248,\"z\":-962.8514347677055,\"r\":2.2478837896510266,\"d\":0.2922248926546335},{\"x\":-67.66121103652632,\"z\":-1381.925873651442,\"r\":2.306037901214105,\"d\":0.29978492715783367},{\"x\":-69.22672752901542,\"z\":-1805.7605435925443,\"r\":3.6140399109969197,\"d\":0.4698251884295996},{\"x\":-68.78051428782716,\"z\":-1986.7518832050635,\"r\":4.579778894867912,\"d\":0.5953712563328286},{\"x\":-66.85268403765743,\"z\":-2059.5516338055486,\"r\":1.9977267167554589,\"d\":0.25970447317820966},{\"x\":-66.65082362379118,\"z\":-2122.7101612266893,\"r\":2.5760755520736525,\"d\":0.3348898217695748},{\"x\":-69.18547377635089,\"z\":-2277.5192386452545,\"r\":2.4844728444409903,\"d\":0.3229814697773287},{\"x\":-68.58744513652323,\"z\":-2879.217120607587,\"r\":2.3319772419865163,\"d\":0.3031570414582471},{\"x\":-96.59128624480981,\"z\":-26.855976346907,\"r\":3.1771452971302745,\"d\":0.4130288886269357},{\"x\":-97.409629770585,\"z\":-750.5709883380164,\"r\":4.1915827546772455,\"d\":0.544905758108042},{\"x\":-97.03118051060444,\"z\":-1673.2875260492378,\"r\":2.1313596784801856,\"d\":0.2770767582024241},{\"x\":-97.23118631632389,\"z\":-1804.9542601316991,\"r\":2.1587973143901507,\"d\":0.2806436508707196},{\"x\":-98.17041801836294,\"z\":-2183.50111374841,\"r\":2.649632801103008,\"d\":0.34445226414339103},{\"x\":-99.14110119330574,\"z\":-2560.867439029828,\"r\":3.3509365853296242,\"d\":0.43562175609285114},{\"x\":-97.48592931554188,\"z\":-2740.0662756493,\"r\":2.1125455631321923,\"d\":0.274630923207185},{\"x\":-98.79635261628827,\"z\":-2868.6614636776267,\"r\":2.258814033346449,\"d\":0.29364582433503833},{\"x\":-57.49623559314003,\"z\":-337.395629260218,\"r\":2.0895920892247064,\"d\":0.27164697159921186},{\"x\":-56.86333490038238,\"z\":-1016.4706162188653,\"r\":2.734759904352018,\"d\":0.3555187875657624},{\"x\":-59.219205126351945,\"z\":-1305.4255681896204,\"r\":2.6328401867651947,\"d\":0.3422692242794753},{\"x\":-58.20720308090474,\"z\":-1719.497998415186,\"r\":1.9526673582554637,\"d\":0.25384675657321026},{\"x\":-58.94086447600586,\"z\":-2119.140051305268,\"r\":2.0916807455619204,\"d\":0.27191849692304965},{\"x\":-58.14660200798313,\"z\":-2353.045348012861,\"r\":2.0470967618573606,\"d\":0.26612257904145686},{\"x\":-60.53601705874835,\"z\":-2680.3783109405913,\"r\":5.368196292595141,\"d\":0.6978655180373684},{\"x\":6.241757558981015,\"z\":-387.54249153954737,\"r\":2.0337677071895044,\"d\":0.26438980193463557},{\"x\":-24.070669657241506,\"z\":-850.9201712546228,\"r\":2.6907230381616065,\"d\":0.3497939949610089},{\"x\":-22.71531429336311,\"z\":-1729.4087151147592,\"r\":2.515061109646834,\"d\":0.3269579442540884},{\"x\":-24.30678860651443,\"z\":-1972.094175526122,\"r\":2.564959202290236,\"d\":0.3334446962977307},{\"x\":-25.467387046062203,\"z\":-2342.4853491139174,\"r\":2.538714092914481,\"d\":0.33003283207888257},{\"x\":-22.75680967297632,\"z\":-2777.0675529160735,\"r\":2.518263157010175,\"d\":0.32737421041132275},{\"x\":-24.029143690456696,\"z\":-2885.8018699329336,\"r\":2.2107438424740167,\"d\":0.28739669952162217},{\"x\":-23.52425846017642,\"z\":-1925.2991701078709,\"r\":2.879742780483047,\"d\":0.3743665614627961},{\"x\":-21.268720424709795,\"z\":-2311.122822635749,\"r\":2.8594207321002485,\"d\":0.3717246951730323},{\"x\":-61.49652009037825,\"z\":-1743.1073487106228,\"r\":3.4080018427622587,\"d\":0.44304023955909366},{\"x\":-61.32988981904779,\"z\":-1812.4649572704604,\"r\":2.79362877208146,\"d\":0.3631717403705898},{\"x\":-61.41890576217123,\"z\":-2888.879405077824,\"r\":2.6829724919372007,\"d\":0.3487864239518361},{\"x\":56.8447664476185,\"z\":-379.36508116737673,\"r\":3.3028384849175056,\"d\":0.4293690030392758},{\"x\":57.55381981357659,\"z\":-1337.0980085582967,\"r\":3.0557572916740545,\"d\":0.3972484479176271},{\"x\":59.012589001261624,\"z\":-1708.935647021203,\"r\":2.4062601051225116,\"d\":0.31281381366592653},{\"x\":57.94778477659066,\"z\":-1823.2851778464717,\"r\":3.903339302283432,\"d\":0.5074341092968462},{\"x\":59.10568025911273,\"z\":-2724.591386723906,\"r\":2.5979445345060204,\"d\":0.33773278948578267},{\"x\":58.546337685990224,\"z\":-2884.5443315711345,\"r\":5.213726421024342,\"d\":0.6777844347331645},{\"x\":-62.191368704252724,\"z\":-278.60436863641365,\"r\":3.0383799897867787,\"d\":0.3949893986722812},{\"x\":-64.35119175895093,\"z\":-324.5624039570406,\"r\":2.9303118483343917,\"d\":0.38094054028347096},{\"x\":-65.17333314973229,\"z\":-970.685579101683,\"r\":2.1479752631755407,\"d\":0.2792367842128203},{\"x\":-64.19285756544355,\"z\":-1072.2861605672372,\"r\":2.480691130203577,\"d\":0.32248984692646504},{\"x\":-65.2902035799278,\"z\":-1942.0603106871165,\"r\":2.4679469633970763,\"d\":0.32083310524161995},{\"x\":-66.3429837151254,\"z\":-2340.5115227076953,\"r\":5.310696317888519,\"d\":0.6903905213255075},{\"x\":78.65838254584125,\"z\":-592.9237388540874,\"r\":1.9242510132826771,\"d\":0.250152631726748},{\"x\":78.89924488578362,\"z\":-1762.8489060006123,\"r\":2.253136505296184,\"d\":0.2929077456885039},{\"x\":78.17647856886275,\"z\":-1944.819421049798,\"r\":1.928041724101405,\"d\":0.25064542413318264},{\"x\":76.91626191903397,\"z\":-2084.958124230653,\"r\":2.319628243299203,\"d\":0.3015516716288964},{\"x\":79.2999354946175,\"z\":-2583.2722031372705,\"r\":3.447186958831719,\"d\":0.44813430464812354},{\"x\":78.21763619202315,\"z\":-2889.2883504873766,\"r\":2.345708293219658,\"d\":0.30494207811855556},{\"x\":17.777752983054786,\"z\":-1214.5531057240585,\"r\":2.6813451274829116,\"d\":0.34857486657277853},{\"x\":16.43283516351458,\"z\":-1869.2964923252143,\"r\":2.685434669372608,\"d\":0.34910650701843904},{\"x\":17.917658613964754,\"z\":-1972.6072167110094,\"r\":1.9313379130868769,\"d\":0.251073928701294},{\"x\":19.299065960251998,\"z\":-2091.1827986002286,\"r\":3.16203717680364,\"d\":0.4110648329844732},{\"x\":18.188974138014434,\"z\":-2426.871861891171,\"r\":2.650937749168497,\"d\":0.3446219073919046},{\"x\":17.0193839327362,\"z\":-2836.0809810108985,\"r\":2.4580672837369852,\"d\":0.3195487468858081},{\"x\":96.2137709740028,\"z\":-21.51036191497827,\"r\":2.7772805948756316,\"d\":0.3610464773338321},{\"x\":97.21461323488954,\"z\":-944.2339183940146,\"r\":2.2968501367648564,\"d\":0.29859051777943135},{\"x\":95.14809192094938,\"z\":-1231.8267058250951,\"r\":2.098695679510946,\"d\":0.27283043833642295},{\"x\":97.25734973380342,\"z\":-1414.6074567962678,\"r\":2.1800662855906916,\"d\":0.28340861712678994},{\"x\":96.77905850983679,\"z\":-1497.7731848800754,\"r\":2.4237714572675095,\"d\":0.31509028944477624},{\"x\":96.14713949092871,\"z\":-1992.426762600293,\"r\":2.4088756251140757,\"d\":0.3131538312648299},{\"x\":97.36254283169119,\"z\":-2566.9601224469634,\"r\":2.621046351513659,\"d\":0.34073602569677564},{\"x\":95.5310417347396,\"z\":-2713.9935454169204,\"r\":2.07513137379926,\"d\":0.2697670785939038},{\"x\":69.51867583058005,\"z\":-528.9065457253538,\"r\":1.9708377543736273,\"d\":0.25620890806857155},{\"x\":70.93126864482072,\"z\":-1010.3246734651877,\"r\":2.0506233614784968,\"d\":0.2665810369922046},{\"x\":72.40745671820562,\"z\":-1770.9744411867564,\"r\":4.488058307008229,\"d\":0.5834475799110698},{\"x\":69.57947499594555,\"z\":-2152.642279206202,\"r\":3.1262265174525283,\"d\":0.4064094472688287},{\"x\":28.91515594396574,\"z\":-1715.2068042228361,\"r\":2.09254995382314,\"d\":0.2720314939970082},{\"x\":28.56332117905024,\"z\":-1901.0727367691331,\"r\":1.9528054931039962,\"d\":0.2538647141035195},{\"x\":-43.37155940367394,\"z\":-1008.0384854333464,\"r\":5.290009107092343,\"d\":0.6877011839220046},{\"x\":-42.43306607568576,\"z\":-1320.2942536520559,\"r\":2.9835229015607645,\"d\":0.3878579772028994},{\"x\":-40.08281441485242,\"z\":-1909.1423138430619,\"r\":5.310170139196373,\"d\":0.6903221180955285},{\"x\":-41.55339249237789,\"z\":-2276.6094838041727,\"r\":2.0638888742110533,\"d\":0.2683055536474369},{\"x\":-40.92062137267276,\"z\":-2570.4320992102084,\"r\":2.4379596541614688,\"d\":0.31693475504099095},{\"x\":109.71051327765042,\"z\":-466.10781306537626,\"r\":3.515690093335544,\"d\":0.4570397121336207},{\"x\":107.4713950865887,\"z\":-1132.0488508681626,\"r\":4.640541748703111,\"d\":0.6032704273314045},{\"x\":110.81222474954616,\"z\":-1784.2268272494855,\"r\":2.545759396404191,\"d\":0.33094872153254484},{\"x\":109.17268662017074,\"z\":-2033.7967433218585,\"r\":1.932734529121767,\"d\":0.2512554887858297},{\"x\":-116.99297557993167,\"z\":-152.1999361908796,\"r\":3.261921476618964,\"d\":0.4240497919604653},{\"x\":-116.81146350370216,\"z\":-682.8060580002441,\"r\":2.0874805500743996,\"d\":0.271372471509672},{\"x\":-115.57518881192274,\"z\":-1541.952246231967,\"r\":2.063219744904197,\"d\":0.26821856683754564},{\"x\":-16.045836213864764,\"z\":-1535.779926543736,\"r\":2.906075022352554,\"d\":0.37778975290583205},{\"x\":-16.762162355791702,\"z\":-1905.528949632765,\"r\":1.9200365070427585,\"d\":0.24960474591555862},{\"x\":-16.004895149850626,\"z\":-2147.237165551002,\"r\":2.555759775774749,\"d\":0.33224877085071736},{\"x\":86.63474277451009,\"z\":-1582.56732802756,\"r\":2.7862384619031784,\"d\":0.3622110000474132},{\"x\":85.78427107932521,\"z\":-1714.6802853040333,\"r\":3.16837616367932,\"d\":0.4118889012783116},{\"x\":87.10754850101547,\"z\":-2118.789909826511,\"r\":3.295258546233173,\"d\":0.42838361101031247},{\"x\":84.87138938370155,\"z\":-2210.0668011776665,\"r\":2.3536758708505943,\"d\":0.30597786321057724},{\"x\":99.10902297048125,\"z\":-527.1683821755837,\"r\":1.9205548121720275,\"d\":0.2496721255823636},{\"x\":98.32465655875122,\"z\":-1347.8939099553413,\"r\":2.67945921939507,\"d\":0.34832969852135914},{\"x\":97.51400400427728,\"z\":-1769.8951620268087,\"r\":2.2320411566150775,\"d\":0.2901653503599601},{\"x\":97.52763252756316,\"z\":-1886.2248630165402,\"r\":3.014983632246401,\"d\":0.39194787219203214},{\"x\":96.90179943084402,\"z\":-2544.287223148273,\"r\":2.2634404353286253,\"d\":0.2942472565927213},{\"x\":95.17180132497204,\"z\":-2750.1405487723487,\"r\":5.011095356676016,\"d\":0.651442396367882},{\"x\":-104.87125647474453,\"z\":-160.02860358177205,\"r\":2.621957316547415,\"d\":0.340854451151164},{\"x\":-105.64269631588363,\"z\":-640.4102681202602,\"r\":3.6824423576992453,\"d\":0.4787175065009019},{\"x\":-105.23846440366506,\"z\":-833.994158564264,\"r\":3.0138164059373995,\"d\":0.3917961327718619},{\"x\":-105.43457340234195,\"z\":-1845.5541284033584,\"r\":1.9418433002700757,\"d\":0.25243962903510986},{\"x\":-105.9549961406192,\"z\":-2109.649278981751,\"r\":3.2421905173125065,\"d\":0.42148476725062584},{\"x\":-105.03510616676091,\"z\":-2883.169842499981,\"r\":2.6679486875788587,\"d\":0.34683332938525163},{\"x\":-79.53210985671952,\"z\":-670.1110345639036,\"r\":2.4270463855704474,\"d\":0.3155160301241582},{\"x\":-81.60718521487674,\"z\":-909.1206711604731,\"r\":2.6851005911771337,\"d\":0.3490630768530274},{\"x\":-79.9028304601977,\"z\":-2115.475159244944,\"r\":2.4447859407321912,\"d\":0.3178221722951849},{\"x\":-79.24268326285483,\"z\":-2438.090305464134,\"r\":2.148909515763995,\"d\":0.27935823704931934},{\"x\":-78.99103715412022,\"z\":-2884.446766307811,\"r\":3.192416798958252,\"d\":0.4150141838645728},{\"x\":-7.166766228882405,\"z\":-689.184167885961,\"r\":2.0323913945254684,\"d\":0.2642108812883109},{\"x\":-6.889394286665329,\"z\":-820.6911881584276,\"r\":1.9039895958499924,\"d\":0.247518647460499},{\"x\":-5.444971634274335,\"z\":-1985.172203209998,\"r\":3.5012365970656485,\"d\":0.4551607576185343},{\"x\":-6.764660128411684,\"z\":-2091.802655657067,\"r\":3.197463214113215,\"d\":0.41567021783471797},{\"x\":-7.043130361355752,\"z\":-2272.50590135937,\"r\":2.998649493640448,\"d\":0.38982443417325824},{\"x\":-31.08457318257894,\"z\":-736.8765519475074,\"r\":2.525458421306091,\"d\":0.3283095947697918},{\"x\":-30.243999937949383,\"z\":-1426.0807238339428,\"r\":3.6598489327475043,\"d\":0.4757803612571756},{\"x\":-34.698481483599494,\"z\":-1702.072025378612,\"r\":5.360180086157514,\"d\":0.6968234112004769},{\"x\":62.70108942482661,\"z\":-2440.1446925174755,\"r\":2.522342534547361,\"d\":0.32790452949115695},{\"x\":28.837824582819913,\"z\":-108.18656550820049,\"r\":1.9441815226292862,\"d\":0.25274359794180723},{\"x\":30.905012076603704,\"z\":-1868.7427293834157,\"r\":2.4102005291197077,\"d\":0.313326068785562},{\"x\":31.622461799110702,\"z\":-2714.272804727137,\"r\":3.263864648331377,\"d\":0.424302404283079},{\"x\":-12.501205668109865,\"z\":-1936.8511727683315,\"r\":2.2200315619515405,\"d\":0.28860410305370027},{\"x\":-11.843394586581894,\"z\":-2306.310345450455,\"r\":3.175462955500769,\"d\":0.4128101842151},{\"x\":101.71927600301213,\"z\":-55.00188222755211,\"r\":3.430529351253565,\"d\":0.4459688156629634},{\"x\":99.50729575606616,\"z\":-1265.761831265414,\"r\":1.992328930542789,\"d\":0.2590027609705626},{\"x\":99.58875215684465,\"z\":-1404.8298285041262,\"r\":2.7400711182304875,\"d\":0.3562092453699634},{\"x\":99.95368880244907,\"z\":-1782.3050666954123,\"r\":2.471881716447855,\"d\":0.32134462313822115},{\"x\":100.87689560489841,\"z\":-2154.48447136573,\"r\":3.6581508206832156,\"d\":0.475559606688818},{\"x\":105.42597417777989,\"z\":-965.0427163576129,\"r\":1.9166659717783063,\"d\":0.24916657633117983},{\"x\":107.99631955753162,\"z\":-2071.1050331904917,\"r\":5.378286524139234,\"d\":0.6991772481381004},{\"x\":104.67593539838178,\"z\":-2475.8979368888645,\"r\":2.617565541668106,\"d\":0.3402835204168538},{\"x\":-39.003605887251695,\"z\":-1454.9155644355087,\"r\":2.1711404335036115,\"d\":0.2822482563554695},{\"x\":-85.97947867107587,\"z\":-90.33359458057718,\"r\":3.3554707350888786,\"d\":0.43621119556155424},{\"x\":-83.18862921932134,\"z\":-1752.9877729027867,\"r\":2.2604904528314216,\"d\":0.2938637588680848},{\"x\":-85.59022341691501,\"z\":-1883.5214011261123,\"r\":3.1838844168942892,\"d\":0.4139049741962576},{\"x\":-82.56160369161216,\"z\":-2621.7270332056505,\"r\":2.8654006692002736,\"d\":0.3725020869960356},{\"x\":101.60462152262093,\"z\":-995.9803157070734,\"r\":4.097935988444966,\"d\":0.5327316784978456},{\"x\":103.29788984300704,\"z\":-1077.612743411397,\"r\":2.1911133407098813,\"d\":0.2848447342922846},{\"x\":103.63149215371482,\"z\":-1235.7319262590286,\"r\":2.9169641329325233,\"d\":0.37920533728122807},{\"x\":101.33507528669249,\"z\":-1422.5125658176041,\"r\":2.0062485694956167,\"d\":0.26081231403443017},{\"x\":104.4117083178292,\"z\":-1753.299866263606,\"r\":4.1398097335867226,\"d\":0.5381752653662739},{\"x\":-93.41560688223272,\"z\":-443.6977281896538,\"r\":2.378505331722812,\"d\":0.30920569312396556},{\"x\":-94.06729381776148,\"z\":-511.05785081656677,\"r\":3.4639449724314226,\"d\":0.45031284641608493},{\"x\":-91.9941115818572,\"z\":-643.5394267083055,\"r\":3.4473257251247644,\"d\":0.4481523442662194},{\"x\":-91.9537723124883,\"z\":-1379.7703292444855,\"r\":1.9805097934197657,\"d\":0.25746627314456955},{\"x\":-91.11529849878035,\"z\":-2002.408663052792,\"r\":3.5854413363429094,\"d\":0.4661073737245782},{\"x\":-92.83270665881362,\"z\":-2106.007877386324,\"r\":2.5422751813892983,\"d\":0.3304957735806088},{\"x\":-91.3916813838232,\"z\":-2516.4937999132935,\"r\":2.147568682573037,\"d\":0.2791839287344948},{\"x\":-92.38405799598132,\"z\":-2599.244048355895,\"r\":2.1220461038710177,\"d\":0.2758659935032323},{\"x\":67.85548101071767,\"z\":-1413.5379848319187,\"r\":2.553038089211811,\"d\":0.33189495159753546},{\"x\":67.64853050059546,\"z\":-2531.254751873289,\"r\":1.9148165439820959,\"d\":0.24892615071767246},{\"x\":-95.32277781839755,\"z\":-131.60291124908284,\"r\":1.9737300382971699,\"d\":0.25658490497863207},{\"x\":-94.95222775607186,\"z\":-793.0230154745715,\"r\":1.9704104485223553,\"d\":0.2561533583079062},{\"x\":-96.69269191261216,\"z\":-1764.7661017256803,\"r\":2.2461882357851723,\"d\":0.2920044706520724},{\"x\":-95.5097656095053,\"z\":-2573.06765859152,\"r\":2.0612165563786,\"d\":0.267958152329218},{\"x\":114.13427075539282,\"z\":-304.7551792805109,\"r\":3.761947220357481,\"d\":0.48905313864647254},{\"x\":112.355339617249,\"z\":-1188.8537189040771,\"r\":2.0077429257314297,\"d\":0.26100658034508584},{\"x\":111.45168493962032,\"z\":-2342.4933546388215,\"r\":2.1914388132845115,\"d\":0.28488704572698653},{\"x\":-50.06306947190399,\"z\":-1711.0946777891672,\"r\":1.9714377972094246,\"d\":0.2562869136372252},{\"x\":-50.90396937028517,\"z\":-1753.4580029421666,\"r\":2.3086105153157694,\"d\":0.30011936699105},{\"x\":-50.12299922517729,\"z\":-1930.4166278037437,\"r\":2.4549371045892054,\"d\":0.3191418235965967},{\"x\":-49.87273174495548,\"z\":-2088.4751577900797,\"r\":2.053916753664555,\"d\":0.2670091779763921},{\"x\":-50.27780761594859,\"z\":-2756.6920723574644,\"r\":2.1901802694176986,\"d\":0.2847234350243008},{\"x\":-102.1908797563596,\"z\":-727.193418078888,\"r\":3.3131113020234837,\"d\":0.4307044692630529},{\"x\":-104.64839452105356,\"z\":-1755.0456194542317,\"r\":2.802314716707924,\"d\":0.36430091317203017},{\"x\":-103.00210745417782,\"z\":-1891.0679075653543,\"r\":1.9355543171701726,\"d\":0.25162206123212244},{\"x\":-104.58437590143954,\"z\":-2282.9021061031917,\"r\":1.9782215749335768,\"d\":0.257168804741365},{\"x\":42.85463473784421,\"z\":-218.7154124122469,\"r\":4.725440871214516,\"d\":0.6143073132578871},{\"x\":43.589855909920495,\"z\":-634.3279585152408,\"r\":2.8678243713157654,\"d\":0.3728171682710495},{\"x\":40.5849673156796,\"z\":-991.6587032377058,\"r\":2.5085747560617335,\"d\":0.32611471828802535},{\"x\":41.1516925508654,\"z\":-1862.8958591036271,\"r\":1.9112875871704063,\"d\":0.24846738633215282},{\"x\":40.84310207390154,\"z\":-2355.767962585207,\"r\":5.119802664377152,\"d\":0.6655743463690298},{\"x\":43.178906017742484,\"z\":-2579.7666845632393,\"r\":2.776985094455525,\"d\":0.3610080622792183},{\"x\":40.22561470980092,\"z\":-1069.6719752859383,\"r\":2.015575048909906,\"d\":0.2620247563582878},{\"x\":-55.77644068247443,\"z\":-1323.8497290623384,\"r\":2.2399395873450216,\"d\":0.2911921463548528},{\"x\":-57.30003917233691,\"z\":-2064.402662228412,\"r\":2.2497468820792803,\"d\":0.29246709467030646},{\"x\":-56.82661771706474,\"z\":-2109.6619126527094,\"r\":3.8082157948033224,\"d\":0.49506805332443193},{\"x\":-55.18616297976762,\"z\":-2849.0555060950455,\"r\":2.9567109181382962,\"d\":0.3843724193579785},{\"x\":-8.867669889555046,\"z\":-30.228469382676927,\"r\":2.127877252362382,\"d\":0.27662404280710967},{\"x\":-7.194536355079451,\"z\":-116.6098472783052,\"r\":2.2020045635656347,\"d\":0.28626059326353254},{\"x\":46.205385787345826,\"z\":-1879.186810939486,\"r\":2.53764572762004,\"d\":0.3298939445906052},{\"x\":-26.569013567195103,\"z\":-2000.1095011178077,\"r\":2.062748914590318,\"d\":0.26815735889674136},{\"x\":-26.235765689520782,\"z\":-2860.688551498447,\"r\":1.933730654497223,\"d\":0.251384985084639},{\"x\":-43.07847753088345,\"z\":-437.46156437228626,\"r\":2.032583271036741,\"d\":0.26423582523477634},{\"x\":-43.12176560019555,\"z\":-1635.9275699286377,\"r\":4.531697543280291,\"d\":0.5891206806264379},{\"x\":-44.75452659930446,\"z\":-1867.0343260401094,\"r\":2.552633157572954,\"d\":0.33184231048448404},{\"x\":-45.740399418655265,\"z\":-2294.650475510214,\"r\":3.5420473963194326,\"d\":0.46046616152152625},{\"x\":-44.95672536402311,\"z\":-2601.720959434869,\"r\":1.9006289784648718,\"d\":0.24708176720043334},{\"x\":57.15575733616295,\"z\":-1866.1276356500416,\"r\":2.1478780328890155,\"d\":0.279224144275572},{\"x\":-13.2029861605901,\"z\":-1070.2921882557105,\"r\":1.99289713060263,\"d\":0.2590766269783419},{\"x\":-15.083475833590235,\"z\":-1914.6466687244847,\"r\":3.6976855873732646,\"d\":0.4806991263585244},{\"x\":-13.00128662673141,\"z\":-2617.650978626988,\"r\":2.891830830075234,\"d\":0.37593800790978044},{\"x\":103.82429321766546,\"z\":-277.54618745783114,\"r\":2.193770393019194,\"d\":0.28519015109249524},{\"x\":104.4169628753348,\"z\":-507.4432729159182,\"r\":2.2567382357766888,\"d\":0.29337597065096954},{\"x\":102.77718196525753,\"z\":-719.7917046543652,\"r\":2.3579269166075116,\"d\":0.3065304991589765},{\"x\":103.19336400740755,\"z\":-1622.49760011307,\"r\":2.171476147526525,\"d\":0.28229189917844827},{\"x\":103.86814744758014,\"z\":-2249.8440268063514,\"r\":2.102059111230096,\"d\":0.27326768445991245},{\"x\":-28.076111729304614,\"z\":-1077.655884263815,\"r\":2.0241632044807423,\"d\":0.2631412165824965},{\"x\":-27.524636114356202,\"z\":-1787.387634701503,\"r\":2.3026927752086936,\"d\":0.29935006077713017},{\"x\":119.04822758644276,\"z\":-244.60229819837366,\"r\":2.349490351008216,\"d\":0.3054337456310681},{\"x\":117.47691082034804,\"z\":-410.1989822885622,\"r\":1.9807603664640596,\"d\":0.25749884764032777},{\"x\":119.84373496952225,\"z\":-652.0657308164311,\"r\":4.139328859360317,\"d\":0.5381127517168413},{\"x\":117.28051464196339,\"z\":-706.4260491554246,\"r\":2.578814385793614,\"d\":0.3352458701531698},{\"x\":117.02058422371664,\"z\":-1334.7358747312953,\"r\":3.0111709373189326,\"d\":0.3914522218514612},{\"x\":117.20475656667084,\"z\":-1947.06218672717,\"r\":2.743761517792852,\"d\":0.35668899731307074},{\"x\":-72.06940570712779,\"z\":-1017.9814663635275,\"r\":4.196347917122445,\"d\":0.5455252292259178},{\"x\":-68.75298954331349,\"z\":-1706.769164840702,\"r\":2.622379639093651,\"d\":0.3409093530821746},{\"x\":-69.1545954853374,\"z\":-1789.001945779844,\"r\":1.9777012431174832,\"d\":0.2571011616052728},{\"x\":-69.30829451284582,\"z\":-1882.1821539749164,\"r\":2.357328533366831,\"d\":0.30645270933768803},{\"x\":-68.67365210574542,\"z\":-2069.747736697944,\"r\":3.996903920839183,\"d\":0.5195975097090938},{\"x\":-39.55616603659134,\"z\":-259.3917428521168,\"r\":2.7912685591185546,\"d\":0.3628649126854121},{\"x\":34.2228251666886,\"z\":-478.90594415482184,\"r\":1.910761530135738,\"d\":0.24839899891764594},{\"x\":35.38283225562686,\"z\":-642.413196798898,\"r\":2.526684896457593,\"d\":0.3284690365394871},{\"x\":33.484131442825635,\"z\":-1105.4375954220511,\"r\":2.4474559258263886,\"d\":0.31816927035743053},{\"x\":34.87323994631965,\"z\":-1158.7925469686563,\"r\":2.414666313423721,\"d\":0.31390662074508374},{\"x\":33.67609785264378,\"z\":-1732.7810869232896,\"r\":2.53744593634254,\"d\":0.3298679717245302},{\"x\":34.46121373754189,\"z\":-2572.5166833504345,\"r\":2.3848647898917053,\"d\":0.3100324226859217},{\"x\":-0.794770826034298,\"z\":-1118.4669370093798,\"r\":3.9193261507308574,\"d\":0.5095123995950115},{\"x\":-1.2192722156992957,\"z\":-1288.8508752580394,\"r\":2.059857304836326,\"d\":0.2677814496287224},{\"x\":-1.2371147512548388,\"z\":-1839.2683009509888,\"r\":2.61370941214091,\"d\":0.3397822235783183},{\"x\":-82.91918473619197,\"z\":-67.11922831866052,\"r\":2.0916256611676465,\"d\":0.27191133595179406},{\"x\":-82.11777427144874,\"z\":-2006.5577308471024,\"r\":2.5639248014075076,\"d\":0.333310224182976},{\"x\":-81.3807392781681,\"z\":-2167.4866068808624,\"r\":2.170717387336139,\"d\":0.28219326035369807},{\"x\":-9.89222358889809,\"z\":-1619.4671867971354,\"r\":4.247938914824052,\"d\":0.5522320589271267},{\"x\":-10.033439690699833,\"z\":-2629.2015300492453,\"r\":2.4729907707119487,\"d\":0.3214888001925533},{\"x\":50.49342669124069,\"z\":-541.590849057028,\"r\":2.2296666586131866,\"d\":0.28985666561971424},{\"x\":49.9945947505413,\"z\":-664.1488519944049,\"r\":2.256386011360845,\"d\":0.29333018147690987},{\"x\":51.55086289560587,\"z\":-1903.375264545623,\"r\":2.7265219666735727,\"d\":0.3544478556675645},{\"x\":49.46659223717507,\"z\":-2016.851605727974,\"r\":1.9826186174266645,\"d\":0.2577404202654664},{\"x\":50.38080810525278,\"z\":-2501.352336015914,\"r\":4.279943544972092,\"d\":0.556392660846372},{\"x\":49.657018000952306,\"z\":-2850.2867778268246,\"r\":2.4384342185179952,\"d\":0.31699644840733937},{\"x\":-0.6806782324187894,\"z\":-1589.7491612560882,\"r\":2.8967489587445128,\"d\":0.37657736463678665},{\"x\":-71.88336292932495,\"z\":-18.575913310430643,\"r\":3.2479428174830662,\"d\":0.42223256627279865},{\"x\":-71.50045844169688,\"z\":-232.45486028850894,\"r\":1.9757354088678425,\"d\":0.2568456031528195},{\"x\":-72.19439641847453,\"z\":-996.7123015936918,\"r\":2.8896342030646616,\"d\":0.375652446398406},{\"x\":-71.79522336193546,\"z\":-1929.5154844271922,\"r\":2.01374665461358,\"d\":0.2617870650997654},{\"x\":-72.67148542096085,\"z\":-2865.828968010758,\"r\":2.071629364758848,\"d\":0.2693118174186503},{\"x\":-35.488690661090516,\"z\":-326.45303155673383,\"r\":2.5007481980568036,\"d\":0.32509726574738446},{\"x\":-34.091498382822294,\"z\":-536.0323985544851,\"r\":2.7412808033190323,\"d\":0.3563665044314742},{\"x\":-34.63819034107302,\"z\":-921.3635354208484,\"r\":2.3968409991477237,\"d\":0.3115893298892041},{\"x\":107.41116759281279,\"z\":-1552.0987002343657,\"r\":2.0097714399628233,\"d\":0.26127028719516704},{\"x\":-90.23981602733514,\"z\":-761.323467719961,\"r\":2.4494044718342334,\"d\":0.31842258133845036},{\"x\":-89.60022889228605,\"z\":-1403.1295868199854,\"r\":2.980494678799581,\"d\":0.38746430824394557},{\"x\":-88.66308895096388,\"z\":-1561.7666266141507,\"r\":3.4593055961785573,\"d\":0.4497097275032125},{\"x\":-90.41557301793345,\"z\":-1962.5367867548396,\"r\":2.286824990861239,\"d\":0.29728724881196106},{\"x\":-88.89423662030788,\"z\":-2068.7145173071085,\"r\":2.7818229253370674,\"d\":0.3616369802938188},{\"x\":-89.22756759337501,\"z\":-2582.5477322803135,\"r\":2.148065857623088,\"d\":0.27924856149100147},{\"x\":116.3033928809523,\"z\":-2118.9930529525773,\"r\":3.123701336088518,\"d\":0.40608117369150737},{\"x\":117.20398717779081,\"z\":-2318.08933373297,\"r\":2.4878168524177564,\"d\":0.32341619081430834},{\"x\":38.168164396230885,\"z\":-125.67142556824871,\"r\":2.0696202271768174,\"d\":0.26905062953298625},{\"x\":37.13075482447829,\"z\":-2001.8595935956298,\"r\":2.0013715022185035,\"d\":0.26017829528840547},{\"x\":38.25986068587961,\"z\":-2135.7122478788683,\"r\":2.5916749306363562,\"d\":0.3369177409827263},{\"x\":67.25896410524841,\"z\":-133.780094710814,\"r\":2.267546217548197,\"d\":0.29478100828126563},{\"x\":65.98634471691419,\"z\":-1186.3794430728278,\"r\":3.1178323447350635,\"d\":0.40531820481555825},{\"x\":66.33392055842819,\"z\":-1729.4983200535978,\"r\":1.9618119686002866,\"d\":0.2550355559180373},{\"x\":64.72021630554912,\"z\":-2044.6905113743248,\"r\":2.308811524413544,\"d\":0.30014549817376074},{\"x\":-95.13062666909113,\"z\":-210.5691848438571,\"r\":2.010382077061131,\"d\":0.26134967001794707},{\"x\":-92.77846457271737,\"z\":-2206.459678793021,\"r\":2.471029589355858,\"d\":0.32123384661626153},{\"x\":-94.35864814246962,\"z\":-2540.72341574324,\"r\":2.0684366020066434,\"d\":0.2688967582608636},{\"x\":-77.47112278648841,\"z\":-133.88578483781032,\"r\":2.864115863423808,\"d\":0.37233506224509505},{\"x\":-76.13096838808843,\"z\":-179.90650321277553,\"r\":2.4515979553487046,\"d\":0.3187077341953316},{\"x\":-75.04707396616922,\"z\":-475.0620961021728,\"r\":4.576236023301547,\"d\":0.5949106830292011},{\"x\":-74.39364472764692,\"z\":-1176.4777006346578,\"r\":3.709089248488029,\"d\":0.48218160230344376},{\"x\":-77.51565150887097,\"z\":-2213.6196612104604,\"r\":2.6559805872652387,\"d\":0.345277476344481},{\"x\":91.00177762983121,\"z\":-431.45588607290614,\"r\":2.517564638387815,\"d\":0.327283402990416},{\"x\":90.94165638254877,\"z\":-1041.3357749667368,\"r\":2.3768244207086755,\"d\":0.30898717469212783},{\"x\":89.92472009279247,\"z\":-1132.032017180588,\"r\":3.8318237475692367,\"d\":0.4981370871840008},{\"x\":93.21338402619484,\"z\":-1875.3876750967022,\"r\":2.4140347078443884,\"d\":0.3138245120197705},{\"x\":93.90021704220617,\"z\":-2525.2176906356817,\"r\":3.2398904523378143,\"d\":0.42118575880391584},{\"x\":92.00890898063166,\"z\":-2699.457077511083,\"r\":2.9932923532282705,\"d\":0.38912800591967517},{\"x\":48.048397165108135,\"z\":-342.1444227614493,\"r\":2.0021464813528813,\"d\":0.2602790425758746},{\"x\":48.89714943963079,\"z\":-503.4353585613549,\"r\":2.020150160088927,\"d\":0.26261952081156054},{\"x\":46.90244163354431,\"z\":-656.2849800166501,\"r\":2.269441500308348,\"d\":0.2950273950400853},{\"x\":48.115852198392155,\"z\":-1180.9425410368556,\"r\":2.600300968591311,\"d\":0.33803912591687046},{\"x\":48.33846464066416,\"z\":-1922.2196081000434,\"r\":2.1397673557846373,\"d\":0.27816975625200285},{\"x\":47.96996714997174,\"z\":-2462.7260760908102,\"r\":2.296553089241656,\"d\":0.2985519016014153},{\"x\":61.36997154084706,\"z\":-1925.2127667007892,\"r\":2.3418553705479734,\"d\":0.30444119817123655},{\"x\":60.43689236420858,\"z\":-2459.7728032104496,\"r\":2.034757936384838,\"d\":0.2645185317300289},{\"x\":93.38695832297208,\"z\":-297.51860474214385,\"r\":2.2596521119265143,\"d\":0.29375477455044685},{\"x\":94.87558246952028,\"z\":-1836.9798098535057,\"r\":2.073848674498024,\"d\":0.2696003276847431},{\"x\":93.3626904808249,\"z\":-2019.1332397460903,\"r\":2.55662706909873,\"d\":0.3323615189828349},{\"x\":-108.95372625574194,\"z\":-1768.2372194610118,\"r\":1.9798676503142858,\"d\":0.25738279454085716},{\"x\":-107.85863243482146,\"z\":-1927.0445320365875,\"r\":3.3706320587435505,\"d\":0.43818216763666157},{\"x\":115.01596631843022,\"z\":-437.8351140143996,\"r\":2.244238088773805,\"d\":0.29175095154059466},{\"x\":112.44484218924651,\"z\":-931.6080209991783,\"r\":3.113542423852695,\"d\":0.40476051510085037},{\"x\":-17.787374026927793,\"z\":-1627.7290443280276,\"r\":2.1407323127850715,\"d\":0.2782952006620593},{\"x\":-16.317582363470777,\"z\":-1708.6753294517853,\"r\":4.2731131238507825,\"d\":0.5555047061006018},{\"x\":-18.788250522028875,\"z\":-1819.9292980603443,\"r\":2.4409672508245026,\"d\":0.3173257426071853},{\"x\":-19.13573865804843,\"z\":-1963.9964224031364,\"r\":2.6094716297826155,\"d\":0.33923131187174005},{\"x\":-17.393390725095156,\"z\":-2168.063096074843,\"r\":2.5178390458867304,\"d\":0.32731907596527493},{\"x\":65.779808255906,\"z\":-1437.1017613765357,\"r\":5.18556257537579,\"d\":0.6741231347988527},{\"x\":-85.11060128429817,\"z\":-1764.346246943429,\"r\":3.027081315390818,\"d\":0.39352057100080634},{\"x\":-84.78477847703851,\"z\":-2667.598903339065,\"r\":2.286176077678908,\"d\":0.29720289009825807},{\"x\":-54.76730166249757,\"z\":-2805.3916986269005,\"r\":2.692128568396495,\"d\":0.3499767138915444},{\"x\":-99.79995650108893,\"z\":-15.21423036302776,\"r\":3.8187647628387014,\"d\":0.49643941916903117},{\"x\":-99.82913128237401,\"z\":-982.8383611339958,\"r\":2.4398104212672935,\"d\":0.3171753547647482},{\"x\":-99.28019662233443,\"z\":-1747.9681701058653,\"r\":2.1833058865114805,\"d\":0.28382976524649245},{\"x\":-99.32514545849293,\"z\":-2680.5048799380243,\"r\":2.2339236703377914,\"d\":0.29041007714391287},{\"x\":-65.54575536462782,\"z\":-250.7400223339995,\"r\":2.85050968384119,\"d\":0.37056625889935474},{\"x\":-65.51382131808091,\"z\":-2870.1054372152807,\"r\":2.4334078204626004,\"d\":0.3163430166601381},{\"x\":85.0734176860694,\"z\":-685.0056069586028,\"r\":2.0503905315319284,\"d\":0.2665507690991507},{\"x\":82.70280121391959,\"z\":-1500.2780038549845,\"r\":2.487353313650865,\"d\":0.32335593077461244},{\"x\":84.9153408370061,\"z\":-2089.889441351079,\"r\":2.114859343504135,\"d\":0.27493171465553756},{\"x\":-45.578568712295,\"z\":-400.8969588701914,\"r\":3.0953443851070257,\"d\":0.40239477006391333},{\"x\":-45.41497125430226,\"z\":-606.9447956213091,\"r\":2.0531090716473734,\"d\":0.26690417931415855},{\"x\":-101.63525077705675,\"z\":-477.55587236658084,\"r\":2.4924427511515908,\"d\":0.3240175576497068},{\"x\":-103.80480269972703,\"z\":-2243.5000812309427,\"r\":3.9882891042291018,\"d\":0.5184775835497832},{\"x\":-103.11016787069794,\"z\":-2690.4827451345163,\"r\":2.465988178467563,\"d\":0.32057846320078315},{\"x\":-37.070170468598896,\"z\":-1433.179487121215,\"r\":2.4336161754283236,\"d\":0.31637010280568206},{\"x\":-117.86315660538334,\"z\":-750.3621215087986,\"r\":2.8229132579314293,\"d\":0.36697872353108585},{\"x\":-119.42789736433096,\"z\":-1170.570711864973,\"r\":2.5184702927106195,\"d\":0.3274011380523805},{\"x\":-115.67618827165609,\"z\":-1242.6209377047348,\"r\":4.8607607786934794,\"d\":0.6318989012301524},{\"x\":-119.45826027085602,\"z\":-1582.216469868829,\"r\":5.031729879842258,\"d\":0.6541248843794936},{\"x\":-117.40753543792562,\"z\":-1729.4521845920046,\"r\":2.271935492920258,\"d\":0.29535161407963356},{\"x\":54.19453202419563,\"z\":-2697.4532193992477,\"r\":3.2770325370222677,\"d\":0.42601422981289483},{\"x\":-110.88766405053842,\"z\":-1407.9686499690977,\"r\":2.198931559769902,\"d\":0.28586110277008725},{\"x\":81.01360655555249,\"z\":-2108.1566863806647,\"r\":2.302766866441471,\"d\":0.29935969263739126},{\"x\":51.84743570645925,\"z\":-2865.281956682228,\"r\":2.0858567527527683,\"d\":0.2711613778578599},{\"x\":79.27445074479019,\"z\":-968.9749964708042,\"r\":1.9208590711759093,\"d\":0.24971167925286822},{\"x\":81.08643143055089,\"z\":-1917.0886347915948,\"r\":2.5549591443684965,\"d\":0.33214468876790454},{\"x\":79.87131849444953,\"z\":-2675.9876585652764,\"r\":2.849773557521303,\"d\":0.3704705624777694},{\"x\":79.66212295334546,\"z\":-2852.8757415126247,\"r\":2.1450792227678996,\"d\":0.27886029895982695},{\"x\":24.034185227819037,\"z\":-1194.4501367092284,\"r\":2.4373463170294296,\"d\":0.31685502121382586},{\"x\":24.016402379468275,\"z\":-1787.440346900838,\"r\":2.820556007949125,\"d\":0.3666722810333863},{\"x\":23.483559965591073,\"z\":-2648.2852205113977,\"r\":2.859270382689078,\"d\":0.3717051497495802},{\"x\":-51.10065343714267,\"z\":-1646.108685944693,\"r\":2.0405708434868512,\"d\":0.2652742096532907},{\"x\":-50.73868282537047,\"z\":-2070.1943253686154,\"r\":2.414934762914366,\"d\":0.3139415191788676},{\"x\":-51.312398333521664,\"z\":-2254.774471293137,\"r\":3.141658720381447,\"d\":0.4084156336495881},{\"x\":-53.107630112836624,\"z\":-2662.726196304704,\"r\":2.996139146633739,\"d\":0.38949808906238603},{\"x\":25.595435095026733,\"z\":-1208.9792360376755,\"r\":2.0527382589047156,\"d\":0.26685597365761304},{\"x\":26.231118841309428,\"z\":-2267.6739784944643,\"r\":2.542959708907072,\"d\":0.3305847621579194},{\"x\":91.41853443445633,\"z\":-242.3941036134543,\"r\":3.1022227805699054,\"d\":0.4032889614740877},{\"x\":90.1500833012724,\"z\":-1022.8837052088694,\"r\":1.9275266976679628,\"d\":0.2505784706968352},{\"x\":91.83252736173836,\"z\":-1704.2758089571962,\"r\":3.3766972038731113,\"d\":0.4389706365035045},{\"x\":90.07814050290197,\"z\":-1920.4287700788714,\"r\":2.1075485486807275,\"d\":0.27398131132849457},{\"x\":90.87365889970116,\"z\":-2735.929399788462,\"r\":2.0183511862835437,\"d\":0.26238565421686066},{\"x\":-60.82301477857706,\"z\":-171.63196322099682,\"r\":2.334242602609008,\"d\":0.3034515383391711},{\"x\":-59.40385722148563,\"z\":-753.5096093188239,\"r\":4.855442806253117,\"d\":0.6312075648129052},{\"x\":-62.46869948395748,\"z\":-953.2589538836304,\"r\":3.251732910635301,\"d\":0.42272527838258916},{\"x\":-62.01973050443271,\"z\":-1085.9714405246439,\"r\":2.547294805568044,\"d\":0.33114832472384576},{\"x\":-61.83033516031486,\"z\":-1168.675009621491,\"r\":3.6712092111462242,\"d\":0.4772571974490092},{\"x\":-61.58966110041803,\"z\":-1840.9020816383209,\"r\":2.6822696515465867,\"d\":0.3486950547010563},{\"x\":16.068210352532653,\"z\":-953.7063826062682,\"r\":2.30850464770142,\"d\":0.30010560420118465},{\"x\":22.917534150287914,\"z\":-2298.0095100053354,\"r\":1.9312457166749526,\"d\":0.25106194316774383},{\"x\":-26.574860470880047,\"z\":-632.824240833089,\"r\":2.04185726915285,\"d\":0.2654414449898705},{\"x\":-7.723712874267248,\"z\":-304.9410565202596,\"r\":2.0947718005745535,\"d\":0.27232033407469197},{\"x\":-8.387751787978756,\"z\":-1741.3323173122617,\"r\":2.170436376572807,\"d\":0.2821567289544649},{\"x\":-5.413793062801887,\"z\":-1338.6364895722425,\"r\":2.890061596706735,\"d\":0.37570800757187556},{\"x\":-5.680546143424422,\"z\":-1536.9905017337721,\"r\":2.219640895809463,\"d\":0.2885533164552302},{\"x\":-4.9318420325559655,\"z\":-1659.47135427308,\"r\":2.0106356170404185,\"d\":0.26138263021525443},{\"x\":104.5290001054356,\"z\":-231.7931016124737,\"r\":2.020383189024382,\"d\":0.2626498145731697},{\"x\":-114.50448860311732,\"z\":-726.6571032886931,\"r\":2.625875786512416,\"d\":0.3413638522466141},{\"x\":-64.61390171714974,\"z\":-838.68642567986,\"r\":1.9682537911898947,\"d\":0.25587299285468634},{\"x\":-56.57533783398884,\"z\":-1761.260669274629,\"r\":1.9561154738295645,\"d\":0.2542950115978434},{\"x\":-96.44557374688537,\"z\":-2192.8169351779197,\"r\":2.0704801927974863,\"d\":0.2691624250636732},{\"x\":-94.8506951789908,\"z\":-2550.575212250595,\"r\":2.548335542782172,\"d\":0.33128362056168237},{\"x\":-105.3711325852776,\"z\":-1000.03631282348,\"r\":1.9627990097405166,\"d\":0.25516387126626716},{\"x\":-105.37915670088334,\"z\":-2175.9988353251542,\"r\":1.9195310602318716,\"d\":0.2495390378301433},{\"x\":-42.98458403420268,\"z\":-2241.3058376144386,\"r\":2.6324983067471686,\"d\":0.3422247798771319},{\"x\":49.0366013827616,\"z\":-521.7640917081403,\"r\":1.9305979984599346,\"d\":0.2509777397997915},{\"x\":50.44630468708702,\"z\":-751.8990060236042,\"r\":2.1587661300958505,\"d\":0.2806395969124606},{\"x\":50.62663525460662,\"z\":-2086.744921811638,\"r\":2.051017477562891,\"d\":0.2666322720831758},{\"x\":-89.0585835629827,\"z\":-921.6305846344369,\"r\":1.984977557797872,\"d\":0.2580470825137234},{\"x\":-88.91236741502392,\"z\":-2055.803499506744,\"r\":2.055920561433629,\"d\":0.2672696729863718},{\"x\":-91.08152745907555,\"z\":-2618.0488934340888,\"r\":2.6696523317361813,\"d\":0.3470548031257036},{\"x\":-68.9129815901721,\"z\":-1118.5535005233414,\"r\":2.179671371297931,\"d\":0.283357278268731},{\"x\":-70.5140905459361,\"z\":-1965.2995775444722,\"r\":2.292119461282595,\"d\":0.2979755299667373},{\"x\":-11.369268539386754,\"z\":-975.3033055291191,\"r\":2.839593988379946,\"d\":0.369147218489393},{\"x\":95.24774103767687,\"z\":-1431.4719667577579,\"r\":2.1916707583544985,\"d\":0.28491719858608483},{\"x\":92.72568625229803,\"z\":-1825.8952919206527,\"r\":2.123858774324079,\"d\":0.2761016406621303},{\"x\":88.94685817069876,\"z\":-1897.0655108093965,\"r\":3.1818662261178803,\"d\":0.41364260939532443},{\"x\":87.37370037557253,\"z\":-2577.856173342971,\"r\":1.9331073422615903,\"d\":0.2513039544940068},{\"x\":89.80073652795737,\"z\":-2539.0154998232847,\"r\":2.038276834879832,\"d\":0.2649759885343782},{\"x\":-88.65510145811962,\"z\":-1678.6625592059206,\"r\":2.4984002344372547,\"d\":0.32479203047684313},{\"x\":10.076317759738007,\"z\":-781.2665727034122,\"r\":3.0666250123475844,\"d\":0.398661251605186},{\"x\":10.176602851493309,\"z\":-882.0912364038301,\"r\":2.0226239303649955,\"d\":0.26294111094744943},{\"x\":9.478317178915704,\"z\":-1733.6122421721993,\"r\":1.91317292573992,\"d\":0.2487124803461896},{\"x\":10.57894604592555,\"z\":-1776.4723662644972,\"r\":2.146008594192294,\"d\":0.27898111724499824},{\"x\":28.393229076126794,\"z\":-436.96447158824117,\"r\":1.9643520588507855,\"d\":0.2553657676506021},{\"x\":27.645504191513233,\"z\":-1355.423681220199,\"r\":2.430126292454021,\"d\":0.31591641801902276},{\"x\":-119.05205515444511,\"z\":-917.3935896269754,\"r\":2.0238014884360376,\"d\":0.2630941934966849},{\"x\":77.14466554396195,\"z\":-2652.993531994067,\"r\":2.437271908544682,\"d\":0.31684534811080867},{\"x\":97.1171916326434,\"z\":-1817.9808108520372,\"r\":1.935703080937741,\"d\":0.2516414005219063},{\"x\":96.21230538744058,\"z\":-2055.0491858064356,\"r\":2.427717310805313,\"d\":0.31560325040469067},{\"x\":-32.88147884847429,\"z\":-569.6117814413172,\"r\":1.9053486262767025,\"d\":0.24769532141597134},{\"x\":96.77721768994193,\"z\":-2683.3584785456947,\"r\":2.3756717653884,\"d\":0.308837329500492},{\"x\":-60.97610550692407,\"z\":-2327.9050147051626,\"r\":2.0788527309301257,\"d\":0.27025085502091634},{\"x\":75.02445812346718,\"z\":-1979.504657330223,\"r\":1.9221293998876683,\"d\":0.24987682198539687},{\"x\":14.555616762993377,\"z\":-2104.1392838725233,\"r\":2.408067779273094,\"d\":0.3130488113055022},{\"x\":16.904413352765758,\"z\":-2474.9685526681214,\"r\":2.3171919991376138,\"d\":0.3012349598878898},{\"x\":19.760034404480844,\"z\":-1950.8632245022498,\"r\":2.0825741986724147,\"d\":0.2707346458274139},{\"x\":63.14070711545538,\"z\":-509.99684428874457,\"r\":1.938123285681816,\"d\":0.2519560271386361},{\"x\":-45.0691972705032,\"z\":-886.3855825606398,\"r\":3.0435532726849543,\"d\":0.3956619254490441},{\"x\":71.07429564118932,\"z\":-2205.506673770608,\"r\":2.0598151226200168,\"d\":0.2677759659406022},{\"x\":17.01775856488649,\"z\":-1835.678863898052,\"r\":2.0479107183165253,\"d\":0.2662283933811483},{\"x\":111.16530821917567,\"z\":-1170.5750733944765,\"r\":4.05162618090421,\"d\":0.5267114035175473},{\"x\":113.01244195403409,\"z\":-1839.0457341724,\"r\":1.9451868341522267,\"d\":0.2528742884397895},{\"x\":-29.298428606032488,\"z\":-701.5424827266601,\"r\":2.040971874594614,\"d\":0.2653263436972998},{\"x\":-31.19140912066327,\"z\":-1809.2748457441223,\"r\":2.99127958591776,\"d\":0.3888663461693088},{\"x\":44.96220933848308,\"z\":-2172.817136135567,\"r\":2.377316047651105,\"d\":0.30905108619464366},{\"x\":45.113725466538654,\"z\":-2832.887475798783,\"r\":1.9387686724595865,\"d\":0.25203992741974623},{\"x\":-79.55200496915623,\"z\":-2272.263541836499,\"r\":2.6067968288502614,\"d\":0.338883587750534},{\"x\":63.10730194851817,\"z\":-1107.6495685828963,\"r\":2.3637732039408657,\"d\":0.30729051651231254},{\"x\":-17.14458967567824,\"z\":-1885.028849003223,\"r\":2.527391484452462,\"d\":0.3285608929788201},{\"x\":-77.6566209579287,\"z\":-798.4166259365983,\"r\":3.2867865081177148,\"d\":0.42728224605530296},{\"x\":-76.70389700515084,\"z\":-1199.2061871958094,\"r\":2.822850889595738,\"d\":0.36697061564744593},{\"x\":-21.084896502607023,\"z\":-1467.4715397581533,\"r\":2.4848977685455687,\"d\":0.3230367099109239},{\"x\":-73.21030355407036,\"z\":-1455.2842344432788,\"r\":1.905899897715103,\"d\":0.24776698670296338},{\"x\":8.861069480128652,\"z\":-411.9813199630615,\"r\":2.6516010117268514,\"d\":0.3447081315244907},{\"x\":33.100400802901035,\"z\":-1517.241524719556,\"r\":2.0946331443408246,\"d\":0.2723023087643072},{\"x\":30.856307252957944,\"z\":-2147.0668586946945,\"r\":2.0244885459203066,\"d\":0.2631835109696399},{\"x\":26.03482741379098,\"z\":-1097.5258618352966,\"r\":1.9473808295123325,\"d\":0.25315950783660324},{\"x\":-17.58313269562594,\"z\":-149.88150311246036,\"r\":1.9420946918927748,\"d\":0.25247230994606074},{\"x\":-16.97182202510949,\"z\":-409.6237702718406,\"r\":2.4894532551369233,\"d\":0.32362892316780006},{\"x\":79.48604997292776,\"z\":-2373.47284548469,\"r\":2.629454045272438,\"d\":0.34182902588541697},{\"x\":86.89795399510358,\"z\":-1232.26162787775,\"r\":2.177697875030563,\"d\":0.28310072375397316},{\"x\":86.33528151317012,\"z\":-1635.1008925176031,\"r\":2.339919095591797,\"d\":0.3041894824269336},{\"x\":-40.47179625751532,\"z\":-2630.62630781723,\"r\":1.9540153965511673,\"d\":0.2540220015516518},{\"x\":-51.0114600518324,\"z\":-1781.4776309180388,\"r\":2.4301235931275995,\"d\":0.31591606710658793},{\"x\":-57.87323952932421,\"z\":-1414.3943425688665,\"r\":2.285134656898652,\"d\":0.2970675053968248},{\"x\":-57.687542894835175,\"z\":-2700.387453966087,\"r\":2.6848801304196153,\"d\":0.34903441695455},{\"x\":-14.261588043863194,\"z\":-1838.3520712411014,\"r\":2.8400467977049537,\"d\":0.369206083701644},{\"x\":-14.262252651147946,\"z\":-2586.0273493904783,\"r\":2.3578187097050423,\"d\":0.3065164322616555},{\"x\":-52.61261232195482,\"z\":-2729.5962392252345,\"r\":2.2505570610796743,\"d\":0.29257241794035765},{\"x\":-64.9634262094167,\"z\":-1771.2206607579233,\"r\":2.0555441270429973,\"d\":0.26722073651558964},{\"x\":3.704103504063153,\"z\":-2585.952903586894,\"r\":2.3351845120337438,\"d\":0.3035739865643867},{\"x\":-3.1969365476847544,\"z\":-1726.4321793363756,\"r\":2.0347924284520515,\"d\":0.2645230156987667},{\"x\":-84.94907718215704,\"z\":-1658.0964016207024,\"r\":2.4771411590806025,\"d\":0.32202835068047836},{\"x\":48.7083749852852,\"z\":-2889.609413694218,\"r\":2.018824527484637,\"d\":0.2624471885730028},{\"x\":80.99210217553905,\"z\":-1044.7534599858568,\"r\":2.496510797220531,\"d\":0.32454640363866905},{\"x\":36.56424245694636,\"z\":-84.75415503511294,\"r\":3.209789494867495,\"d\":0.4172726343327744},{\"x\":38.56016996376035,\"z\":-652.17641458317,\"r\":1.9048111678250808,\"d\":0.2476254518172605},{\"x\":101.35300725889803,\"z\":-2284.887260091515,\"r\":2.198965220163253,\"d\":0.28586547862122286},{\"x\":-89.66914617637286,\"z\":-250.71829849179267,\"r\":2.163043888240329,\"d\":0.2811957054712428},{\"x\":-109.09720733903453,\"z\":-2128.636342683141,\"r\":2.3032175109764608,\"d\":0.2994182764269399},{\"x\":-110.85959558875926,\"z\":-2889.3774357160087,\"r\":1.9014857147785604,\"d\":0.24719314292121286},{\"x\":43.05610922719658,\"z\":-498.2441603734064,\"r\":2.017888511912306,\"d\":0.26232550654859976},{\"x\":-30.944562174592228,\"z\":-1746.7524246886726,\"r\":2.0025716852534248,\"d\":0.26033431908294524},{\"x\":-41.65922930971213,\"z\":-2215.3523887173874,\"r\":1.9816549901488538,\"d\":0.257615148719351},{\"x\":48.96658233920372,\"z\":-2027.5886570404984,\"r\":2.0206115670898157,\"d\":0.26267950372167603},{\"x\":93.84000303865376,\"z\":-1454.1393645996548,\"r\":2.921106109464376,\"d\":0.3797437942303689},{\"x\":-84.35559013662142,\"z\":-1707.9102188319023,\"r\":4.163940949670128,\"d\":0.5413123234571167},{\"x\":6.199328916485619,\"z\":-836.6405842763368,\"r\":2.2886835617431958,\"d\":0.29752886302661546},{\"x\":-44.830195828323276,\"z\":-1183.8956504925509,\"r\":2.0568757969456977,\"d\":0.2673938536029407},{\"x\":68.6758174830373,\"z\":-824.3431928237982,\"r\":1.9668199400070068,\"d\":0.2556865922009109},{\"x\":-103.20686916264005,\"z\":-1785.6799198964034,\"r\":2.365165503375781,\"d\":0.30747151543885154},{\"x\":29.90709473794352,\"z\":-1849.282792137459,\"r\":3.2602801447067873,\"d\":0.4238364188118824},{\"x\":53.24316063770166,\"z\":-1832.5159679731755,\"r\":2.2409673421951872,\"d\":0.29132575448537434},{\"x\":83.52578123997387,\"z\":-15.446370495696343,\"r\":2.638337116513619,\"d\":0.3429838251467705},{\"x\":81.24722682445174,\"z\":-986.9741253497191,\"r\":1.9569687498392419,\"d\":0.25440593747910145},{\"x\":-92.83042226928993,\"z\":-906.6575473893402,\"r\":1.9680191356861707,\"d\":0.2558424876392022},{\"x\":38.87987076533475,\"z\":-723.7590228640179,\"r\":2.687223179811512,\"d\":0.34933901337549655},{\"x\":73.94761491129535,\"z\":-2337.8593817356063,\"r\":2.5243048458041883,\"d\":0.3281596299545445},{\"x\":-17.14849121392208,\"z\":-1778.3142234354693,\"r\":2.322922387632034,\"d\":0.30197991039216443},{\"x\":-88.65002359883398,\"z\":-1741.4205356533944,\"r\":2.287088106291311,\"d\":0.29732145381787045},{\"x\":86.65488230355946,\"z\":-510.52645714431975,\"r\":1.9914614064285856,\"d\":0.2588899828357161},{\"x\":86.39382805668328,\"z\":-1071.1254858089574,\"r\":2.0169405083031005,\"d\":0.26220226607940306},{\"x\":-22.765973429839775,\"z\":-383.3511837658769,\"r\":2.937775292491372,\"d\":0.38191078802387834},{\"x\":41.08634609503029,\"z\":-2645.7234738731167,\"r\":1.9610157064628169,\"d\":0.2549320418401662},{\"x\":-76.89396722493669,\"z\":-2200.2681987038004,\"r\":2.0502082437491795,\"d\":0.26652707168739337},{\"x\":83.60352181752639,\"z\":-1191.6442178226025,\"r\":2.1653820085231628,\"d\":0.28149966110801117},{\"x\":-1.0158624984619116,\"z\":-1155.3894362645106,\"r\":1.9238806021412123,\"d\":0.2501044782783576},{\"x\":-35.00809245442026,\"z\":-1515.0955599987374,\"r\":2.0367749616590096,\"d\":0.2647807450156713},{\"x\":-58.9631714843597,\"z\":-1900.8091489912965,\"r\":2.244259927323902,\"d\":0.29175379055210726},{\"x\":63.65151220605975,\"z\":-953.5145357204367,\"r\":1.997717559214969,\"d\":0.25970328269794596},{\"x\":31.713393782641493,\"z\":-143.16744719084784,\"r\":2.860845805396847,\"d\":0.3719099547015901},{\"x\":-1.2467182724907642,\"z\":-705.7381125730193,\"r\":2.158986386751627,\"d\":0.2806682302777115},{\"x\":-87.21267541873566,\"z\":-2024.1966330339699,\"r\":2.246116597250366,\"d\":0.2919951576425476},{\"x\":114.4948496644597,\"z\":-2296.277106552893,\"r\":2.2129073114235918,\"d\":0.28767795048506695},{\"x\":-38.902348991040554,\"z\":-839.2243584339856,\"r\":2.697319659560943,\"d\":0.3506515557429226},{\"x\":-4.932897744450833,\"z\":-1912.2805007940003,\"r\":2.666205890400527,\"d\":0.3466067657520685},{\"x\":-18.70650662132693,\"z\":-2222.8307618799804,\"r\":2.0564865210991257,\"d\":0.26734324774288637},{\"x\":-11.205131789661515,\"z\":-319.45634932928147,\"r\":2.229576615337091,\"d\":0.2898449599938218},{\"x\":3.889431359581609,\"z\":-1043.276846391378,\"r\":2.9413549884419536,\"d\":0.382376148497454},{\"x\":23.900580741767406,\"z\":-1693.5262907578772,\"r\":2.314261770421578,\"d\":0.30085403015480516},{\"x\":69.1257996535611,\"z\":-2233.580142500171,\"r\":1.9429434859646593,\"d\":0.25258265317540574},{\"x\":19.137223882647305,\"z\":-2000.8807309510112,\"r\":2.192232574504528,\"d\":0.28499023468558865},{\"x\":71.1033416538647,\"z\":-1060.8287315118755,\"r\":2.0269613679363374,\"d\":0.2635049778317239},{\"x\":43.03862785139666,\"z\":-1311.3712392221455,\"r\":1.9680660193618744,\"d\":0.2558485825170437},{\"x\":-71.12702649868375,\"z\":-1900.237603210261,\"r\":2.1939626715508265,\"d\":0.28521514730160746},{\"x\":-60.34052445527751,\"z\":-2360.581396558174,\"r\":1.9973767992514562,\"d\":0.2596589839026893},{\"x\":18.767259541177403,\"z\":-1560.289872010166,\"r\":2.193923531081019,\"d\":0.2852100590405325},{\"x\":19.271883592278364,\"z\":-2320.504382531311,\"r\":2.148241323777913,\"d\":0.2792713720911287},{\"x\":11.21736605886567,\"z\":-287.4806774422944,\"r\":2.7110063539671234,\"d\":0.35243082601572606},{\"x\":73.46927465340731,\"z\":-713.3465650915984,\"r\":2.3040338006128462,\"d\":0.29952439407967},{\"x\":66.99409208019064,\"z\":-208.87175340140962,\"r\":2.1129746181685576,\"d\":0.2746867003619125},{\"x\":-78.99905579486548,\"z\":-1577.4773102262075,\"r\":1.9599828917548703,\"d\":0.25479777592813313},{\"x\":95.19035590988774,\"z\":-1804.3541863498883,\"r\":2.0957297068191774,\"d\":0.2724448618864931},{\"x\":112.79272998857728,\"z\":-993.1910491874985,\"r\":2.310452297979601,\"d\":0.30035879873734816},{\"x\":86.31296016826545,\"z\":-2807.570827884162,\"r\":1.9881282951766706,\"d\":0.2584566783729672},{\"x\":98.73693214402971,\"z\":-428.01684488398223,\"r\":2.0240283992057844,\"d\":0.263123691896752},{\"x\":41.25767932112912,\"z\":-2667.632073924092,\"r\":1.9346262596824668,\"d\":0.2515014137587207},{\"x\":44.71286241634556,\"z\":-1574.4494677500204,\"r\":2.4857363894193063,\"d\":0.32314573062450985}]"), w = [], T = 17882, E = () => (T = Math.imul(T, 1664525) + 1013904223 | 0, (T >>> 0) / 4294967296), ze = [
	{
		x: 0,
		z: 0
	},
	{
		x: -106,
		z: -720
	},
	{
		x: 106,
		z: -1320
	},
	{
		x: 0,
		z: -1880
	},
	{
		x: 0,
		z: -2200
	},
	{
		x: 64,
		z: -1730
	}
], D = [];
for (let e = 0; e < 3600; e++) {
	let e = (E() - .5) * 230, t = -75 - E() * 2090, n = 2 + E() ** 2 * 19;
	if (ze.some((r) => Math.hypot(e - r.x, t - r.z) < n * 1.5 + 15) || D.some((r) => Math.hypot(r.x - e, r.z - t) < (r.r + n) * 1.25 + 5)) continue;
	let r = {
		x: e,
		z: t,
		r: n,
		d: n * (.12 + E() * .09),
		rim: E() < .45 ? 0 : .1 + E() * .5
	};
	D.push(r), w.push(r);
}
for (let e = 0; e < 1100; e++) {
	let e = (E() - .5) * 3400, t = 200 - E() * 3200, n = 12 + E() ** 2 * 105;
	if (Math.abs(e) - n * 1.6 < 145) continue;
	let r = w.length;
	w.push({
		x: e,
		z: t,
		r: n,
		d: n * (.09 + E() * .1),
		rim: E() * .7
	}), n > 45 && w.push({
		x: e + n * .25,
		z: t - n * .12,
		r: n * .28,
		d: n * .055,
		rim: .15,
		parent: r
	});
}
for (let e = 0; e < D.length; e += 17) {
	let t = D[e];
	t.r > 10 && w.push({
		x: t.x + t.r * .2,
		z: t.z - t.r * .1,
		r: t.r * .28,
		d: t.d * .35,
		rim: .08,
		parent: e
	});
}
var Be = /* @__PURE__ */ new Map(), O = 160;
for (let e of w) for (let t = Math.floor((e.x - e.r * 1.5) / O); t <= Math.floor((e.x + e.r * 1.5) / O); t++) for (let n = Math.floor((e.z - e.r * 1.5) / O); n <= Math.floor((e.z + e.r * 1.5) / O); n++) {
	let r = t + "," + n, i = Be.get(r) || [];
	i.push(e), Be.set(r, i);
}
new Map(w.map((e, t) => [e, t]));
//#endregion
//#region src/systems/mercurySensors.ts
var Ve = 2.4;
Ve * 1.5;
var He = Re, Ue = /* @__PURE__ */ new Map();
He.forEach((e, t) => {
	for (let n = Math.floor((e.x - e.r) / 32); n <= Math.floor((e.x + e.r) / 32); n++) for (let r = Math.floor((e.z - e.r) / 32); r <= Math.floor((e.z + e.r) / 32); r++) {
		let e = n + "," + r, i = Ue.get(e) || [];
		i.push(t), Ue.set(e, i);
	}
}), Ve / 4;
//#endregion
//#region src/systems/duskPlayground.ts
var k = {
	difficulty: "medium",
	scale: .75,
	depth: 1,
	rim: 1,
	speed: 30,
	measurements: !1,
	safeWidth: 80,
	thermalLimit: 5,
	thermalRecovery: 1,
	mode: "short",
	width: 240,
	density: 1,
	variation: .5,
	orbCount: 4,
	orbInset: 20
};
function We(e = {}) {
	let t = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.max(t, Math.min(n, e)) : r;
	return {
		orbCount: e.orbCount === 6 ? 6 : e.orbCount === 5 ? 5 : 4,
		orbInset: t(e.orbInset, 8, 25, 20),
		difficulty: e.difficulty === "easy" || e.difficulty === "hard" ? e.difficulty : "medium",
		mode: e.mode === "full" ? "full" : "short",
		width: t(e.width, 180, 320, 240),
		density: t(e.density, .5, 1.5, 1),
		variation: t(e.variation, 0, 1, k.variation),
		scale: t(e.scale, .75, 1.5, k.scale),
		depth: t(e.depth, .25, 2, 1),
		rim: t(e.rim, .25, 2, 1),
		safeWidth: t(e.safeWidth, 24, 100, k.safeWidth),
		thermalLimit: t(e.thermalLimit, 2, 10, 5),
		thermalRecovery: t(e.thermalRecovery, .25, 3, 1),
		speed: t(e.speed, 12, 35, 30),
		measurements: typeof e.measurements == "boolean" ? e.measurements : !1
	};
}
//#endregion
//#region node_modules/astronomy-engine/esm/astronomy.js
var A = 149597870.69098932, Ge = 365.24217, Ke = /* @__PURE__ */ new Date("2000-01-01T12:00:00Z");
2 * Math.PI, 180 / Math.PI * 3600;
var qe = 10800 * 60;
2 * qe;
var Je = qe / Math.PI;
-.17 - 5 * Math.log10(Je), 695700 / A;
var j = .996647180302104;
j * j;
var Ye = 6378.1366;
Ye / A, Ye * j, 1738.1 / A, 1736 / A;
var M;
(function(e) {
	e.Sun = "Sun", e.Moon = "Moon", e.Mercury = "Mercury", e.Venus = "Venus", e.Earth = "Earth", e.Mars = "Mars", e.Jupiter = "Jupiter", e.Saturn = "Saturn", e.Uranus = "Uranus", e.Neptune = "Neptune", e.Pluto = "Pluto", e.SSB = "SSB", e.EMB = "EMB", e.Star1 = "Star1", e.Star2 = "Star2", e.Star3 = "Star3", e.Star4 = "Star4", e.Star5 = "Star5", e.Star6 = "Star6", e.Star7 = "Star7", e.Star8 = "Star8";
})(M || (M = {})), M.Star1, M.Star2, M.Star3, M.Star4, M.Star5, M.Star6, M.Star7, M.Star8;
var Xe;
(function(e) {
	e[e.From2000 = 0] = "From2000", e[e.Into2000 = 1] = "Into2000";
})(Xe || (Xe = {}));
function Ze(e) {
	var t, n, r, i, a, o, s;
	let c = 2e3 + (e - 14) / Ge;
	return c < -500 ? (t = (c - 1820) / 100, -20 + 32 * t * t) : c < 500 ? (t = c / 100, n = t * t, r = t * n, i = n * n, a = n * r, o = r * r, 10583.6 - 1014.41 * t + 33.78311 * n - 5.952053 * r - .1798452 * i + .022174192 * a + .0090316521 * o) : c < 1600 ? (t = (c - 1e3) / 100, n = t * t, r = t * n, i = n * n, a = n * r, o = r * r, 1574.2 - 556.01 * t + 71.23472 * n + .319781 * r - .8503463 * i - .005050998 * a + .0083572073 * o) : c < 1700 ? (t = c - 1600, n = t * t, r = t * n, 120 - .9808 * t - .01532 * n + r / 7129) : c < 1800 ? (t = c - 1700, n = t * t, r = t * n, i = n * n, 8.83 + .1603 * t - .0059285 * n + 13336e-8 * r - i / 1174e3) : c < 1860 ? (t = c - 1800, n = t * t, r = t * n, i = n * n, a = n * r, o = r * r, s = r * i, 13.72 - .332447 * t + .0068612 * n + .0041116 * r - 37436e-8 * i + 121272e-10 * a - 1.699e-7 * o + 875e-12 * s) : c < 1900 ? (t = c - 1860, n = t * t, r = t * n, i = n * n, a = n * r, 7.62 + .5737 * t - .251754 * n + .01680668 * r - .0004473624 * i + a / 233174) : c < 1920 ? (t = c - 1900, n = t * t, r = t * n, i = n * n, -2.79 + 1.494119 * t - .0598939 * n + .0061966 * r - 197e-6 * i) : c < 1941 ? (t = c - 1920, n = t * t, r = t * n, 21.2 + .84493 * t - .0761 * n + .0020936 * r) : c < 1961 ? (t = c - 1950, n = t * t, r = t * n, 29.07 + .407 * t - n / 233 + r / 2547) : c < 1986 ? (t = c - 1975, n = t * t, r = t * n, 45.45 + 1.067 * t - n / 260 - r / 718) : c < 2005 ? (t = c - 2e3, n = t * t, r = t * n, i = n * n, a = n * r, 63.86 + .3345 * t - .060374 * n + .0017275 * r + 651814e-9 * i + 2373599e-11 * a) : c < 2050 ? (t = c - 2e3, 62.92 + .32217 * t + .005589 * t * t) : c < 2150 ? (t = (c - 1820) / 100, -20 + 32 * t * t - .5628 * (2150 - c)) : (t = (c - 1820) / 100, -20 + 32 * t * t);
}
var Qe = Ze;
function $e(e) {
	return e + Qe(e) / 86400;
}
var et = class e {
	constructor(t) {
		if (t instanceof e) {
			this.date = t.date, this.ut = t.ut, this.tt = t.tt;
			return;
		}
		let n = 1e3 * 3600 * 24;
		if (t instanceof Date && Number.isFinite(t.getTime())) {
			this.date = t, this.ut = (t.getTime() - Ke.getTime()) / n, this.tt = $e(this.ut);
			return;
		}
		if (Number.isFinite(t)) {
			this.date = new Date(Ke.getTime() + t * n), this.ut = t, this.tt = $e(this.ut);
			return;
		}
		throw "Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date.";
	}
	static FromTerrestrialTime(t) {
		let n = new e(t);
		for (;;) {
			let e = t - n.tt;
			if (Math.abs(e) < 1e-12) return n;
			n = n.AddDays(e);
		}
	}
	toString() {
		return this.date.toISOString();
	}
	AddDays(t) {
		return new e(this.ut + t);
	}
};
function tt(e) {
	return e instanceof et ? e : new et(e);
}
var nt = class {
	constructor(e, t, n, r) {
		this.x = e, this.y = t, this.z = n, this.t = r;
	}
	Length() {
		return Math.hypot(this.x, this.y, this.z);
	}
}, N = class {
	constructor(e) {
		this.rot = e;
	}
};
new N([
	[
		.999432765338654,
		-.0336771074697641,
		0
	],
	[
		.0303959428906285,
		.902057912352809,
		.430543388542295
	],
	[
		-.0144994559663353,
		-.430299169409101,
		.902569881273754
	]
]);
var P;
(function(e) {
	e[e.Pericenter = 0] = "Pericenter", e[e.Apocenter = 1] = "Apocenter";
})(P || (P = {}));
function rt(e, t) {
	return new nt(e.rot[0][0] * t.x + e.rot[1][0] * t.y + e.rot[2][0] * t.z, e.rot[0][1] * t.x + e.rot[1][1] * t.y + e.rot[2][1] * t.z, e.rot[0][2] * t.x + e.rot[1][2] * t.y + e.rot[2][2] * t.z, t.t);
}
function it() {
	return new N([
		[
			1,
			0,
			0
		],
		[
			0,
			.9174821430670688,
			-.3977769691083922
		],
		[
			0,
			.3977769691083922,
			.9174821430670688
		]
	]);
}
var F;
(function(e) {
	e.Penumbral = "penumbral", e.Partial = "partial", e.Annular = "annular", e.Total = "total";
})(F || (F = {}));
var I;
(function(e) {
	e[e.Invalid = 0] = "Invalid", e[e.Ascending = 1] = "Ascending", e[e.Descending = -1] = "Descending";
})(I || (I = {})), Math.PI / 180, Math.PI / 180;
var L = {
	source: "JPL Horizons",
	frame: "ICRF",
	center: "Saturn center (500@699)",
	units: "km, km/s",
	timeScale: "UT",
	start: "2026-11-13T00:00:00.000Z",
	end: "2026-11-20T00:00:00.000Z",
	stepSeconds: 3600,
	moons: /* @__PURE__ */ JSON.parse("{\"titan\":[[35935.18466553114,-1210013.31394593,77972.98761861015,5.581811264441935,0.2891285602832531,-0.513986912068465],[56023.82919553209,-1208805.75369965,76111.97483676011,5.578289572637679,0.3817442353718489,-0.5198866872498875],[76097.01563511553,-1207264.727987413,74229.96589970787,5.573222928091276,0.4743827915729254,-0.5256511050605276],[96149.17693681522,-1205390.201622475,72327.4517227254,5.566608508033434,0.5670179907409929,-0.531278154611074],[116174.7367150325,-1203182.234130416,70404.93040471828,5.558443947985946,0.659623454522315,-0.5367658560398957],[136168.1109035995,-1200640.980237651,68462.9071146836,5.548727347479388,0.752172673643786,-0.5421122616849087],[156123.7094399966,-1197766.690324532,66501.89397324131,5.537457275429083,0.8446390178942945,-0.5473154572927527],[176035.9379613673,-1194559.710842224,64522.40993042295,5.524632774953504,0.9369957466394083,-0.5523735632359612],[195899.1995197447,-1191020.484690827,62524.98063882176,5.510253367330662,1.029216019539529,-0.5572847356829101],[215707.8963094072,-1187149.551559636,60510.13832276231,5.494319054714471,1.12127290665612,-0.5620471676155423],[235456.4313978407,-1182947.548234795,58478.42164465419,5.476830321163703,1.213139396527151,-0.5666590895273985],[255139.2104631574,-1178415.208883344,56430.37556909573,5.45778813146767,1.304788400034596,-0.5711187695554178],[274750.6435159897,-1173553.365337052,54366.55122870371,5.437193927822149,1.396192747517768,-0.5754245128074036],[294285.1466730508,-1168362.947311447,52287.50578069616,5.415049664109736,1.487325234486461,-0.5795746679492845],[313737.1439261498,-1162844.98262338,50193.80226439721,5.39135776616547,1.578158571300054,-0.5835676194258207],[333101.0689528965,-1157000.597335036,48086.00944931982,5.366121181138734,1.668665457031616,-0.587401797800651],[352371.3669209192,-1150831.015895457,45964.70168431199,5.339343348783665,1.758818537471102,-0.5910756735024331],[371542.4962911202,-1144337.561291809,43830.45874844176,5.31102821585126,1.848590426291516,-0.5945877596425221],[390608.9306554002,-1137521.655136514,41683.86569416402,5.281180243642148,1.937953720631188,-0.5979366138071058],[409565.160600749,-1130384.817702681,39525.5126844833,5.249804412013097,2.026881013357342,-0.6011208392692793],[428405.6955789426,-1122928.667920818,37355.99482696391,5.216906221923541,2.115344903604097,-0.6041390859214684],[447125.0657846541,-1115154.923339005,35175.91200458819,5.182491697664404,2.203318006778975,-0.6069900511216482],[465717.8240474269,-1107065.400044502,32985.86870290147,5.146567389257323,2.290772964828411,-0.6096724805625082],[484178.5477265405,-1098662.012549809,30786.47383463062,5.109140375114734,2.37768245714308,-0.612185169208784],[502501.8406193666,-1089946.773636406,28578.34056035825,5.070218264760688,2.464019212327413,-0.614526962309182],[520682.334875559,-1080921.794156319,26362.08610588902,5.029809201329648,2.549756020780384,-0.6166967564600944],[538714.6929253988,-1071589.282784197,24138.33157501238,4.987921863513113,2.634865747977045,-0.6186935006866432],[556593.6094083328,-1061951.545723323,21907.70175906222,4.944565466726471,2.719321348153208,-0.6205161974997019],[574313.813104116,-1052010.986362173,19670.82494277303,4.899749763333772,2.803095878134722,-0.6221639038929497],[591870.0688682904,-1041770.104878411,17428.33270603269,4.853485041883304,2.886162511048603,-0.623635732251705],[609257.1795579413,-1031231.497797064,15180.85972321685,4.805782125464194,2.96849454960794,-0.6249308511548326],[626469.9879502822,-1020397.857502061,12929.04355984025,4.756652369357138,3.050065438794115,-0.6260484860650616],[643503.3786570248,-1009271.971700181,10673.52446624463,4.706107658220191,3.130848777832716,-0.6269879199146428],[660352.2800230697,-997856.7228464439,8414.945170013129,4.65416040312901,3.210818331373155,-0.6277484936027644],[677011.6660147748,-986155.087530717,6153.950666716636,4.600823538742901,3.289948039947868,-0.6283296064305026],[693476.5581035899,-974170.1358243031,3891.188008488409,4.546110520817556,3.368212029874694,-0.6287307165035854],[709742.0271366225,-961905.0305950143,1627.306091832851,4.490035324248806,3.44558462277503,-0.6289513411340396],[725803.1952012652,-949363.0267883566,-637.0445560537754,4.432612441673315,3.522040345015466,-0.6289910572702055],[741655.237490993,-936547.4706702273,-2901.211993347208,4.373856882516876,3.597553937419188,-0.6288495019781163],[757293.3841603016,-923461.7990399726,-5164.543080382144,4.313784172316806,3.672100365510633,-0.6285263729878909],[772712.9221850521,-910109.5383987428,-7426.383699652513,4.252410351928277,3.745654830661461,-0.6280214293069064],[787909.1972139521,-896494.3040800847,-9686.078977373452,4.189751976259457,3.818192782283352,-0.6273344918876883],[802877.615414099,-882619.7993347098,-11942.97350750957,4.125826112114662,3.889689931161636,-0.626465444324151],[817613.645311629,-868489.8143607839,-14196.41157904971,4.060650334823769,3.960122263815336,-0.6254142335356935],[832112.8196105327,-854108.2252882044,-16445.73740452671,3.994242723651142,4.029466057407013,-0.624180870388562],[846370.737000479,-839478.9931022577,-18690.29535169342,3.92662185627906,4.097697894494006,-0.6227654301955923],[860383.0639396708,-824606.1625209724,-20929.43017594546,3.857806803416663,4.164794676329128,-0.6211680530369483],[874145.536421291,-809493.8608298694,-23162.48725350213,3.787817125419569,4.230733632947908,-0.6193889438524498],[887653.9617404656,-794146.2966847391,-25388.81281520521,3.716672874723275,4.295492327695398,-0.6174283724050735],[900904.2203510012,-778567.7589358186,-27607.75419190725,3.644394643830742,4.359048643172414,-0.6152866805874019],[913892.2675779053,-762762.6153802631,-29818.66004981592,3.571003426244899,4.421380859582529,-0.6129642688320163],[926614.1352144027,-746735.3112559794,-32020.88063042677,3.496520714999827,4.482467658704501,-0.6104616109410546],[939065.9332735835,-730490.3678734141,-34213.76799961757,3.420968470732384,4.542288102439551,-0.607779247030471],[951243.8516482208,-714032.3811926949,-36396.67628899424,3.344369107160102,4.600821659245749,-0.6049177845479293],[963144.1617142264,-697366.0203298307,-38568.96193840999,3.266745477750887,4.658048222228351,-0.6018778985752192],[974763.2178945437,-680496.0259989053,-40729.98393992506,3.188120863424961,4.713948122254617,-0.5986603317243334],[986097.459174118,-663427.2089213727,-42879.10407983228,3.108518961178803,4.76850213829154,-0.5952658938342276],[997143.4105812906,-646164.4481918598,-45015.68718056858,3.027963873303634,4.821691506482057,-0.5916954615881356],[1007897.684625131,-628712.6896213106,-47139.10134007456,2.946480097025089,4.873497928755144,-0.587949978119654],[1018356.98270165,-611076.9440400818,-49248.71817088655,2.864092514242723,4.923903581453329,-0.5840304526291252],[1028518.096457324,-593262.2855790105,-51343.9130367475,2.780826381257879,4.972891124058856,-0.579937960014442],[1038377.909120865,-575273.8499095343,-53424.06528901082,2.696707318258687,5.020443708035221,-0.5756736404994243],[1047933.396791251,-557116.8324614465,-55488.55850056935,2.611761298560382,5.066544985603564,-0.5712386992464012],[1057181.629691654,-538796.486599823,-57536.78069943448,2.52601463747701,5.111179118353809,-0.5666344059324184],[1066119.773377686,-520318.1217811208,-59568.12459961642,2.439493980923678,5.15433078550687,-0.5618620942822654],[1074745.089908997,-501687.1016705474,-61581.98783131855,2.352226293703829,5.195985191788504,-0.5569231615489041],[1083054.93897359,-482908.8422416747,-63577.77316809675,2.264238847637405,5.236128074835436,-0.5518190679481404],[1091046.778973698,-463988.8098402939,-65554.8887529742,2.17555920950864,5.274745712202705,-0.5465513360499714],[1098718.168063729,-444932.5192336513,-67512.74832125058,2.086215228986882,5.311824927996096,-0.5411215501427801],[1106066.765148886,-425745.531626281,-69450.77142203372,1.996235026464963,5.347353099267654,-0.5355313555767325],[1113090.330835888,-406433.4526632191,-71368.38363635329,1.905646980912825,5.38131816223454,-0.5297824581017154],[1119786.72834375,-387001.9304008172,-73265.016793911,1.814479717614528,5.413708618444374,-0.5238766231991152],[1126153.924366464,-367456.6532656475,-75140.10918640211,1.722762095804231,5.444513540893865,-0.517815675411501],[1132189.989894264,-347803.3479811472,-76993.10577940551,1.630523195987902,5.473722580123444,-0.5116014976539923],[1137893.100985204,-328047.7774828668,-78823.45842074703,1.537792306905358,5.501325970170851,-0.505236030494962],[1143261.539492024,-308195.7388023165,-80630.6260471566,1.444598911890986,5.527314534261312,-0.4987212713739359],[1148293.693735736,-288253.0609416185,-82414.07488698835,1.350972674616321,5.551679689985351,-0.4920592737336585],[1152988.059129438,-268225.6027202799,-84173.27866057031,1.256943424076132,5.574413453735789,-0.4852521460315227],[1157343.238744394,-248119.2506176402,-85907.71877586617,1.162541139005344,5.595508444120528,-0.4783020506185671],[1161357.943820978,-227939.9165985571,-87616.8845204468,1.067795931945029,5.614957884177186,-0.4712112024826782],[1165030.994222337,-207693.5359333609,-89300.27324873258,0.9727380335749333,5.632755602329559,-0.4639818678949233],[1168361.318832318,-187386.0650230819,-90957.39056375544,0.8773977783269188,5.648896032282703,-0.4566163630509208],[1171347.955907814,-167023.4792160809,-92587.7504950824,0.7818055927021141,5.663374212461879,-0.4491170528651602],[1173990.053395358,-146611.7706366799,-94190.8756721816,0.6859919885520375,5.676185786121998,-0.4414863501901151],[1176286.869238277,-126156.9459986765,-95766.29749716641,0.5899875632008147,5.687327003989084,-0.4337267157712926],[1178237.771585924,-105665.0244193536,-97313.55630973626,0.4938229368522742,5.696794725788465,-0.4258406536644102],[1179842.238985552,-85142.0352181001,-98832.2015511493,0.3975288141367084,5.704586422952334,-0.4178307155659023],[1181099.86048752,-64594.01572645806,-100321.7919198692,0.3011358920317836,5.710700172921206,-0.4096994934454535],[1182010.335733216,-44027.00909605969,-101781.8955254021,0.2046749074123605,5.715134666865755,-0.4014496233976145],[1182573.475044608,-23447.06208044583,-103212.0900435207,0.1081766086808484,5.717889211071135,-0.3930837834979102],[1182789.199428341,-2860.222825818378,-104611.9628639186,0.01167173621905639,5.718963726564025,-0.384604692125225],[1182657.540519558,17727.4613427132,-105981.1112329293,-0.08480899229366212,5.718358748369676,-0.3760151066036411],[1182178.640477315,38309.94613263082,-107319.1423917295,-0.1812348943531057,5.716075425064925,-0.3673178220414655],[1181352.751836456,58881.19248861172,-108625.673710156,-0.2775753346134669,5.712115518800636,-0.3585156702638451],[1180180.237315499,79435.16880400773,-109900.3328171183,-0.3737997374603135,5.706481405646837,-0.3496115187482967],[1178661.569577293,99965.85313367246,-111142.7577270744,-0.4698776006233278,5.699176075937725,-0.3406082695015089],[1176797.330939048,120467.2354013332,-112352.5969619174,-0.5657785098922631,5.690203134232937,-0.3315088578370548],[1174588.213027203,140933.3196116918,-113529.5096686192,-0.6614721548289213,5.679566798522245,-0.3223162510252986],[1172035.016374279,161358.1260578269,-114673.1657317613,-0.7569283451314048,5.667271898377524,-0.3130334468122052],[1169138.649956957,181735.6935136578,-115783.245880166,-0.8521170272411969,5.653323871866054,-0.3036634718187745],[1165900.130673786,202060.0814190347,-116859.4417879247,-0.947008300867304,5.637728761148568,-0.2942093798360831],[1162320.582763949,222325.3720466492,-117901.4561691304,-1.041572435060527,5.620493206811688,-0.2846742500471359],[1158401.237170432,242525.6726404357,-118909.0028658131,-1.135779883546524,5.601624441090944,-0.2750611852113863],[1154143.430848568,262655.117533956,-119881.8069296389,-1.229601299202358,5.581130280203123,-0.2653733098401451],[1149548.606024018,282707.8702399614,-120819.6046970585,-1.323007547571799,5.559019116065572,-0.2556137683970495],[1144618.309405166,302678.1255034897,-121722.1438577818,-1.415969719405577,5.535299907695281,-0.245785723552552],[1139354.19135067,322560.1113298073,-122589.183517378,-1.508459142372698,5.509982172537336,-0.2358923545048851],[1133758.004996009,342348.0909812962,-123420.4942539522,-1.600447392061305,5.483075977933876,-0.2259368553791429],[1127831.605343093,362036.3649381801,-124215.8581689504,-1.691906302421269,5.454591932867263,-0.2159224337060857],[1121576.948311368,381619.2728359863,-124975.0689328667,-1.782807975889837,5.4245411799901,-0.2058523089635061],[1114996.089752671,401091.1953746973,-125697.9318257711,-1.873124793339204,5.392935387875305,-0.1957297111634659],[1108091.184432343,420446.5561943606,-126384.2637725803,-1.962829423942647,5.359786743335167,-0.1855578794634753],[1100864.484972697,439679.8237292986,-127033.8933735717,-2.051894835075817,5.325107943572367,-0.1753400607694559],[1093318.340762166,458785.5130295759,-127646.6609296858,-2.140294302186205,5.288912187958561,-0.165079508315432],[1085455.196827607,477758.1875557515,-128222.4184627789,-2.228001418562556,5.251213169283838,-0.1547794802091206],[1077277.59267445,496592.4609349063,-128761.0297304071,-2.314990104771631,5.212025064537919,-0.1444432379659419],[1068788.161091544,515282.9986887948,-129262.370235559,-2.401234617565461,5.17136252556768,-0.1340740450784629],[1059989.626925205,533824.5199292953,-129726.3272314385,-2.486709557941445,5.129240670488996,-0.1236751657290957],[1050884.805828818,552211.7990210154,-130152.7997219778,-2.571389878045732,5.085675077449088,-0.1132498638227897],[1041476.602987097,570439.6672354699,-130541.6984599779,-2.655250886758252,5.040681783266918,-0.1028014025959303],[1031768.011824564,588503.0144109506,-130892.9459453325,-2.738268253559135,4.994277289190663,-0.09233304505060023],[1021762.112697772,606396.790470508,-131206.476409173,-2.820418023785576,4.946478462979196,-0.08184804376647145],[1011462.071417608,624116.00699996,-131482.2357919473,-2.901676666182664,4.897302691399596,-0.07134965186048656],[1000871.137869922,641655.738787673,-131720.1817248687,-2.982021010941092,4.846767709695174,-0.06084111153885572],[989992.6446223903,659011.1252413784,-131920.2834998819,-3.061428295895192,4.794891677580908,-0.05032565818153035],[978830.0054356419,676177.3718699504,-132082.5220393867,-3.139876177620499,4.741693155076733,-0.0398065173705791],[967386.7137412726,693149.7516927847,-132206.889857077,-3.217342738163981,4.687191084419034,-0.02928690283447215],[955666.3411038085,709923.6065857271,-132293.3910123835,-3.293806489567657,4.631404775725731,-0.01877001492687609],[943672.5356644447,726494.3485851935,-132342.0410600392,-3.369246377583806,4.574353894720346,-0.008259039374861584],[931409.0205740342,742857.4611467387,-132352.8669953543,-3.44364178526479,4.516058451435248,0.002242853857838376],[918879.5924104297,759008.5003668817,-132325.9071954659,-3.516972536752837,4.456538789192136,0.01273251168422035],[906088.1195858975,774943.096159821,-132261.2113565667,-3.589218901251449,4.395815573532153,0.0232067990151841],[893038.540735937,790656.9533993374,-132158.8404270655,-3.660361597097721,4.333909780928523,0.03366259989901378],[879734.8630956378,806145.8530170326,-132018.8665366425,-3.730381795710039,4.270842687334763,0.04409681865855192],[866181.1608623461,821405.6530592283,-131841.3729212514,-3.799261125242964,4.206635856672547,0.05450638100436947],[852381.5735436418,836432.2897050433,-131626.4538441619,-3.86698167382992,4.141311129399636,0.0648882351021928],[838340.3042990336,851221.7782386934,-131374.2145133372,-3.933525992321939,4.074890611339819,0.07523935257138804],[824061.6182681083,865770.2139872129,-131084.7709952862,-3.998877096588794,4.007396662851869,0.08555672941198458],[809549.840893366,880073.7732174394,-130758.2501257456,-4.063018469439251,3.938851888439505,0.09583738685552508],[794809.3562361429,894128.7139968943,-130394.7894174137,-4.125934062316918,3.869279126800023,0.1060783721518005],[779844.6052870854,907931.3770191123,-129994.5369649553,-4.187608296935964,3.798701441264299,0.1162767593086733],[764660.0842680938,921478.1863973616,-129557.6513473243,-4.248026067033676,3.727142110504541,0.1264296498101998],[749260.3429325536,934765.6504206575,-129084.3015276424,-4.307172740339635,3.654624619388199,0.1365341733332615],[733649.9828529443,947790.3622813199,-128574.6667503214,-4.365034160870374,3.581172649742841,0.1465874884932734],[717833.6557021455,960549.0007666013,-128028.9364354934,-4.421596651502056,3.506810070866532,0.1565867836327372],[701816.0615246225,973038.3309158371,-127447.3100704912,-4.476847016718887,3.431560929580096,0.1665292776653446],[685601.9469977063,985255.2046407246,-126829.9970981887,-4.530772545321478,3.355449439669933,0.1764122209752796],[669196.1036841854,997196.5613059611,-126177.2168020429,-4.583361012795134,3.278499970632646,0.1862328963591615],[652603.3662747659,1008859.428270035,-125489.1981875925,-4.634600682998449,3.200737035704081,0.1959886199878891],[635828.6108316858,1020240.921377899,-124766.1798607341,-4.684480308799754,3.122185279324518,0.2056767423477769],[618876.7530268508,1031338.245411722,-124008.4099024852,-4.732989131433312,3.042869464242839,0.2152946491240734],[601752.7463875045,1042148.694493261,-123216.1457408551,-4.78011687847835,2.962814458714298,0.2248397619765181],[584461.580550763,1052669.652441539,-122389.6540201537,-4.825853760733209,2.882045224374965,0.2343095391696512],[567008.2795303363,1062898.593089271,-121529.2104683305,-4.870190468752213,2.80058680559017,0.243701476035696],[549397.8999942188,1072833.080565051,-120635.0997629393,-4.913118170535368,2.71846432127788,0.2530131052799917],[531635.5295450983,1082470.769552355,-119707.6153962067,-4.954628512836618,2.635702960417425,0.2622419971887923],[513726.2849841772,1091809.405541073,-118747.0595393437,-4.994713629144702,2.552327981914296,0.2713857598943865],[495675.3106148788,1100846.824997142,-117753.7429029097,-5.033366101094641,2.468364661104122,0.2804420414986354],[477487.7765474997,1109580.955502552,-116727.9845954113,-5.070579006957489,2.383838340476684,0.2894085282922935],[459168.8770324936,1118009.815866831,-115670.1119825134,-5.106345865219864,2.298774366125544,0.298282946579515],[440723.8287907122,1126131.516212187,-114580.4605444147,-5.140660671214275,2.21319811693586,0.3070630621483416],[422157.8693193627,1133944.258053301,-113459.3737321848,-5.173517885630383,2.127134985147096,0.3157466810255728],[403476.2552314004,1141446.334322472,-112307.2028222919,-5.204912426923601,2.04061036453961,0.3243316497672158],[384684.2606167599,1148636.129360306,-111124.3067704788,-5.234839666611901,1.953649642609586,0.3328158555669465],[365787.1754167259,1155512.118881624,-109911.0520653072,-5.263295426532999,1.866278194310878,0.3411972263524454],[346790.3038058943,1162072.869919318,-108667.8125812367,-5.290275977243977,1.778521375879026,0.3494737309560666],[327698.9625788926,1168317.040744859,-107394.9694309082,-5.31577803687467,1.690404517950521,0.3576433793875801],[308518.4795412561,1174243.38076227,-106092.9108162727,-5.339798769885831,1.601952917687483,0.3657042231983053],[289254.1919055773,1179850.730371985,-104762.0318782926,-5.362335785324682,1.513191829949611,0.3736543559038086]],\"enceladus\":[[152182.4074459157,179896.2777434193,-26314.39747908774,-9.645530642852178,8.2329428144872,0.2232596497125689],[114870.8506499342,206041.9151523094,-25031.2901031205,-11.01894050621086,6.248237658541317,0.4873125910111996],[73335.32972941441,224612.130218171,-22827.82670495871,-11.98513227053826,4.037584626434149,0.7329912161313603],[29108.20960223717,234940.3981818493,-19786.66637122109,-12.50996109555208,1.683649058925503,0.9512792397817681],[-16185.26050760687,236667.2181285228,-16021.0390152627,-12.57609052274294,-0.726232735253444,1.134261287521999],[-60888.33417996297,229750.7810922734,-11670.25446507825,-12.1833609100191,-3.103469550988712,1.275405882729614],[-103374.2220037313,214465.4228207261,-6894.307093487772,-11.34846586321566,-5.361560692694983,1.369783762321575],[-142105.2224377251,191388.3700555671,-1867.818867352138,-10.10399754199838,-7.419233365009549,1.414216648249317],[-175687.404718458,161375.736692048,3226.426230027822,-8.496945912855868,-9.203261655315355,1.407355664412207],[-202919.0534438576,125529.0694485148,8204.106919950065,-6.586750863187936,-10.65088703310903,1.349692008773563],[-222831.4505846188,85153.9767931354,12885.91325107864,-4.44301014657387,-11.71178989118732,1.243505016794776],[-234720.9364011332,41712.51058540168,17103.80532960971,-2.142942265155049,-12.34958588212164,1.092754202645927],[-238171.5328209301,-3228.964141725899,20706.79290769971,0.2313051885898013,-12.54283454716645,0.9029221377230706],[-233067.7213705145,-48054.66259585915,23566.07212203704,2.595421392496209,-12.28557255869088,0.6808159775082311],[-219597.2343178616,-91155.36754123592,25579.38442801347,4.865702870040013,-11.58738495127423,0.4343345930656779],[-198243.9539420478,-130983.8503236052,26674.48373786277,6.961771726596211,-10.47302440885128,0.1722069504386411],[-169771.2014344628,-166108.1431888185,26811.61954751594,8.809184561255675,-8.981603344259769,-0.09629154323878863],[-135195.9108421492,-195261.1617815678,25984.96818132345,10.34188100004522,-7.165373953542525,-0.3616392252156845],[-95754.35161835028,-217385.2111873692,24222.96128401945,11.50442043229499,-5.088109825559725,-0.6143794728657882],[-52860.2692430308,-231669.9840720386,21587.4839151905,12.25394740150729,-2.823112804625478,-0.8454362501479917],[-8056.531956745391,-237582.7485598139,18171.93993695404,12.56182310015602,-0.4508723891656789,-1.046426522474385],[37038.39458325304,-234889.5402726146,14098.21106651083,12.41485573352283,1.943583608750551,-1.209960912641808],[80787.5756595042,-223666.3420238036,9512.569654423805,11.81606032524398,4.273591135760641,-1.32992251022998],[121594.5238823824,-204299.4731914416,4580.643934505792,10.78488192578678,6.453927780643572,-1.401712499385258],[157961.8682014555,-177474.7275696604,-518.4232581319111,9.356827143685742,8.403967412774453,-1.422450583344857],[188547.5741950356,-144155.1933123402,-5598.43799582318,7.582468342130453,10.0507917443892,-1.391118325119695],[212216.4334505806,-105548.1515610404,-10473.01567989116,5.525812528727942,11.332122361436,-1.308634680347524],[228084.5716927613,-63061.96133268884,-14962.57820572929,3.262061621287201,12.19892725935251,-1.177855277332036],[235554.8911133842,-18254.36586601217,-18901.20313532516,0.8748300004103732,12.61755669881327,-1.003490427898307],[234341.6724929018,27225.84304863667,-22143.02991310359,-1.547074423364282,12.57127760820726,-0.7919413775034851],[224483.0132401794,71701.44656444812,-24567.93600464633,-3.913162549822664,12.06110726243883,-0.5510597874808842],[206340.3424075867,113531.0548069237,-26086.22269298807,-6.134902761847835,11.10587661125769,-0.2898396867963939],[180584.8836827971,151172.1612268671,-26642.09075420951,-8.129298712211048,9.741505252086853,-0.01805667395276164],[148171.6294916885,183240.220884673,-26215.75036469409,-9.822225111031193,8.019524860520365,0.2541274676136708],[110301.9937168414,208561.1647502992,-24824.07470312312,-11.15135052632349,6.004924829936482,0.5165744963219031],[68376.90737893066,226215.116218989,-22519.78513704587,-12.06850676744541,3.773444196274019,0.7595725045792062],[23942.53077716541,235569.5887741206,-19389.22811546258,-12.54140742279447,1.408461723382107,0.974212398195667],[-21368.95456028644,236301.0083359147,-15548.87024868132,-12.554657279406,-1.002352238827582,1.152720982847464],[-65900.89011526793,228404.0067640633,-11140.69287966652,-12.11004283488117,-3.3704539414458,1.288737423846069],[-108033.478227364,212188.5217392609,-6326.707254134322,-11.22613536985212,-5.609757750449025,1.377524245762783],[-146242.5455015489,188265.2652794007,-1282.835186367897,-9.937270460336626,-7.639746244865425,1.416108447573084],[-179153.637454739,157520.559398755,3807.591314300049,-8.29199051965554,-9.388251887300441,1.403352304197336],[-205589.6879942423,121081.8694974122,8760.4626104238,-6.351049881714002,-10.79383280498628,1.339956710420031],[-224610.8749742851,80275.59335334992,13397.42223389606,-4.185085749520741,-11.80769341738662,1.228402324057726],[-235545.6400940146,36578.79552772388,17552.08378790605,-1.872054485316228,-12.39512512377121,1.072835233416316],[-238012.1940490428,-8433.3701179325,21075.7473791239,0.5054765851539289,-12.53646144616418,0.8789044842194222],[-231930.1314633249,-53142.81227708887,23842.45547269425,2.863103449842056,-12.22755511029307,0.6535587529599404],[-217522.0424989556,-95944.53224778603,25753.25365132697,5.117357864252726,-11.4797915491894,0.4048090700013975],[-195305.2415118771,-135301.892604678,26739.5460092488,7.188414874097789,-10.31965508249842,0.1414642218878154],[-166073.9449107331,-169799.5472597722,26765.45770836376,9.002686122273282,-8.787867138552754,-0.1271555272131693],[-130872.3891012435,-198192.5266227711,25829.13600115757,10.4952472698311,-6.938115652503034,-0.3915205312017194],[-90959.59964484067,-219450.036138389,23962.94482667371,11.61204030213373,-4.835387853188866,-0.6422036910110182],[-47766.71695434513,-232792.5714475433,21232.5279890075,12.31179916390264,-2.553934377298711,-0.8701957292957684],[-2847.977547011959,-237721.0881506785,17734.74253031762,12.56763504070292,-0.174892485062222,-1.067216296627459],[42173.29015891693,-234037.0511485271,13594.49263823475,12.3682103633835,2.216394438744934,-1.226012077038881],[85662.05880320814,-221852.3786657393,8960.528849157405,11.71843633512671,4.533299107096155,-1.340631728689272],[126030.550840032,-201588.5445492435,4000.315894331873,10.63962961218655,6.69099661736613,-1.406666414416306],[161796.6948154673,-173964.4203379318,-1105.885571818346,9.169074473451357,8.609615377810087,-1.421443995599331],[191639.8812801038,-139972.8365180797,-6171.535130032394,7.358957040425761,10.21733149134534,-1.384165100208635],[214451.7394217993,-100846.3109784147,-11010.69783068056,5.274666747361445,11.45326859398528,-1.295970499467898],[229379.6998767749,-58012.90733086297,-15445.0356433147,2.992495453729371,12.27005694196895,-1.159931648304073],[235861.2883504846,-13043.71038631888,-19310.6190603061,0.5968037060433594,12.63590845497834,-0.9809598204834761],[233647.4166734511,32406.10172042097,-22464.26425232654,-1.823236672146675,12.5360797078112,-0.7656338032132236],[222813.397706993,76660.19479929865,-24789.11019401964,-4.177178406239793,11.97362258643881,-0.5219512562243654],[203756.986454896,118085.3372943273,-26199.17804319039,-6.376940149718839,10.96936131964995,-0.2590140822043543],[177183.401447789,155154.1558940245,-26642.70102207931,-8.340367085957093,9.561082496808826,0.01333716239969982],[144077.9457627349,186503.6101145469,-26104.07365469886,-9.994531325825164,7.801977874805893,0.2849214664564011],[105667.4697796817,210986.6342905743,-24604.33939802679,-11.27860126371597,5.758420468987377,0.5456275481520612],[63372.49903231631,227714.7520974099,-22200.21198029668,-12.14614096964456,3.507201656738469,0.7858147814257027],[18752.24741143371,236090.0100256905,-18981.69913037782,-12.56675518628599,1.132383012059911,0.9966861308422869],[-26555.02523193001,235825.1289796306,-15068.46018272642,-12.52701707148768,-1.278070653795728,1.170615487872357],[-70893.68046455155,226951.3904330678,-10605.08640541512,-12.03067578228496,-3.635712203954058,1.301417634506103],[-112651.8871924286,209814.3477875936,-5755.525725640037,-11.09818751292526,-5.85493008773285,1.38455223173192],[-150319.982930859,185057.9852081106,-696.9002912051617,-9.765627968054316,-7.856028614188008,1.417256800812511],[-182543.9364039909,153598.3754150912,4387.026582591954,-8.083074791010482,-9.567966901600133,1.398608900511506],[-208172.1861824019,116588.2059053368,9312.485002743268,-6.112562792863896,-10.93068322122135,1.329521184235644],[-226294.5076496628,75373.75600969383,13902.20296596888,-3.925717313656593,-11.89695914486898,1.21267513921903],[-236271.9318150932,31446.02761110243,17991.57218396406,-1.601165545677254,-12.43380135005803,1.0524004118555],[-237757.081532026,-13612.22231231677,21434.29245889462,0.778184472408883,-12.52333716075663,0.85450700837445],[-230704.5924033555,-58181.80955271507,24107.33801460316,3.127919386180841,-12.16323255583594,0.6260775806919472],[-215371.5448531979,-100663.1192314462,25915.11458228753,5.364884106669921,-11.36664868196146,0.3752266699664987],[-192308.0561538455,-139531.1432591895,26792.70000735458,7.409875893754292,-10.16175569500816,0.1108333444061792],[-162338.3777393486,-173387.9988153463,26708.08354114887,9.190216582548,-8.590822438087713,-0.1577467544023551],[-126533.0291014996,-201011.4319604372,25663.3399853022,10.64215120966116,-6.708899062762672,-0.4209842835956496],[-86172.69200223923,-221397.8714636605,23694.69481723047,11.71301714135664,-4.582109793838771,-0.6694885619894922],[-42704.79071718115,-233798.6692675799,20871.45789508839,12.36313018782254,-2.285580526880515,-0.8943220157882572],[2306.11744704568,-237748.266375659,17293.83335012068,12.56732584900139,0.09897201023474193,-1.087309880127866],[47232.77150167015,-233083.1287542668,13089.63476063352,12.31607990944569,2.485944073118311,-1.241335543196802],[90442.8139142433,-219950.5126565568,8409.97943263365,11.61614990128986,4.788784541240784,-1.35061192177304],[130357.7554935564,-198806.3327210934,3424.064194228977,10.49067209283889,6.923091248420064,-1.410917601609643],[165511.2149960314,-170401.7594202335,-1686.825692928315,8.978656524224931,8.809758107751074,-1.419784984105014],[194604.2170825657,-135758.5719976475,-6735.882110488741,7.133854824420909,10.37805313939934,-1.376629447073035],[216555.2759582616,-96133.76073142125,-11537.68250625627,5.022997692352398,11.56848889124172,-1.282809061337936],[230543.0415790617,-52974.38981760883,-15915.17570910661,2.723434227531067,12.33533819316104,-1.141606809802263],[236039.474432845,-7864.258773323131,-19706.45719198897,0.320246390177259,12.64865187802659,-0.9581310587865901],[232831.8527771872,37535.60987061168,-22771.03883450725,-2.097047508564915,12.49565188591335,-0.739134756969133],[221032.3915698969,81550.22245996774,-24995.32919058312,-4.438051429219875,11.88140258053089,-0.4927590051764947],[201074.8369995211,122554.8913794301,-26297.06989785359,-6.615138290619138,10.82870335458449,-0.2282117662839724],[173698.0536286343,159037.7028348183,-26628.52113776568,-8.546998250045636,9.377193572870835,0.04460291852275466],[139917.2929644836,189657.4004628151,-25978.25119262682,-10.16190438731773,7.581712167570172,0.3154862649664961],[100984.4679351294,213294.1519127559,-24371.45757428458,-11.4005294255461,5.51000300062331,0.5743556311602999],[58339.30153444434,229091.0682404514,-21868.82356035434,-12.21818023165962,3.23989637133749,0.8116439084797481],[13553.6167949991,236484.8604841292,-18563.98611317877,-12.58636384376093,0.8561184637422545,1.018668835103797],[-31728.72895390135,235224.5947151417,-14579.7538761406,-12.49363225504062,-1.553096558946761,1.187954861082319],[-75853.63728578392,225378.1593662024,-10063.27255170906,-11.94570866588698,-3.899424707419094,1.313495487189892],[-117217.7929295299,207326.5894814116,-5180.362951475043,-10.96493712722656,-6.097752293958068,1.390948874486713],[-154326.5798644545,181746.9303248241,-109.2825910835465,-9.589122820109742,-8.069223811639358,1.417762362329712],[-185846.866584196,149584.7382277448,4965.833644225714,-7.869857474743335,-9.743937980711765,1.393226794561716],[-210652.9878933932,112017.6165972125,9861.60760557881,-5.870431485972135,-11.06322219883716,1.318464450858833],[-227864.6216533356,70411.39358249723,14401.89696599635,-3.663435980827908,-11.98144104591988,1.196356072370672],[-236875.6235856206,26270.65912659714,18423.91237783302,-1.328153105918222,-12.4673200109826,1.031414001965268],[-237373.2202608367,-18814.58713039833,21783.79221444171,1.052177036108258,-12.5047833398378,0.8296089572260164],[-229347.2580390685,-63224.44363610562,24361.48133775908,3.39313594703437,-12.09331610735252,0.598157795618859],[-213089.4622942694,-105365.0854596341,26064.78599119962,5.611886817984626,-11.24786664936541,0.3452791374316349],[-189182.8826017925,-143723.5918031184,26832.50060701463,7.62985763480756,-9.99830779491482,0.07992314714902168],[-158481.896443124,-176920.0676917121,26636.52416133862,9.375294812123617,-8.388475454274094,-0.1885186532816855],[-122083.3296095317,-203755.570999305,25482.90450337196,10.78563608785068,-6.474802668909687,-0.4505178042696549],[-81289.43914762516,-223254.4217678404,23411.77004900124,11.80964918864064,-4.324567937758665,-0.6967215795450341],[-37563.70507210896,-234699.5439661121,20496.13084569768,12.40927816515997,-2.01378030964074,-0.9182672556089888],[7519.404198628444,-237659.584438165,16839.55678848566,12.56113403295818,0.3752677272722997,-1.107090249637553],[52329.29233720327,-232006.6908356891,12572.77105299841,12.25756284477409,2.756733244442082,-1.256216990999856],[95237.07857942829,-217924.0244955553,7849.231899646773,11.50722382471698,5.044181815698513,-1.360032300793071],[134674.5459134808,-195902.3312539514,2839.814558319185,10.33511469092579,7.153693657826745,-1.414510096265087],[169192.1093539737,-166725.224012829,-2273.253239937917,8.781997558773533,9.0070019596763,-1.417394955239964],[197513.594358565,-131443.292763219,-7303.003593982283,6.903195410105537,10.53455025850111,-1.368323631638691],[218585.5413284,-91337.54898325609,-12064.65506909174,4.766759776007488,11.67832843133225,-1.268876246726575],[231618.8394658977,-47873.29777252244,-16382.58440900962,2.451050500172557,12.39433294387744,-1.122549310912946],[236120.6954439796,-2646.029877556708,-20097.05477797789,0.04180247543550605,12.65451777202841,-0.9346471850397841],[231915.287712327,42678.6026857446,-23070.40697522011,-2.371204236996933,12.44811156272861,-0.7120928298688939],[219151.9425740301,86428.26350620059,-25192.43232441644,-4.697719152477323,11.7822059173718,-0.4631638863032675],[198300.2624093094,126988.1283647218,-26384.67722400405,-6.850664701617466,10.68156216360618,-0.1971653615540308],[170132.2946701922,162862.9668382941,-26603.47841273018,-8.749661216575673,9.187633301342505,0.07594525710751703],[135692.4996521554,192734.3536837138,-25841.59137589243,-10.32425119738386,7.35684831521892,0.345961316598366],[96256.90061809195,215510.5105222836,-24128.34689528945,-11.51666009779922,5.258252767649934,0.6028378431951857],[53283.33025283024,230366.6890206015,-21528.34654299433,-12.28396368009661,2.97063822418448,0.8370889985076577],[8355.080899910357,236774.5364125785,-18138.78070176148,-12.59957453960612,0.5793199965411595,1.040152901498999],[-36879.50381167754,234519.4852358174,-14085.51669319669,-12.45400761996308,-1.827265023615685,1.204707725941784],[-80768.89686675185,223705.8245684092,-9518.155155188631,-11.85492973577711,-4.160973299309179,1.324927207473236],[-121719.2014580393,204749.6758317017,-4604.287110323735,-10.8265330451094,-6.337238231362339,1.396668388935987],[-158251.6002312537,178360.5844281718,476.7974250838282,-9.408310847809384,-8.278084881688427,1.417588222458589],[-189054.4693622396,145512.9061077584,5540.69319152229,-7.653329155326945,-9.914781349972884,1.387190107161741],[-213028.5040630357,107408.3860665856,10404.51085051677,-5.626093506007992,-11.19006432089777,1.306804313584809],[-229323.6001793334,65431.57068962733,14893.32702923593,-3.400118907868356,-12.0598924167798,1.17950815471926],[-237366.6008464831,21099.78304753172,18846.2493081687,-1.05529946447077,-12.49471272842598,1.009993125052689],[-236879.3427546044,-23990.58669134625,22121.91871913677,1.324836321856083,-12.48024214708282,0.8043865170587764],[-227886.7333019306,-68219.74351526375,24603.29919956753,3.655907530940185,-12.01777333252899,0.5700348591333227],[-210714.8442998971,-110000.421157356,26201.62906837066,5.855435211485054,-11.124022657926,0.3152560261874805],[-185979.2251576471,-147832.4727821809,26859.43319616224,7.84551269431751,-9.830539407773667,0.0490662947372428],[-154563.8326257476,-180354.5732125371,26552.51628010599,9.555339791101348,-8.182694903260334,-0.2191118113779073],[-117591.1592462828,-206391.5528671165,25290.87837345316,10.92356953022528,-6.238269582698742,-0.4797551456296273],[-76384.33102548358,-224995.9499701873,23118.51489208436,11.90041366959914,-4.065657319825058,-0.723552995161402],[-32422.1460417842,-235482.4440422243,20112.08623485801,12.44944875384943,-1.741710833566866,-0.9417208096332537],[12711.75549666656,-237453.9339941998,16378.46833782842,12.5490594296388,0.6507392088406873,-1.126306765367011],[57384.16392545094,-230818.1640156879,12051.22599408439,12.19345197973397,3.025645538796146,-1.270482029882698],[99970.34663969933,-215793.9959077968,7286.086040029619,11.39317089189529,5.296722682929885,-1.368804288728142],[138912.9664895681,-192906.6917953212,2255.527056192571,10.17505746500239,7.38055793314158,-1.417443077502039],[172779.7753295443,-162971.9167985037,-2857.355601774308,8.581605006724002,9.199747126385924,-1.414355085055577],[200317.8579674692,-127068.5938872654,-7865.508525074653,6.669684502185551,10.68593119869341,-1.35939805522509],[220502.1548795243,-86501.21172388404,-12584.86330997886,4.508642629896702,11.78259274866287,-1.254373097163748],[232576.0695277509,-42752.72075178188,-16841.29186824744,2.17782316893145,12.44746587570795,-1.102988987142588],[236082.2309857378,2570.342646483619,-20477.28754602731,-0.236416027412623,12.65442112242212,-0.9107445057137231],[230881.7755007867,47798.38475923262,-23358.07551159433,-2.644068480789357,12.39470323168712,-0.6847302929361744],[217161.067510676,91262.43613021472,-25376.87572293666,-4.955066019906076,11.67743350830399,-0.4333575639047068],[195425.3613361521,131358.2399162149,-26459.07356051635,-7.082916404586034,10.52932941401817,-0.1660248758511878],[166479.5573649541,166607.9159622898,-26565.1030483544,-8.948203995129743,8.993642636135776,0.1072608362237017],[131396.8784510565,195716.4659457311,-25691.91242124147,-10.48177109932706,7.128367721374389,0.3762894507118604],[91476.912823843,217620.658292736,-23872.95523709349,-11.62742005469127,5.003819856132766,0.6310580795917526],[48194.98601582716,231528.2567647873,-21176.72587740191,-12.3440108685778,2.699717553506492,0.8621659722210682],[3145.200128832016,236946.0937005744,-17703.93008932872,-12.60687171970715,0.3019305812193327,1.061174999918764]]}")
};
L.start, L.end, L.source, L.frame, L.stepSeconds;
var at = {
	source: "HYG Database v4.1 — David Nash / Astronomy Nexus",
	url: "https://github.com/astronexus/HYG-Database/blob/main/hyg/CURRENT/hygdata_v41.csv",
	license: "CC BY-SA 4.0",
	licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
	sourceSha256: "d9f69fd86bbf90a4e4d52b4c5c53eacfa6dfc0bfdef85bfd94f095e0bebe4ebd",
	changes: "ASTRA: brightest 1000 non-Sun entries by catalogue apparent visual magnitude; fields reduced. RA hours and declination degrees, J2000.",
	stars: [
		{
			id: 32263,
			name: "Sirius",
			ra: 6.752481,
			dec: -16.716116,
			mag: -1.44,
			bv: .009
		},
		{
			id: 30365,
			name: "Canopus",
			ra: 6.399195,
			dec: -52.69566,
			mag: -.62,
			bv: .164
		},
		{
			id: 69451,
			name: "Arcturus",
			ra: 14.26103,
			dec: 19.18241,
			mag: -.05,
			bv: 1.239
		},
		{
			id: 71456,
			name: "Rigil Kentaurus",
			ra: 14.660765,
			dec: -60.833976,
			mag: -.01,
			bv: .71
		},
		{
			id: 90979,
			name: "Vega",
			ra: 18.61564,
			dec: 38.783692,
			mag: .03,
			bv: -.001
		},
		{
			id: 24549,
			name: "Capella",
			ra: 5.27815,
			dec: 45.997991,
			mag: .08,
			bv: .795
		},
		{
			id: 24378,
			name: "Rigel",
			ra: 5.242298,
			dec: -8.20164,
			mag: .18,
			bv: -.03
		},
		{
			id: 37173,
			name: "Procyon",
			ra: 7.655033,
			dec: 5.224993,
			mag: .4,
			bv: .432
		},
		{
			id: 7574,
			name: "Achernar",
			ra: 1.628556,
			dec: -57.236757,
			mag: .45,
			bv: -.158
		},
		{
			id: 27919,
			name: "Betelgeuse",
			ra: 5.919529,
			dec: 7.407063,
			mag: .45,
			bv: 1.5
		},
		{
			id: 68483,
			name: "Hadar",
			ra: 14.063729,
			dec: -60.373039,
			mag: .61,
			bv: -.231
		},
		{
			id: 97338,
			name: "Altair",
			ra: 19.846388,
			dec: 8.868322,
			mag: .76,
			bv: .221
		},
		{
			id: 60530,
			name: "Acrux",
			ra: 12.443311,
			dec: -63.099092,
			mag: .77,
			bv: -.243
		},
		{
			id: 21368,
			name: "Aldebaran",
			ra: 4.598677,
			dec: 16.509301,
			mag: .87,
			bv: 1.538
		},
		{
			id: 118360,
			name: "HIP ",
			ra: 5.277926,
			dec: 46.000842,
			mag: .96,
			bv: null
		},
		{
			id: 65269,
			name: "Spica",
			ra: 13.419883,
			dec: -11.161322,
			mag: .98,
			bv: -.235
		},
		{
			id: 80519,
			name: "Antares",
			ra: 16.490128,
			dec: -26.432002,
			mag: 1.06,
			bv: 1.865
		},
		{
			id: 37718,
			name: "Pollux",
			ra: 7.755277,
			dec: 28.026199,
			mag: 1.16,
			bv: .991
		},
		{
			id: 113008,
			name: "Fomalhaut",
			ra: 22.960838,
			dec: -29.622236,
			mag: 1.17,
			bv: .145
		},
		{
			id: 62239,
			name: "Mimosa",
			ra: 12.795359,
			dec: -59.688764,
			mag: 1.25,
			bv: -.238
		},
		{
			id: 101767,
			name: "Deneb",
			ra: 20.690532,
			dec: 45.280338,
			mag: 1.25,
			bv: .092
		},
		{
			id: 71453,
			name: "Toliman",
			ra: 14.660346,
			dec: -60.8383,
			mag: 1.35,
			bv: .9
		},
		{
			id: 49528,
			name: "Regulus",
			ra: 10.139532,
			dec: 11.967207,
			mag: 1.36,
			bv: -.087
		},
		{
			id: 33492,
			name: "Adhara",
			ra: 6.977097,
			dec: -28.972084,
			mag: 1.5,
			bv: -.211
		},
		{
			id: 36744,
			name: "Castor",
			ra: 7.576634,
			dec: 31.888276,
			mag: 1.58,
			bv: .034
		},
		{
			id: 60893,
			name: "Gacrux",
			ra: 12.519429,
			dec: -57.113212,
			mag: 1.59,
			bv: 1.6
		},
		{
			id: 85665,
			name: "Shaula",
			ra: 17.560145,
			dec: -37.103821,
			mag: 1.62,
			bv: -.231
		},
		{
			id: 25273,
			name: "Bellatrix",
			ra: 5.418851,
			dec: 6.349702,
			mag: 1.64,
			bv: -.224
		},
		{
			id: 25364,
			name: "Elnath",
			ra: 5.438198,
			dec: 28.60745,
			mag: 1.65,
			bv: -.13
		},
		{
			id: 45106,
			name: "Miaplacidus",
			ra: 9.220041,
			dec: -69.717208,
			mag: 1.67,
			bv: .07
		},
		{
			id: 26246,
			name: "Alnilam",
			ra: 5.603559,
			dec: -1.20192,
			mag: 1.69,
			bv: -.184
		},
		{
			id: 108922,
			name: "Alnair",
			ra: 22.137209,
			dec: -46.960975,
			mag: 1.73,
			bv: -.07
		},
		{
			id: 26662,
			name: "Alnitak",
			ra: 5.679313,
			dec: -1.942572,
			mag: 1.74,
			bv: -.199
		},
		{
			id: 39840,
			name: "Gam2Vel",
			ra: 8.158876,
			dec: -47.336588,
			mag: 1.75,
			bv: -.145
		},
		{
			id: 62757,
			name: "Alioth",
			ra: 12.900472,
			dec: 55.959821,
			mag: 1.76,
			bv: -.022
		},
		{
			id: 15824,
			name: "Mirfak",
			ra: 3.405378,
			dec: 49.86118,
			mag: 1.79,
			bv: .481
		},
		{
			id: 89906,
			name: "Kaus Australis",
			ra: 18.402868,
			dec: -34.384616,
			mag: 1.79,
			bv: -.031
		},
		{
			id: 53905,
			name: "Dubhe",
			ra: 11.062155,
			dec: 61.751033,
			mag: 1.81,
			bv: 1.061
		},
		{
			id: 34354,
			name: "Wezen",
			ra: 7.139857,
			dec: -26.3932,
			mag: 1.83,
			bv: .671
		},
		{
			id: 67088,
			name: "Alkaid",
			ra: 13.792354,
			dec: 49.313265,
			mag: 1.85,
			bv: -.099
		},
		{
			id: 40921,
			name: "Avior",
			ra: 8.375236,
			dec: -59.509483,
			mag: 1.86,
			bv: 1.196
		},
		{
			id: 85965,
			name: "Sargas",
			ra: 17.62198,
			dec: -42.997824,
			mag: 1.86,
			bv: .406
		},
		{
			id: 28288,
			name: "Menkalinan",
			ra: 5.992149,
			dec: 44.947433,
			mag: 1.9,
			bv: .077
		},
		{
			id: 82022,
			name: "Atria",
			ra: 16.811077,
			dec: -69.027715,
			mag: 1.91,
			bv: 1.447
		},
		{
			id: 31601,
			name: "Alhena",
			ra: 6.628528,
			dec: 16.399252,
			mag: 1.93,
			bv: .001
		},
		{
			id: 42794,
			name: "Alsephina",
			ra: 8.745059,
			dec: -54.708821,
			mag: 1.93,
			bv: .043
		},
		{
			id: 100425,
			name: "Peacock",
			ra: 20.427459,
			dec: -56.73509,
			mag: 1.94,
			bv: -.118
		},
		{
			id: 11734,
			name: "Polaris",
			ra: 2.52975,
			dec: 89.264109,
			mag: 1.97,
			bv: .636
		},
		{
			id: 30251,
			name: "Mirzam",
			ra: 6.378329,
			dec: -17.955918,
			mag: 1.98,
			bv: -.24
		},
		{
			id: 46259,
			name: "Alphard",
			ra: 9.45979,
			dec: -8.658603,
			mag: 1.99,
			bv: 1.44
		},
		{
			id: 9861,
			name: "Hamal",
			ra: 2.119555,
			dec: 23.462423,
			mag: 2.01,
			bv: 1.151
		},
		{
			id: 50440,
			name: "Algieba",
			ra: 10.332873,
			dec: 19.841489,
			mag: 2.01,
			bv: 1.128
		},
		{
			id: 3413,
			name: "Diphda",
			ra: .72649,
			dec: -17.986605,
			mag: 2.04,
			bv: 1.019
		},
		{
			id: 92564,
			name: "Nunki",
			ra: 18.92109,
			dec: -26.296722,
			mag: 2.05,
			bv: -.134
		},
		{
			id: 68714,
			name: "Menkent",
			ra: 14.111395,
			dec: -36.369954,
			mag: 2.06,
			bv: 1.011
		},
		{
			id: 676,
			name: "Alpheratz",
			ra: .139791,
			dec: 29.090432,
			mag: 2.07,
			bv: -.038
		},
		{
			id: 5436,
			name: "Mirach",
			ra: 1.162194,
			dec: 35.620558,
			mag: 2.07,
			bv: 1.576
		},
		{
			id: 27298,
			name: "Saiph",
			ra: 5.795941,
			dec: -9.669605,
			mag: 2.07,
			bv: -.168
		},
		{
			id: 72380,
			name: "Kochab",
			ra: 14.845105,
			dec: 74.155505,
			mag: 2.07,
			bv: 1.465
		},
		{
			id: 111768,
			name: "Tiaki",
			ra: 22.711115,
			dec: -46.884577,
			mag: 2.07,
			bv: 1.61
		},
		{
			id: 85769,
			name: "Rasalhague",
			ra: 17.582241,
			dec: 12.560035,
			mag: 2.08,
			bv: .155
		},
		{
			id: 14540,
			name: "Algol",
			ra: 3.136148,
			dec: 40.955648,
			mag: 2.09,
			bv: -.003
		},
		{
			id: 9618,
			name: "Almach",
			ra: 2.064984,
			dec: 42.329725,
			mag: 2.1,
			bv: 1.37
		},
		{
			id: 57459,
			name: "Denebola",
			ra: 11.817663,
			dec: 14.57206,
			mag: 2.14,
			bv: .09
		},
		{
			id: 4417,
			name: "Cih",
			ra: .945143,
			dec: 60.71674,
			mag: 2.15,
			bv: -.046
		},
		{
			id: 61739,
			name: "Gam Cen",
			ra: 12.691971,
			dec: -48.959888,
			mag: 2.2,
			bv: -.023
		},
		{
			id: 39318,
			name: "Naos",
			ra: 8.059737,
			dec: -40.003148,
			mag: 2.21,
			bv: -.269
		},
		{
			id: 45425,
			name: "Aspidiske",
			ra: 9.284838,
			dec: -59.275229,
			mag: 2.21,
			bv: .189
		},
		{
			id: 76035,
			name: "Alphecca",
			ra: 15.578128,
			dec: 26.714693,
			mag: 2.22,
			bv: .032
		},
		{
			id: 44689,
			name: "Suhail",
			ra: 9.133268,
			dec: -43.432589,
			mag: 2.23,
			bv: 1.665
		},
		{
			id: 65173,
			name: "Mizar",
			ra: 13.398747,
			dec: 54.925362,
			mag: 2.23,
			bv: .057
		},
		{
			id: 100128,
			name: "Sadr",
			ra: 20.370473,
			dec: 40.256679,
			mag: 2.23,
			bv: .673
		},
		{
			id: 3172,
			name: "Schedar",
			ra: .675116,
			dec: 56.537331,
			mag: 2.24,
			bv: 1.17
		},
		{
			id: 87561,
			name: "Eltanin",
			ra: 17.943437,
			dec: 51.488895,
			mag: 2.24,
			bv: 1.521
		},
		{
			id: 25865,
			name: "Mintaka",
			ra: 5.533445,
			dec: -.299092,
			mag: 2.25,
			bv: -.175
		},
		{
			id: 744,
			name: "Caph",
			ra: .152887,
			dec: 59.14978,
			mag: 2.28,
			bv: .38
		},
		{
			id: 66447,
			name: "Eps Cen",
			ra: 13.664796,
			dec: -53.466394,
			mag: 2.29,
			bv: -.171
		},
		{
			id: 78165,
			name: "Dschubba",
			ra: 16.005557,
			dec: -22.62171,
			mag: 2.29,
			bv: -.117
		},
		{
			id: 82144,
			name: "Larawag",
			ra: 16.83608,
			dec: -34.293232,
			mag: 2.29,
			bv: 1.144
		},
		{
			id: 71634,
			name: "Alp Lup",
			ra: 14.698823,
			dec: -47.3882,
			mag: 2.3,
			bv: -.154
		},
		{
			id: 71125,
			name: "Eta Cen",
			ra: 14.591786,
			dec: -42.157824,
			mag: 2.33,
			bv: -.157
		},
		{
			id: 53754,
			name: "Merak",
			ra: 11.030677,
			dec: 56.382427,
			mag: 2.34,
			bv: .033
		},
		{
			id: 71879,
			name: "Izar",
			ra: 14.749784,
			dec: 27.074222,
			mag: 2.35,
			bv: .966
		},
		{
			id: 106972,
			name: "Enif",
			ra: 21.736433,
			dec: 9.875011,
			mag: 2.38,
			bv: 1.52
		},
		{
			id: 86403,
			name: "Kap Sco",
			ra: 17.708132,
			dec: -39.029983,
			mag: 2.39,
			bv: -.171
		},
		{
			id: 2076,
			name: "Ankaa",
			ra: .438056,
			dec: -42.305981,
			mag: 2.4,
			bv: 1.083
		},
		{
			id: 57828,
			name: "Phecda",
			ra: 11.897168,
			dec: 53.69476,
			mag: 2.41,
			bv: .044
		},
		{
			id: 83755,
			name: "Sabik",
			ra: 17.172968,
			dec: -15.72491,
			mag: 2.43,
			bv: .059
		},
		{
			id: 113521,
			name: "Scheat",
			ra: 23.062901,
			dec: 28.082789,
			mag: 2.44,
			bv: 1.655
		},
		{
			id: 35806,
			name: "Aludra",
			ra: 7.401584,
			dec: -29.303104,
			mag: 2.45,
			bv: -.083
		},
		{
			id: 104861,
			name: "Alderamin",
			ra: 21.30963,
			dec: 62.585573,
			mag: 2.45,
			bv: .257
		},
		{
			id: 45809,
			name: "Markeb",
			ra: 9.368562,
			dec: -55.010668,
			mag: 2.47,
			bv: -.141
		},
		{
			id: 102157,
			name: "Aljanah",
			ra: 20.770178,
			dec: 33.970256,
			mag: 2.48,
			bv: 1.021
		},
		{
			id: 113603,
			name: "Markab",
			ra: 23.079348,
			dec: 15.205264,
			mag: 2.49,
			bv: -.002
		},
		{
			id: 14100,
			name: "Menkar",
			ra: 3.037992,
			dec: 4.089734,
			mag: 2.54,
			bv: 1.63
		},
		{
			id: 81130,
			name: "13Zet Oph",
			ra: 16.619316,
			dec: -10.56709,
			mag: 2.54,
			bv: .038
		},
		{
			id: 67786,
			name: "Zet Cen",
			ra: 13.925667,
			dec: -47.288375,
			mag: 2.55,
			bv: -.176
		},
		{
			id: 54712,
			name: "Zosma",
			ra: 11.235138,
			dec: 20.523717,
			mag: 2.56,
			bv: .128
		},
		{
			id: 78580,
			name: "Acrab",
			ra: 16.09062,
			dec: -19.805453,
			mag: 2.56,
			bv: -.065
		},
		{
			id: 25920,
			name: "Arneb",
			ra: 5.545504,
			dec: -17.822289,
			mag: 2.58,
			bv: .211
		},
		{
			id: 59016,
			name: "Del Cen",
			ra: 12.13931,
			dec: -50.722425,
			mag: 2.58,
			bv: -.128
		},
		{
			id: 59621,
			name: "Gienah",
			ra: 12.263437,
			dec: -17.541929,
			mag: 2.58,
			bv: -.107
		},
		{
			id: 93213,
			name: "Ascella",
			ra: 19.043532,
			dec: -29.880105,
			mag: 2.6,
			bv: .062
		},
		{
			id: 74556,
			name: "Zubeneschamali",
			ra: 15.283449,
			dec: -9.382917,
			mag: 2.61,
			bv: -.071
		},
		{
			id: 76835,
			name: "Unukalhai",
			ra: 15.737798,
			dec: 6.425627,
			mag: 2.63,
			bv: 1.167
		},
		{
			id: 8884,
			name: "Sheratan",
			ra: 1.910668,
			dec: 20.808035,
			mag: 2.64,
			bv: .165
		},
		{
			id: 26569,
			name: "Phact",
			ra: 5.660817,
			dec: -34.074108,
			mag: 2.65,
			bv: -.12
		},
		{
			id: 28309,
			name: "Mahasim",
			ra: 5.995351,
			dec: 37.212585,
			mag: 2.65,
			bv: -.083
		},
		{
			id: 61166,
			name: "Kraz",
			ra: 12.573121,
			dec: -23.396759,
			mag: 2.65,
			bv: .893
		},
		{
			id: 6672,
			name: "Ruchbah",
			ra: 1.430216,
			dec: 60.235283,
			mag: 2.66,
			bv: .16
		},
		{
			id: 67711,
			name: "Muphrid",
			ra: 13.911411,
			dec: 18.397717,
			mag: 2.68,
			bv: .58
		},
		{
			id: 73046,
			name: "Bet Lup",
			ra: 14.975537,
			dec: -43.13396,
			mag: 2.68,
			bv: -.184
		},
		{
			id: 22961,
			name: "Hassaleh",
			ra: 4.949894,
			dec: 33.16609,
			mag: 2.69,
			bv: 1.49
		},
		{
			id: 52575,
			name: "Mu  Vel",
			ra: 10.779488,
			dec: -49.420255,
			mag: 2.69,
			bv: .901
		},
		{
			id: 61392,
			name: "Alp Mus",
			ra: 12.619739,
			dec: -69.135564,
			mag: 2.69,
			bv: -.176
		},
		{
			id: 85436,
			name: "Lesath",
			ra: 17.512732,
			dec: -37.295811,
			mag: 2.7,
			bv: -.179
		},
		{
			id: 35169,
			name: "Pi  Pup",
			ra: 7.285711,
			dec: -37.09747,
			mag: 2.71,
			bv: 1.616
		},
		{
			id: 89653,
			name: "Kaus Media",
			ra: 18.3499,
			dec: -29.828103,
			mag: 2.72,
			bv: 1.38
		},
		{
			id: 96970,
			name: "Tarazed",
			ra: 19.770994,
			dec: 10.613261,
			mag: 2.72,
			bv: 1.507
		},
		{
			id: 79352,
			name: "Yed Prior",
			ra: 16.239094,
			dec: -3.694323,
			mag: 2.73,
			bv: 1.584
		},
		{
			id: 80089,
			name: "Athebyne",
			ra: 16.39986,
			dec: 61.514213,
			mag: 2.73,
			bv: .91
		},
		{
			id: 52268,
			name: "The Car",
			ra: 10.715949,
			dec: -64.39445,
			mag: 2.74,
			bv: -.22
		},
		{
			id: 61748,
			name: "Porrima",
			ra: 12.694345,
			dec: -1.449375,
			mag: 2.74,
			bv: .368
		},
		{
			id: 26176,
			name: "Hatysa",
			ra: 5.590551,
			dec: -5.909901,
			mag: 2.75,
			bv: -.21
		},
		{
			id: 64904,
			name: "Iot Cen",
			ra: 13.343296,
			dec: -36.712295,
			mag: 2.75,
			bv: .068
		},
		{
			id: 72396,
			name: "Zubenelgenubi",
			ra: 14.847977,
			dec: -16.041778,
			mag: 2.75,
			bv: .147
		},
		{
			id: 86475,
			name: "Cebalrai",
			ra: 17.724543,
			dec: 4.567303,
			mag: 2.76,
			bv: 1.168
		},
		{
			id: 23820,
			name: "Cursa",
			ra: 5.130829,
			dec: -5.086446,
			mag: 2.78,
			bv: .161
		},
		{
			id: 80571,
			name: "Kornephoros",
			ra: 16.503668,
			dec: 21.489613,
			mag: 2.78,
			bv: .947
		},
		{
			id: 84086,
			name: "Rasalgethi",
			ra: 17.244127,
			dec: 14.390333,
			mag: 2.78,
			bv: 1.164
		},
		{
			id: 59565,
			name: "Imai",
			ra: 12.252427,
			dec: -58.748928,
			mag: 2.79,
			bv: -.193
		},
		{
			id: 85410,
			name: "Rastaban",
			ra: 17.507213,
			dec: 52.301387,
			mag: 2.79,
			bv: .954
		},
		{
			id: 76065,
			name: "Gam Lup",
			ra: 15.585681,
			dec: -41.166757,
			mag: 2.8,
			bv: -.216
		},
		{
			id: 25542,
			name: "Nihal",
			ra: 5.470756,
			dec: -20.759441,
			mag: 2.81,
			bv: .807
		},
		{
			id: 81444,
			name: "40Zet Her",
			ra: 16.688113,
			dec: 31.602726,
			mag: 2.81,
			bv: .65
		},
		{
			id: 2016,
			name: "Bet Hyi",
			ra: .427916,
			dec: -77.254247,
			mag: 2.82,
			bv: .618
		},
		{
			id: 81020,
			name: "Paikauhale",
			ra: 16.598043,
			dec: -28.216016,
			mag: 2.82,
			bv: -.206
		},
		{
			id: 90217,
			name: "Kaus Borealis",
			ra: 18.466179,
			dec: -25.4217,
			mag: 2.82,
			bv: 1.025
		},
		{
			id: 1065,
			name: "Algenib",
			ra: .220598,
			dec: 15.183596,
			mag: 2.83,
			bv: -.19
		},
		{
			id: 39644,
			name: "Tureis",
			ra: 8.125737,
			dec: -24.304324,
			mag: 2.83,
			bv: .458
		},
		{
			id: 77716,
			name: "Bet TrA",
			ra: 15.919083,
			dec: -63.430727,
			mag: 2.83,
			bv: .315
		},
		{
			id: 18201,
			name: "44Zet Per",
			ra: 3.9022,
			dec: 31.883635,
			mag: 2.84,
			bv: .271
		},
		{
			id: 84999,
			name: "Bet Ara",
			ra: 17.421665,
			dec: -55.529884,
			mag: 2.84,
			bv: 1.479
		},
		{
			id: 85530,
			name: "Alp Ara",
			ra: 17.530695,
			dec: -49.876145,
			mag: 2.84,
			bv: -.136
		},
		{
			id: 17661,
			name: "Alcyone",
			ra: 3.79141,
			dec: 24.105137,
			mag: 2.85,
			bv: -.086
		},
		{
			id: 63405,
			name: "Vindemiatrix",
			ra: 13.036278,
			dec: 10.95915,
			mag: 2.85,
			bv: .934
		},
		{
			id: 107213,
			name: "Deneb Algedi",
			ra: 21.784011,
			dec: -16.127286,
			mag: 2.85,
			bv: .18
		},
		{
			id: 118485,
			name: "Castor B",
			ra: 7.576827,
			dec: 31.89052,
			mag: 2.85,
			bv: null
		},
		{
			id: 9217,
			name: "Alp Hyi",
			ra: 1.979451,
			dec: -61.569859,
			mag: 2.86,
			bv: .29
		},
		{
			id: 96858,
			name: "Fawaris",
			ra: 19.749574,
			dec: 45.13081,
			mag: 2.86,
			bv: -.002
		},
		{
			id: 30270,
			name: "Tejat",
			ra: 6.382673,
			dec: 22.513586,
			mag: 2.87,
			bv: 1.621
		},
		{
			id: 74717,
			name: "Gam TrA",
			ra: 15.315181,
			dec: -68.679545,
			mag: 2.87,
			bv: .014
		},
		{
			id: 109784,
			name: "Alp Tuc",
			ra: 22.308371,
			dec: -60.259587,
			mag: 2.87,
			bv: 1.39
		},
		{
			id: 13813,
			name: "Acamar",
			ra: 2.971023,
			dec: -40.304672,
			mag: 2.88,
			bv: .128
		},
		{
			id: 93846,
			name: "Albaldah",
			ra: 19.162731,
			dec: -21.023615,
			mag: 2.88,
			bv: .377
		},
		{
			id: 36087,
			name: "Gomeisa",
			ra: 7.452512,
			dec: 8.289315,
			mag: 2.89,
			bv: -.097
		},
		{
			id: 62925,
			name: "Cor Caroli",
			ra: 12.933807,
			dec: 38.31838,
			mag: 2.89,
			bv: -.115
		},
		{
			id: 78029,
			name: "Fang",
			ra: 15.980865,
			dec: -26.114105,
			mag: 2.89,
			bv: -.18
		},
		{
			id: 18485,
			name: "45Eps Per",
			ra: 3.96423,
			dec: 40.010215,
			mag: 2.9,
			bv: -.199
		},
		{
			id: 79870,
			name: "Alniyat",
			ra: 16.353143,
			dec: -25.592796,
			mag: 2.9,
			bv: .299
		},
		{
			id: 105936,
			name: "Sadalsuud",
			ra: 21.525982,
			dec: -5.571172,
			mag: 2.9,
			bv: .828
		},
		{
			id: 14292,
			name: "23Gam Per",
			ra: 3.079942,
			dec: 53.50644,
			mag: 2.91,
			bv: .716
		},
		{
			id: 47866,
			name: "Ups Car",
			ra: 9.785036,
			dec: -65.072007,
			mag: 2.92,
			bv: .273
		},
		{
			id: 111804,
			name: "Matar",
			ra: 22.716704,
			dec: 30.221245,
			mag: 2.93,
			bv: .852
		},
		{
			id: 32682,
			name: "Tau Pup",
			ra: 6.832266,
			dec: -50.61456,
			mag: 2.94,
			bv: 1.207
		},
		{
			id: 60776,
			name: "Algorab",
			ra: 12.497739,
			dec: -16.515432,
			mag: 2.94,
			bv: -.012
		},
		{
			id: 108728,
			name: "Sadalmelik",
			ra: 22.096399,
			dec: -.319851,
			mag: 2.95,
			bv: .969
		},
		{
			id: 18497,
			name: "Zaurak",
			ra: 3.967157,
			dec: -13.508515,
			mag: 2.97,
			bv: 1.588
		},
		{
			id: 26386,
			name: "Tianguan",
			ra: 5.627413,
			dec: 21.142549,
			mag: 2.97,
			bv: -.148
		},
		{
			id: 47772,
			name: "Ras Elased Australis",
			ra: 9.764188,
			dec: 23.774255,
			mag: 2.97,
			bv: .808
		},
		{
			id: 88361,
			name: "Alnasl",
			ra: 18.096803,
			dec: -30.424091,
			mag: 2.98,
			bv: .981
		},
		{
			id: 64758,
			name: "46Gam Hya",
			ra: 13.315359,
			dec: -23.171512,
			mag: 2.99,
			bv: .92
		},
		{
			id: 86804,
			name: "Iot1Sco",
			ra: 17.793078,
			dec: -40.126997,
			mag: 2.99,
			bv: .509
		},
		{
			id: 93452,
			name: "Okab",
			ra: 19.090169,
			dec: 13.863478,
			mag: 2.99,
			bv: .014
		},
		{
			id: 10041,
			name: "4Bet Tri",
			ra: 2.159058,
			dec: 34.987297,
			mag: 3,
			bv: .14
		},
		{
			id: 54380,
			name: "52Psi UMa",
			ra: 11.161062,
			dec: 44.498487,
			mag: 3,
			bv: 1.144
		},
		{
			id: 74868,
			name: "Pherkad",
			ra: 15.345483,
			dec: 71.834016,
			mag: 3,
			bv: .058
		},
		{
			id: 82263,
			name: "Xamidimura",
			ra: 16.864509,
			dec: -38.04738,
			mag: 3,
			bv: -.2
		},
		{
			id: 107742,
			name: "Aldhanab",
			ra: 21.898808,
			dec: -37.364852,
			mag: 3,
			bv: -.084
		},
		{
			id: 17316,
			name: "39Del Per",
			ra: 3.715416,
			dec: 47.787551,
			mag: 3.01,
			bv: -.125
		},
		{
			id: 30049,
			name: "Furud",
			ra: 6.338553,
			dec: -30.063367,
			mag: 3.02,
			bv: -.16
		},
		{
			id: 33888,
			name: "24Omi2CMa",
			ra: 7.050409,
			dec: -23.833291,
			mag: 3.02,
			bv: -.077
		},
		{
			id: 59134,
			name: "2Eps Crv",
			ra: 12.168746,
			dec: -22.619766,
			mag: 3.02,
			bv: 1.326
		},
		{
			id: 23361,
			name: "Almaaz",
			ra: 5.032815,
			dec: 43.823308,
			mag: 3.03,
			bv: .537
		},
		{
			id: 62127,
			name: "Bet Mus",
			ra: 12.771346,
			dec: -68.108119,
			mag: 3.04,
			bv: -.178
		},
		{
			id: 70851,
			name: "Seginus",
			ra: 14.534636,
			dec: 38.308253,
			mag: 3.04,
			bv: .191
		},
		{
			id: 95648,
			name: "Albireo",
			ra: 19.512023,
			dec: 27.959681,
			mag: 3.05,
			bv: 1.088
		},
		{
			id: 100020,
			name: "Dabih",
			ra: 20.350187,
			dec: -14.781367,
			mag: 3.05,
			bv: .79
		},
		{
			id: 32161,
			name: "Mebsuta",
			ra: 6.732202,
			dec: 25.131124,
			mag: 3.06,
			bv: 1.377
		},
		{
			id: 50655,
			name: "Tania Australis",
			ra: 10.372155,
			dec: 41.499516,
			mag: 3.06,
			bv: 1.603
		},
		{
			id: 94081,
			name: "Altais",
			ra: 19.209225,
			dec: 67.661541,
			mag: 3.07,
			bv: .99
		},
		{
			id: 89364,
			name: "Eta Sgr",
			ra: 18.293793,
			dec: -36.761686,
			mag: 3.1,
			bv: 1.582
		},
		{
			id: 43689,
			name: "16Zet Hya",
			ra: 8.92323,
			dec: 5.945563,
			mag: 3.11,
			bv: .978
		},
		{
			id: 52789,
			name: "Nu  Hya",
			ra: 10.827079,
			dec: -16.193648,
			mag: 3.11,
			bv: 1.232
		},
		{
			id: 56392,
			name: "Lam Cen",
			ra: 11.596363,
			dec: -63.019841,
			mag: 3.11,
			bv: -.044
		},
		{
			id: 101445,
			name: "Alp Ind",
			ra: 20.626116,
			dec: -47.291502,
			mag: 3.11,
			bv: .998
		},
		{
			id: 27559,
			name: "Wazn",
			ra: 5.849329,
			dec: -35.768309,
			mag: 3.12,
			bv: 1.146
		},
		{
			id: 44e3,
			name: "Talitha",
			ra: 8.986828,
			dec: 48.041826,
			mag: 3.12,
			bv: .223
		},
		{
			id: 82826,
			name: "Zet Ara",
			ra: 16.977006,
			dec: -55.990141,
			mag: 3.12,
			bv: 1.552
		},
		{
			id: 84121,
			name: "Sarin",
			ra: 17.250531,
			dec: 24.839204,
			mag: 3.12,
			bv: .08
		},
		{
			id: 73107,
			name: "Kap Cen",
			ra: 14.986025,
			dec: -42.104194,
			mag: 3.13,
			bv: -.208
		},
		{
			id: 45728,
			name: "40Alp Lyn",
			ra: 9.350925,
			dec: 34.392562,
			mag: 3.14,
			bv: 1.55
		},
		{
			id: 46568,
			name: "HIP 46701",
			ra: 9.520371,
			dec: -57.034377,
			mag: 3.16,
			bv: 1.538
		},
		{
			id: 84122,
			name: "67Pi  Her",
			ra: 17.250788,
			dec: 36.809162,
			mag: 3.16,
			bv: 1.437
		},
		{
			id: 31605,
			name: "Nu  Pup",
			ra: 6.629353,
			dec: -43.195934,
			mag: 3.17,
			bv: -.103
		},
		{
			id: 46720,
			name: "25The UMa",
			ra: 9.547715,
			dec: 51.6773,
			mag: 3.17,
			bv: .475
		},
		{
			id: 83638,
			name: "Aldhibah",
			ra: 17.146448,
			dec: 65.714683,
			mag: 3.17,
			bv: -.12
		},
		{
			id: 91754,
			name: "27Phi Sgr",
			ra: 18.76094,
			dec: -26.990778,
			mag: 3.17,
			bv: -.107
		},
		{
			id: 23712,
			name: "Haedus",
			ra: 5.10858,
			dec: 41.234474,
			mag: 3.18,
			bv: -.148
		},
		{
			id: 71682,
			name: "Alp Cir",
			ra: 14.708492,
			dec: -64.975138,
			mag: 3.18,
			bv: .256
		},
		{
			id: 22396,
			name: "Tabit",
			ra: 4.830669,
			dec: 6.961276,
			mag: 3.19,
			bv: .484
		},
		{
			id: 23630,
			name: "2Eps Lep",
			ra: 5.091018,
			dec: -22.371032,
			mag: 3.19,
			bv: 1.46
		},
		{
			id: 82745,
			name: "27Kap Oph",
			ra: 16.961139,
			dec: 9.375033,
			mag: 3.19,
			bv: 1.16
		},
		{
			id: 86991,
			name: "Fuyue",
			ra: 17.830965,
			dec: -37.043304,
			mag: 3.19,
			bv: 1.192
		},
		{
			id: 104394,
			name: "64Zet Cyg",
			ra: 21.215607,
			dec: 30.226916,
			mag: 3.21,
			bv: .99
		},
		{
			id: 116361,
			name: "Errai",
			ra: 23.65582,
			dec: 77.632276,
			mag: 3.21,
			bv: 1.031
		},
		{
			id: 74912,
			name: "Del Lup",
			ra: 15.356201,
			dec: -40.647518,
			mag: 3.22,
			bv: -.227
		},
		{
			id: 79640,
			name: "Yed Posterior",
			ra: 16.305358,
			dec: -4.692511,
			mag: 3.23,
			bv: .966
		},
		{
			id: 89684,
			name: "58Eta Ser",
			ra: 18.355167,
			dec: -2.898825,
			mag: 3.23,
			bv: .941
		},
		{
			id: 105691,
			name: "Alfirk",
			ra: 21.477662,
			dec: 70.560716,
			mag: 3.23,
			bv: -.201
		},
		{
			id: 32521,
			name: "Alp Pic",
			ra: 6.803194,
			dec: -61.941391,
			mag: 3.24,
			bv: .225
		},
		{
			id: 99156,
			name: "65The Aql",
			ra: 20.188413,
			dec: -.821461,
			mag: 3.24,
			bv: -.066
		},
		{
			id: 36274,
			name: "Sig Pup",
			ra: 7.487179,
			dec: -43.301432,
			mag: 3.25,
			bv: 1.509
		},
		{
			id: 68675,
			name: "49Pi  Hya",
			ra: 14.106193,
			dec: -26.682361,
			mag: 3.25,
			bv: 1.091
		},
		{
			id: 73486,
			name: "Brachium",
			ra: 15.067839,
			dec: -25.281965,
			mag: 3.25,
			bv: 1.674
		},
		{
			id: 92902,
			name: "Sulafat",
			ra: 18.982395,
			dec: 32.689557,
			mag: 3.25,
			bv: -.049
		},
		{
			id: 17637,
			name: "Gam Hyi",
			ra: 3.787295,
			dec: -74.238962,
			mag: 3.26,
			bv: 1.59
		},
		{
			id: 3086,
			name: "31Del And",
			ra: .655462,
			dec: 30.861024,
			mag: 3.27,
			bv: 1.268
		},
		{
			id: 84711,
			name: "42The Oph",
			ra: 17.366827,
			dec: -24.999545,
			mag: 3.27,
			bv: -.186
		},
		{
			id: 112776,
			name: "Skat",
			ra: 22.910837,
			dec: -15.82082,
			mag: 3.27,
			bv: .066
		},
		{
			id: 24249,
			name: "5Mu  Lep",
			ra: 5.215528,
			dec: -16.205468,
			mag: 3.29,
			bv: -.11
		},
		{
			id: 49958,
			name: "Ome Car",
			ra: 10.228961,
			dec: -70.037903,
			mag: 3.29,
			bv: -.074
		},
		{
			id: 75229,
			name: "Edasich",
			ra: 15.415494,
			dec: 58.966065,
			mag: 3.29,
			bv: 1.166
		},
		{
			id: 21228,
			name: "Alp Dor",
			ra: 4.566598,
			dec: -55.044975,
			mag: 3.3,
			bv: -.079
		},
		{
			id: 51428,
			name: "HIP 51576",
			ra: 10.533743,
			dec: -61.685332,
			mag: 3.3,
			bv: -.089
		},
		{
			id: 29582,
			name: "Propus",
			ra: 6.247961,
			dec: 22.506799,
			mag: 3.31,
			bv: 1.6
		},
		{
			id: 85008,
			name: "Gam Ara",
			ra: 17.423239,
			dec: -56.377727,
			mag: 3.31,
			bv: -.15
		},
		{
			id: 5154,
			name: "Bet Phe",
			ra: 1.101407,
			dec: -46.718414,
			mag: 3.32,
			bv: .885
		},
		{
			id: 14318,
			name: "25Rho Per",
			ra: 3.08627,
			dec: 38.840274,
			mag: 3.32,
			bv: 1.528
		},
		{
			id: 59592,
			name: "Megrez",
			ra: 12.257086,
			dec: 57.032617,
			mag: 3.32,
			bv: .077
		},
		{
			id: 83885,
			name: "Eta Sco",
			ra: 17.202552,
			dec: -43.239189,
			mag: 3.32,
			bv: .441
		},
		{
			id: 87775,
			name: "64Nu  Oph",
			ra: 17.983775,
			dec: -9.773632,
			mag: 3.32,
			bv: .987
		},
		{
			id: 93569,
			name: "40Tau Sgr",
			ra: 19.11567,
			dec: -27.670423,
			mag: 3.32,
			bv: 1.169
		},
		{
			id: 19730,
			name: "Alp Ret",
			ra: 4.240404,
			dec: -62.473858,
			mag: 3.33,
			bv: .915
		},
		{
			id: 54718,
			name: "Chertan",
			ra: 11.237335,
			dec: 15.42957,
			mag: 3.33,
			bv: -.003
		},
		{
			id: 38062,
			name: "Azmidi",
			ra: 7.821571,
			dec: -24.859786,
			mag: 3.34,
			bv: 1.218
		},
		{
			id: 8867,
			name: "Segin",
			ra: 1.906584,
			dec: 63.670101,
			mag: 3.35,
			bv: -.15
		},
		{
			id: 25218,
			name: "28Eta Ori",
			ra: 5.407949,
			dec: -2.397146,
			mag: 3.35,
			bv: -.24
		},
		{
			id: 32276,
			name: "Alzirr",
			ra: 6.754824,
			dec: 12.895591,
			mag: 3.35,
			bv: .443
		},
		{
			id: 41586,
			name: "Muscida",
			ra: 8.504431,
			dec: 60.718169,
			mag: 3.35,
			bv: .856
		},
		{
			id: 95207,
			name: "30Del Aql",
			ra: 19.424972,
			dec: 3.114775,
			mag: 3.36,
			bv: .319
		},
		{
			id: 75035,
			name: "Eps Lup",
			ra: 15.378021,
			dec: -44.689622,
			mag: 3.37,
			bv: -.191
		},
		{
			id: 42990,
			name: "Ashlesha",
			ra: 8.779587,
			dec: 6.418809,
			mag: 3.38,
			bv: .685
		},
		{
			id: 66040,
			name: "Heze",
			ra: 13.57822,
			dec: -.59582,
			mag: 3.38,
			bv: .114
		},
		{
			id: 26142,
			name: "Meissa",
			ra: 5.585633,
			dec: 9.934158,
			mag: 3.39,
			bv: -.16
		},
		{
			id: 50229,
			name: "HIP 50371",
			ra: 10.28472,
			dec: -61.332304,
			mag: 3.39,
			bv: 1.541
		},
		{
			id: 62890,
			name: "Minelauva",
			ra: 12.926725,
			dec: 3.39747,
			mag: 3.39,
			bv: 1.571
		},
		{
			id: 109146,
			name: "21Zet Cep",
			ra: 22.180908,
			dec: 58.201261,
			mag: 3.39,
			bv: 1.558
		},
		{
			id: 20842,
			name: "Chamukuy",
			ra: 4.477705,
			dec: 15.870883,
			mag: 3.4,
			bv: .179
		},
		{
			id: 119131,
			name: "HIP ",
			ra: 17.172783,
			dec: -15.726921,
			mag: 3.4,
			bv: null
		},
		{
			id: 6853,
			name: "Gam Phe",
			ra: 1.472759,
			dec: -43.318234,
			mag: 3.41,
			bv: 1.542
		},
		{
			id: 18677,
			name: "35Lam Tau",
			ra: 4.011338,
			dec: 12.490347,
			mag: 3.41,
			bv: -.099
		},
		{
			id: 67251,
			name: "Nu  Cen",
			ra: 13.825078,
			dec: -41.687709,
			mag: 3.41,
			bv: -.225
		},
		{
			id: 74167,
			name: "Zet Lup",
			ra: 15.20476,
			dec: -52.099247,
			mag: 3.41,
			bv: .918
		},
		{
			id: 102091,
			name: "3Eta Cep",
			ra: 20.754811,
			dec: 61.838782,
			mag: 3.41,
			bv: .912
		},
		{
			id: 111676,
			name: "Homam",
			ra: 22.691033,
			dec: 10.831364,
			mag: 3.41,
			bv: -.086
		},
		{
			id: 8777,
			name: "Mothallah",
			ra: 1.884696,
			dec: 29.578829,
			mag: 3.42,
			bv: .488
		},
		{
			id: 78148,
			name: "Eta Lup",
			ra: 16.002036,
			dec: -38.396706,
			mag: 3.42,
			bv: -.206
		},
		{
			id: 86705,
			name: "86Mu  Her",
			ra: 17.774319,
			dec: 27.720676,
			mag: 3.42,
			bv: .75
		},
		{
			id: 102064,
			name: "Bet Pav",
			ra: 20.749314,
			dec: -66.203212,
			mag: 3.42,
			bv: .163
		},
		{
			id: 44952,
			name: "HIP 45080",
			ra: 9.182804,
			dec: -58.966896,
			mag: 3.43,
			bv: -.19
		},
		{
			id: 50193,
			name: "Adhafera",
			ra: 10.278171,
			dec: 23.417311,
			mag: 3.43,
			bv: .307
		},
		{
			id: 93510,
			name: "16Lam Aql",
			ra: 19.10415,
			dec: -4.882554,
			mag: 3.43,
			bv: -.096
		},
		{
			id: 50230,
			name: "Tania Borealis",
			ra: 10.284952,
			dec: 42.914365,
			mag: 3.45,
			bv: .029
		},
		{
			id: 3814,
			name: "Achird",
			ra: .81826,
			dec: 57.815187,
			mag: 3.46,
			bv: .587
		},
		{
			id: 5353,
			name: "31Eta Cet",
			ra: 1.143164,
			dec: -10.182264,
			mag: 3.46,
			bv: 1.161
		},
		{
			id: 38713,
			name: "Chi Car",
			ra: 7.946313,
			dec: -52.98236,
			mag: 3.46,
			bv: -.177
		},
		{
			id: 74438,
			name: "49Del Boo",
			ra: 15.258376,
			dec: 33.314833,
			mag: 3.46,
			bv: .961
		},
		{
			id: 12673,
			name: "Kaffaljidhma",
			ra: 2.721678,
			dec: 3.235818,
			mag: 3.47,
			bv: .093
		},
		{
			id: 67259,
			name: "Mu  Cen",
			ra: 13.826943,
			dec: -42.473732,
			mag: 3.47,
			bv: -.17
		},
		{
			id: 49441,
			name: "30Eta Leo",
			ra: 10.122209,
			dec: 16.762664,
			mag: 3.48,
			bv: -.031
		},
		{
			id: 81583,
			name: "44Eta Her",
			ra: 16.714933,
			dec: 38.922254,
			mag: 3.48,
			bv: .916
		},
		{
			id: 8087,
			name: "52Tau Cet",
			ra: 1.734479,
			dec: -15.93748,
			mag: 3.49,
			bv: .727
		},
		{
			id: 33769,
			name: "Nganurganity",
			ra: 7.028652,
			dec: -27.93483,
			mag: 3.49,
			bv: 1.729
		},
		{
			id: 55055,
			name: "Alula Borealis",
			ra: 11.307983,
			dec: 33.094306,
			mag: 3.49,
			bv: 1.4
		},
		{
			id: 73327,
			name: "Nekkar",
			ra: 15.032436,
			dec: 40.390566,
			mag: 3.49,
			bv: .956
		},
		{
			id: 90143,
			name: "Alp Tel",
			ra: 18.449561,
			dec: -45.968459,
			mag: 3.49,
			bv: -.179
		},
		{
			id: 112263,
			name: "Eps Gru",
			ra: 22.809239,
			dec: -51.316864,
			mag: 3.49,
			bv: .083
		},
		{
			id: 32672,
			name: "13Kap CMa",
			ra: 6.830683,
			dec: -32.508478,
			mag: 3.5,
			bv: -.116
		},
		{
			id: 35453,
			name: "Wasat",
			ra: 7.335383,
			dec: 21.98232,
			mag: 3.5,
			bv: .374
		},
		{
			id: 112364,
			name: "32Iot Cep",
			ra: 22.82802,
			dec: 66.200408,
			mag: 3.5,
			bv: 1.053
		},
		{
			id: 98026,
			name: "12Gam Sge",
			ra: 19.979285,
			dec: 19.492148,
			mag: 3.51,
			bv: 1.571
		},
		{
			id: 112389,
			name: "Sadalbari",
			ra: 22.833385,
			dec: 24.601579,
			mag: 3.51,
			bv: .933
		},
		{
			id: 17336,
			name: "Rana",
			ra: 3.720806,
			dec: -9.763395,
			mag: 3.52,
			bv: .915
		},
		{
			id: 47373,
			name: "Subra",
			ra: 9.685843,
			dec: 9.892308,
			mag: 3.52,
			bv: .516
		},
		{
			id: 48635,
			name: "Phi Vel",
			ra: 9.947708,
			dec: -54.56779,
			mag: 3.52,
			bv: -.067
		},
		{
			id: 92133,
			name: "Sheliak",
			ra: 18.834665,
			dec: 33.362667,
			mag: 3.52,
			bv: .003
		},
		{
			id: 92793,
			name: "37Xi 2Sgr",
			ra: 18.962167,
			dec: -21.106654,
			mag: 3.52,
			bv: 1.151
		},
		{
			id: 109081,
			name: "Biham",
			ra: 22.169996,
			dec: 6.197865,
			mag: 3.52,
			bv: .086
		},
		{
			id: 118838,
			name: "29Gam Vir",
			ra: 12.694171,
			dec: -1.449235,
			mag: 3.52,
			bv: null
		},
		{
			id: 20837,
			name: "Ain",
			ra: 4.476943,
			dec: 19.180431,
			mag: 3.53,
			bv: 1.014
		},
		{
			id: 40411,
			name: "Tarf",
			ra: 8.275256,
			dec: 9.185545,
			mag: 3.53,
			bv: 1.481
		},
		{
			id: 56174,
			name: "Xi  Hya",
			ra: 11.550038,
			dec: -31.857625,
			mag: 3.54,
			bv: .947
		},
		{
			id: 77280,
			name: "32Mu  Ser",
			ra: 15.827002,
			dec: -3.430208,
			mag: 3.54,
			bv: -.036
		},
		{
			id: 85998,
			name: "55Xi  Ser",
			ra: 17.626445,
			dec: -15.398557,
			mag: 3.54,
			bv: .262
		},
		{
			id: 19992,
			name: "41Ups4Eri",
			ra: 4.298237,
			dec: -33.798348,
			mag: 3.55,
			bv: -.108
		},
		{
			id: 27220,
			name: "14Zet Lep",
			ra: 5.782595,
			dec: -14.82195,
			mag: 3.55,
			bv: .104
		},
		{
			id: 69773,
			name: "Iot Lup",
			ra: 14.323396,
			dec: -46.058093,
			mag: 3.55,
			bv: -.184
		},
		{
			id: 89660,
			name: "44Chi Dra",
			ra: 18.350736,
			dec: 72.732843,
			mag: 3.55,
			bv: .489
		},
		{
			id: 98924,
			name: "Del Pav",
			ra: 20.145157,
			dec: -66.182068,
			mag: 3.55,
			bv: .751
		},
		{
			id: 1559,
			name: "8Iot Cet",
			ra: .323799,
			dec: -8.823921,
			mag: 3.56,
			bv: 1.214
		},
		{
			id: 10578,
			name: "Phi Eri",
			ra: 2.275154,
			dec: -51.512165,
			mag: 3.56,
			bv: -.12
		},
		{
			id: 55118,
			name: "12Del Crt",
			ra: 11.322347,
			dec: -14.778541,
			mag: 3.56,
			bv: 1.112
		},
		{
			id: 82294,
			name: "Pipirima",
			ra: 16.872263,
			dec: -38.017536,
			mag: 3.56,
			bv: -.21
		},
		{
			id: 37633,
			name: "77Kap Gem",
			ra: 7.740793,
			dec: 24.397993,
			mag: 3.57,
			bv: .932
		},
		{
			id: 44343,
			name: "Alkaphrah",
			ra: 9.060427,
			dec: 47.156525,
			mag: 3.57,
			bv: .007
		},
		{
			id: 70828,
			name: "25Rho Boo",
			ra: 14.5305,
			dec: 30.371437,
			mag: 3.57,
			bv: 1.298
		},
		{
			id: 74948,
			name: "Phi1Lup",
			ra: 15.36344,
			dec: -36.261376,
			mag: 3.57,
			bv: 1.534
		},
		{
			id: 35253,
			name: "54Lam Gem",
			ra: 7.30155,
			dec: 16.540383,
			mag: 3.58,
			bv: .106
		},
		{
			id: 99743,
			name: "Algedi",
			ra: 20.300904,
			dec: -12.544852,
			mag: 3.58,
			bv: .883
		},
		{
			id: 7593,
			name: "Nembus",
			ra: 1.633205,
			dec: 48.628213,
			mag: 3.59,
			bv: 1.275
		},
		{
			id: 24614,
			name: "20Tau Ori",
			ra: 5.293442,
			dec: -6.844409,
			mag: 3.59,
			bv: -.115
		},
		{
			id: 27006,
			name: "13Gam Lep",
			ra: 5.741057,
			dec: -22.448382,
			mag: 3.59,
			bv: .481
		},
		{
			id: 57584,
			name: "Zavijava",
			ra: 11.844922,
			dec: 1.764718,
			mag: 3.59,
			bv: .518
		},
		{
			id: 60075,
			name: "Ginan",
			ra: 12.356031,
			dec: -60.401147,
			mag: 3.59,
			bv: 1.389
		},
		{
			id: 6523,
			name: "45The Cet",
			ra: 1.40039,
			dec: -8.183257,
			mag: 3.6,
			bv: 1.065
		},
		{
			id: 32932,
			name: "34The Gem",
			ra: 6.879816,
			dec: 33.961254,
			mag: 3.6,
			bv: .102
		},
		{
			id: 42416,
			name: "HIP 42536",
			ra: 8.671554,
			dec: -52.921887,
			mag: 3.6,
			bv: -.168
		},
		{
			id: 46518,
			name: "Psi Vel",
			ra: 9.511674,
			dec: -40.466769,
			mag: 3.6,
			bv: .371
		},
		{
			id: 76235,
			name: "39Ups Lib",
			ra: 15.61707,
			dec: -28.135079,
			mag: 3.6,
			bv: 1.361
		},
		{
			id: 85467,
			name: "Del Ara",
			ra: 17.518318,
			dec: -60.683848,
			mag: 3.6,
			bv: -.104
		},
		{
			id: 13176,
			name: "Bharani",
			ra: 2.833063,
			dec: 27.260507,
			mag: 3.61,
			bv: -.1
		},
		{
			id: 15861,
			name: "1Omi Tau",
			ra: 3.413554,
			dec: 9.02887,
			mag: 3.61,
			bv: .887
		},
		{
			id: 49700,
			name: "41Lam Hya",
			ra: 10.176467,
			dec: -12.354083,
			mag: 3.61,
			bv: 1.007
		},
		{
			id: 63411,
			name: "Del Mus",
			ra: 13.037759,
			dec: -71.548855,
			mag: 3.61,
			bv: 1.19
		},
		{
			id: 86661,
			name: "Eta Pav",
			ra: 17.762221,
			dec: -64.723871,
			mag: 3.61,
			bv: 1.161
		},
		{
			id: 7083,
			name: "Alpherg",
			ra: 1.524725,
			dec: 15.345823,
			mag: 3.62,
			bv: .974
		},
		{
			id: 17805,
			name: "Atlas",
			ra: 3.819373,
			dec: 24.053415,
			mag: 3.62,
			bv: -.07
		},
		{
			id: 37711,
			name: "HIP 37819",
			ra: 7.754249,
			dec: -37.968584,
			mag: 3.62,
			bv: 1.706
		},
		{
			id: 82477,
			name: "Zet2Sco",
			ra: 16.909731,
			dec: -42.361313,
			mag: 3.62,
			bv: 1.393
		},
		{
			id: 113366,
			name: "1Omi And",
			ra: 23.032017,
			dec: 42.325979,
			mag: 3.62,
			bv: -.099
		},
		{
			id: 57190,
			name: "Lam Mus",
			ra: 11.760141,
			dec: -66.728763,
			mag: 3.63,
			bv: .16
		},
		{
			id: 101442,
			name: "Rotanev",
			ra: 20.625816,
			dec: 14.595087,
			mag: 3.64,
			bv: .425
		},
		{
			id: 20155,
			name: "Prima Hyadum",
			ra: 4.329889,
			dec: 15.627642,
			mag: 3.65,
			bv: .981
		},
		{
			id: 46600,
			name: "23    UMa",
			ra: 9.525453,
			dec: 63.061861,
			mag: 3.65,
			bv: .36
		},
		{
			id: 76997,
			name: "28Bet Ser",
			ra: 15.769793,
			dec: 15.421826,
			mag: 3.65,
			bv: .073
		},
		{
			id: 88439,
			name: "The Ara",
			ra: 18.11052,
			dec: -50.091477,
			mag: 3.65,
			bv: -.101
		},
		{
			id: 110614,
			name: "55Zet1Aqr",
			ra: 22.480531,
			dec: -.019972,
			mag: 3.65,
			bv: .406
		},
		{
			id: 75466,
			name: "Nusakan",
			ra: 15.463818,
			dec: 29.105703,
			mag: 3.66,
			bv: .319
		},
		{
			id: 76365,
			name: "40Tau Lib",
			ra: 15.64427,
			dec: -29.777754,
			mag: 3.66,
			bv: -.177
		},
		{
			id: 68537,
			name: "Thuban",
			ra: 14.073165,
			dec: 64.37585,
			mag: 3.67,
			bv: -.049
		},
		{
			id: 102895,
			name: "Bet Ind",
			ra: 20.913498,
			dec: -58.454155,
			mag: 3.67,
			bv: 1.25
		},
		{
			id: 22496,
			name: "3Pi 4Ori",
			ra: 4.853434,
			dec: 5.605104,
			mag: 3.68,
			bv: -.157
		},
		{
			id: 42709,
			name: "Alp Pyx",
			ra: 8.726539,
			dec: -33.186385,
			mag: 3.68,
			bv: -.18
		},
		{
			id: 97056,
			name: "7Del Sge",
			ra: 19.789795,
			dec: 18.534286,
			mag: 3.68,
			bv: 1.313
		},
		{
			id: 113980,
			name: "88    Aqr",
			ra: 23.157443,
			dec: -21.17241,
			mag: 3.68,
			bv: 1.202
		},
		{
			id: 2914,
			name: "Fulu",
			ra: .616188,
			dec: 53.896909,
			mag: 3.69,
			bv: -.196
		},
		{
			id: 8989,
			name: "Chi Eri",
			ra: 1.932564,
			dec: -51.608896,
			mag: 3.69,
			bv: .844
		},
		{
			id: 23398,
			name: "Saclateni",
			ra: 5.041301,
			dec: 41.075837,
			mag: 3.69,
			bv: 1.154
		},
		{
			id: 47719,
			name: "HIP 47854",
			ra: 9.754117,
			dec: -62.507903,
			mag: 3.69,
			bv: 1.01
		},
		{
			id: 57226,
			name: "Taiyangshou",
			ra: 11.767515,
			dec: 47.779406,
			mag: 3.69,
			bv: 1.181
		},
		{
			id: 106642,
			name: "Nashira",
			ra: 21.668181,
			dec: -16.662308,
			mag: 3.69,
			bv: .32
		},
		{
			id: 15436,
			name: "16Tau4Eri",
			ra: 3.325278,
			dec: -21.757864,
			mag: 3.7,
			bv: 1.614
		},
		{
			id: 87661,
			name: "92Xi  Her",
			ra: 17.962744,
			dec: 29.24788,
			mag: 3.7,
			bv: .935
		},
		{
			id: 114609,
			name: "6Gam Psc",
			ra: 23.286094,
			dec: 3.282289,
			mag: 3.7,
			bv: .916
		},
		{
			id: 22744,
			name: "8Pi 5Ori",
			ra: 4.904193,
			dec: 2.440672,
			mag: 3.71,
			bv: -.179
		},
		{
			id: 28032,
			name: "16Eta Lep",
			ra: 5.940082,
			dec: -14.1677,
			mag: 3.71,
			bv: .337
		},
		{
			id: 38304,
			name: "HIP 38414",
			ra: 7.870288,
			dec: -40.575786,
			mag: 3.71,
			bv: 1.012
		},
		{
			id: 77386,
			name: "37Eps Ser",
			ra: 15.846935,
			dec: 4.47773,
			mag: 3.71,
			bv: .147
		},
		{
			id: 88494,
			name: "72    Oph",
			ra: 18.122496,
			dec: 9.563847,
			mag: 3.71,
			bv: .159
		},
		{
			id: 97725,
			name: "Alshain",
			ra: 19.921887,
			dec: 6.406763,
			mag: 3.71,
			bv: .855
		},
		{
			id: 16496,
			name: "Ran",
			ra: 3.548848,
			dec: -9.458262,
			mag: 3.72,
			bv: .881
		},
		{
			id: 17457,
			name: "Electra",
			ra: 3.747927,
			dec: 24.113339,
			mag: 3.72,
			bv: -.105
		},
		{
			id: 28287,
			name: "33Del Aur",
			ra: 5.992111,
			dec: 54.284656,
			mag: 3.72,
			bv: 1.01
		},
		{
			id: 103725,
			name: "62Xi  Cyg",
			ra: 21.082184,
			dec: 43.927852,
			mag: 3.72,
			bv: 1.609
		},
		{
			id: 16044,
			name: "2Xi  Tau",
			ra: 3.45282,
			dec: 9.73268,
			mag: 3.73,
			bv: -.082
		},
		{
			id: 71994,
			name: "109    Vir",
			ra: 14.770812,
			dec: 1.892885,
			mag: 3.73,
			bv: -.005
		},
		{
			id: 87314,
			name: "Grumium",
			ra: 17.892134,
			dec: 56.872643,
			mag: 3.73,
			bv: 1.177
		},
		{
			id: 106746,
			name: "Nu  Oct",
			ra: 21.691253,
			dec: -77.390046,
			mag: 3.73,
			bv: 1.008
		},
		{
			id: 112601,
			name: "73Lam Aqr",
			ra: 22.87691,
			dec: -7.579599,
			mag: 3.73,
			bv: 1.626
		},
		{
			id: 8628,
			name: "Baten Kaitos",
			ra: 1.857676,
			dec: -10.335038,
			mag: 3.74,
			bv: 1.136
		},
		{
			id: 79928,
			name: "20Gam Her",
			ra: 16.365338,
			dec: 19.15313,
			mag: 3.74,
			bv: .299
		},
		{
			id: 104549,
			name: "65Tau Cyg",
			ra: 21.246517,
			dec: 38.045317,
			mag: 3.74,
			bv: .393
		},
		{
			id: 44383,
			name: "HIP 44511",
			ra: 9.069248,
			dec: -47.097737,
			mag: 3.75,
			bv: 1.174
		},
		{
			id: 86839,
			name: "62Gam Oph",
			ra: 17.798211,
			dec: 2.707276,
			mag: 3.75,
			bv: .043
		},
		{
			id: 26004,
			name: "Bet Dor",
			ra: 5.560421,
			dec: -62.489825,
			mag: 3.76,
			bv: .64
		},
		{
			id: 27585,
			name: "15Del Lep",
			ra: 5.855357,
			dec: -20.879089,
			mag: 3.76,
			bv: .984
		},
		{
			id: 30794,
			name: "11Bet Mon",
			ra: 6.480297,
			dec: -7.033062,
			mag: 3.76,
			bv: -.113
		},
		{
			id: 93388,
			name: "39Omi Sgr",
			ra: 19.07805,
			dec: -21.741496,
			mag: 3.76,
			bv: 1.012
		},
		{
			id: 95554,
			name: "10Iot2Cyg",
			ra: 19.495098,
			dec: 51.729779,
			mag: 3.76,
			bv: .148
		},
		{
			id: 110822,
			name: "7Alp Lac",
			ra: 22.521515,
			dec: 50.282491,
			mag: 3.76,
			bv: .031
		},
		{
			id: 13234,
			name: "Miram",
			ra: 2.844945,
			dec: 55.895496,
			mag: 3.77,
			bv: 1.69
		},
		{
			id: 17487,
			name: "41Nu  Per",
			ra: 3.753232,
			dec: 42.578549,
			mag: 3.77,
			bv: .425
		},
		{
			id: 20405,
			name: "Secunda Hyadum",
			ra: 4.382247,
			dec: 17.542514,
			mag: 3.77,
			bv: .983
		},
		{
			id: 26484,
			name: "48Sig Ori",
			ra: 5.645769,
			dec: -2.600069,
			mag: 3.77,
			bv: -.19
		},
		{
			id: 41195,
			name: "Bet Vol",
			ra: 8.428951,
			dec: -66.13689,
			mag: 3.77,
			bv: 1.132
		},
		{
			id: 42452,
			name: "HIP 42570",
			ra: 8.677103,
			dec: -46.648744,
			mag: 3.77,
			bv: .67
		},
		{
			id: 82112,
			name: "Eta Ara",
			ra: 16.82976,
			dec: -59.041378,
			mag: 3.77,
			bv: 1.562
		},
		{
			id: 101629,
			name: "Sualocin",
			ra: 20.660635,
			dec: 15.912072,
			mag: 3.77,
			bv: -.057
		},
		{
			id: 105540,
			name: "34Zet Cap",
			ra: 21.444452,
			dec: -22.411332,
			mag: 3.77,
			bv: 1.002
		},
		{
			id: 108830,
			name: "24Iot Peg",
			ra: 22.116847,
			dec: 25.345112,
			mag: 3.77,
			bv: .435
		},
		{
			id: 34389,
			name: "Gam2Vol",
			ra: 7.145788,
			dec: -70.498932,
			mag: 3.78,
			bv: 1.006
		},
		{
			id: 35946,
			name: "60Iot Gem",
			ra: 7.428779,
			dec: 27.79808,
			mag: 3.78,
			bv: 1.024
		},
		{
			id: 48182,
			name: "29Ups UMa",
			ra: 9.849867,
			dec: 59.038735,
			mag: 3.78,
			bv: .291
		},
		{
			id: 53099,
			name: "HIP 53253",
			ra: 10.891559,
			dec: -58.853171,
			mag: 3.78,
			bv: .945
		},
		{
			id: 71569,
			name: "30Zet Boo",
			ra: 14.68582,
			dec: 13.7283,
			mag: 3.78,
			bv: .044
		},
		{
			id: 102287,
			name: "Albali",
			ra: 20.794598,
			dec: -9.495776,
			mag: 3.78,
			bv: 0
		},
		{
			id: 14632,
			name: "Misam",
			ra: 3.158258,
			dec: 44.857544,
			mag: 3.79,
			bv: .98
		},
		{
			id: 53075,
			name: "Praecipua",
			ra: 10.888526,
			dec: 34.214871,
			mag: 3.79,
			bv: 1.04
		},
		{
			id: 14843,
			name: "Dalim",
			ra: 3.201249,
			dec: -28.987618,
			mag: 3.8,
			bv: .543
		},
		{
			id: 37124,
			name: "HIP 37229",
			ra: 7.647186,
			dec: -26.803836,
			mag: 3.8,
			bv: -.159
		},
		{
			id: 76044,
			name: "13Del Ser",
			ra: 15.580041,
			dec: 10.538867,
			mag: 3.8,
			bv: .268
		},
		{
			id: 94484,
			name: "1Kap Cyg",
			ra: 19.28504,
			dec: 53.368459,
			mag: 3.8,
			bv: .95
		},
		{
			id: 99356,
			name: "31    Cyg",
			ra: 20.227196,
			dec: 46.741329,
			mag: 3.8,
			bv: 1.27
		},
		{
			id: 21340,
			name: "Theemin",
			ra: 4.592512,
			dec: -30.562341,
			mag: 3.81,
			bv: .957
		},
		{
			id: 51087,
			name: "HIP 51232",
			ra: 10.464649,
			dec: -58.739403,
			mag: 3.81,
			bv: .317
		},
		{
			id: 76716,
			name: "8Gam CrB",
			ra: 15.712381,
			dec: 26.295637,
			mag: 3.81,
			bv: .02
		},
		{
			id: 116218,
			name: "16Lam And",
			ra: 23.626056,
			dec: 46.458152,
			mag: 3.81,
			bv: .984
		},
		{
			id: 9467,
			name: "Alrescha",
			ra: 2.034117,
			dec: 2.763759,
			mag: 3.82,
			bv: .024
		},
		{
			id: 45557,
			name: "38    Lyn",
			ra: 9.314069,
			dec: 36.802597,
			mag: 3.82,
			bv: .066
		},
		{
			id: 56044,
			name: "Giausar",
			ra: 11.523407,
			dec: 69.331076,
			mag: 3.82,
			bv: 1.613
		},
		{
			id: 80637,
			name: "Marfik",
			ra: 16.515229,
			dec: 1.983923,
			mag: 3.82,
			bv: .022
		},
		{
			id: 86148,
			name: "85Iot Her",
			ra: 17.657747,
			dec: 46.006332,
			mag: 3.82,
			bv: -.179
		},
		{
			id: 50924,
			name: "42Mu  Hya",
			ra: 10.434842,
			dec: -16.83629,
			mag: 3.83,
			bv: 1.456
		},
		{
			id: 68027,
			name: "Phi Cen",
			ra: 13.971186,
			dec: -42.100753,
			mag: 3.83,
			bv: -.224
		},
		{
			id: 72144,
			name: "Alp Aps",
			ra: 14.797701,
			dec: -79.044751,
			mag: 3.83,
			bv: 1.433
		},
		{
			id: 17398,
			name: "Bet Ret",
			ra: 3.736593,
			dec: -64.806903,
			mag: 3.84,
			bv: 1.133
		},
		{
			id: 17406,
			name: "Atik",
			ra: 3.738648,
			dec: 32.288248,
			mag: 3.84,
			bv: .022
		},
		{
			id: 20833,
			name: "77The1Tau",
			ra: 4.476248,
			dec: 15.962181,
			mag: 3.84,
			bv: .952
		},
		{
			id: 43659,
			name: "HIP 43783",
			ra: 8.917457,
			dec: -60.644609,
			mag: 3.84,
			bv: -.104
		},
		{
			id: 51475,
			name: "47Rho Leo",
			ra: 10.546853,
			dec: 9.306586,
			mag: 3.84,
			bv: -.148
		},
		{
			id: 51837,
			name: "HIP 51986",
			ra: 10.621717,
			dec: -48.22562,
			mag: 3.84,
			bv: .3
		},
		{
			id: 61008,
			name: "Gam Mus",
			ra: 12.541134,
			dec: -72.132988,
			mag: 3.84,
			bv: -.157
		},
		{
			id: 88517,
			name: "103Omi Her",
			ra: 18.125708,
			dec: 28.762488,
			mag: 3.84,
			bv: -.018
		},
		{
			id: 89064,
			name: "Polis",
			ra: 18.229392,
			dec: -21.058834,
			mag: 3.84,
			bv: .195
		},
		{
			id: 97124,
			name: "63Eps Dra",
			ra: 19.80285,
			dec: 70.26793,
			mag: 3.84,
			bv: .888
		},
		{
			id: 19697,
			name: "Alp Hor",
			ra: 4.233363,
			dec: -42.294368,
			mag: 3.85,
			bv: 1.085
		},
		{
			id: 27253,
			name: "Bet Pic",
			ra: 5.788079,
			dec: -51.066514,
			mag: 3.85,
			bv: .171
		},
		{
			id: 30204,
			name: "Del Col",
			ra: 6.368564,
			dec: -33.4364,
			mag: 3.85,
			bv: .858
		},
		{
			id: 50050,
			name: "HIP 50191",
			ra: 10.245607,
			dec: -42.121942,
			mag: 3.85,
			bv: .051
		},
		{
			id: 61088,
			name: "5Kap Dra",
			ra: 12.558058,
			dec: 69.788238,
			mag: 3.85,
			bv: -.116
		},
		{
			id: 61429,
			name: "Tau Cen",
			ra: 12.628394,
			dec: -48.541304,
			mag: 3.85,
			bv: .049
		},
		{
			id: 77836,
			name: "41Gam Ser",
			ra: 15.940882,
			dec: 15.661617,
			mag: 3.85,
			bv: .478
		},
		{
			id: 89860,
			name: "109    Her",
			ra: 18.394967,
			dec: 21.769752,
			mag: 3.85,
			bv: 1.168
		},
		{
			id: 90835,
			name: "Alp Sct",
			ra: 18.586785,
			dec: -8.244073,
			mag: 3.85,
			bv: 1.317
		},
		{
			id: 4426,
			name: "37Mu  And",
			ra: .945885,
			dec: 38.499345,
			mag: 3.86,
			bv: .13
		},
		{
			id: 21541,
			name: "Sceptrum",
			ra: 4.63634,
			dec: -14.30402,
			mag: 3.86,
			bv: 1.082
		},
		{
			id: 25794,
			name: "Eps Col",
			ra: 5.520209,
			dec: -35.470519,
			mag: 3.86,
			bv: 1.13
		},
		{
			id: 79423,
			name: "Del TrA",
			ra: 16.257297,
			dec: -63.685682,
			mag: 3.86,
			bv: 1.105
		},
		{
			id: 80819,
			name: "Gam Aps",
			ra: 16.557609,
			dec: -78.897148,
			mag: 3.86,
			bv: .923
		},
		{
			id: 87537,
			name: "91The Her",
			ra: 17.93755,
			dec: 37.250539,
			mag: 3.86,
			bv: 1.35
		},
		{
			id: 110049,
			name: "Sadachbia",
			ra: 22.360938,
			dec: -1.387331,
			mag: 3.86,
			bv: -.057
		},
		{
			id: 17532,
			name: "Maia",
			ra: 3.763779,
			dec: 24.367748,
			mag: 3.87,
			bv: -.063
		},
		{
			id: 42904,
			name: "HIP 43023",
			ra: 8.767124,
			dec: -46.041527,
			mag: 3.87,
			bv: .015
		},
		{
			id: 68064,
			name: "Ups1Cen",
			ra: 13.977987,
			dec: -44.803584,
			mag: 3.87,
			bv: -.208
		},
		{
			id: 71731,
			name: "107Mu  Vir",
			ra: 14.717673,
			dec: -5.658207,
			mag: 3.87,
			bv: .385
		},
		{
			id: 77868,
			name: "Iklil",
			ra: 15.948077,
			dec: -29.214073,
			mag: 3.87,
			bv: -.199
		},
		{
			id: 97493,
			name: "55Eta Aql",
			ra: 19.874547,
			dec: 1.005661,
			mag: 3.87,
			bv: .63
		},
		{
			id: 763,
			name: "Eps Phe",
			ra: .156836,
			dec: -45.747426,
			mag: 3.88,
			bv: 1.013
		},
		{
			id: 8813,
			name: "Mesarthim",
			ra: 1.89217,
			dec: 19.293852,
			mag: 3.88,
			bv: -.047
		},
		{
			id: 48318,
			name: "Rasalas",
			ra: 9.879398,
			dec: 26.006951,
			mag: 3.88,
			bv: 1.222
		},
		{
			id: 74148,
			name: "Kap1Lup",
			ra: 15.198918,
			dec: -48.737819,
			mag: 3.88,
			bv: -.029
		},
		{
			id: 114059,
			name: "Iot Gru",
			ra: 23.17264,
			dec: -45.246711,
			mag: 3.88,
			bv: .998
		},
		{
			id: 13667,
			name: "Azha",
			ra: 2.940458,
			dec: -8.898144,
			mag: 3.89,
			bv: 1.088
		},
		{
			id: 33065,
			name: "16Omi1CMa",
			ra: 6.902209,
			dec: -24.184211,
			mag: 3.89,
			bv: 1.74
		},
		{
			id: 45204,
			name: "22The Hya",
			ra: 9.239405,
			dec: 2.31428,
			mag: 3.89,
			bv: -.06
		},
		{
			id: 59945,
			name: "Zaniah",
			ra: 12.331766,
			dec: -.666803,
			mag: 3.89,
			bv: .026
		},
		{
			id: 97799,
			name: "21Eta Cyg",
			ra: 19.938438,
			dec: 35.083424,
			mag: 3.89,
			bv: 1.019
		},
		{
			id: 47297,
			name: "Ukdah",
			ra: 9.664267,
			dec: -1.14281,
			mag: 3.9,
			bv: 1.313
		},
		{
			id: 55260,
			name: "Pi  Cen",
			ra: 11.350117,
			dec: -54.491019,
			mag: 3.9,
			bv: -.157
		},
		{
			id: 65729,
			name: "HIP 65936",
			ra: 13.517405,
			dec: -39.407307,
			mag: 3.9,
			bv: 1.186
		},
		{
			id: 18860,
			name: "38Nu  Tau",
			ra: 4.052606,
			dec: 5.989305,
			mag: 3.91,
			bv: .032
		},
		{
			id: 41190,
			name: "HIP 41307",
			ra: 8.427676,
			dec: -3.906424,
			mag: 3.91,
			bv: -.012
		},
		{
			id: 60635,
			name: "Sig Cen",
			ra: 12.467331,
			dec: -50.230635,
			mag: 3.91,
			bv: -.192
		},
		{
			id: 73579,
			name: "Pi  Lup",
			ra: 15.085303,
			dec: -47.051245,
			mag: 3.91,
			bv: -.144
		},
		{
			id: 76100,
			name: "Zubenelhakrabi",
			ra: 15.592105,
			dec: -14.789537,
			mag: 3.91,
			bv: 1.007
		},
		{
			id: 79750,
			name: "22Tau Her",
			ra: 16.329011,
			dec: 46.313366,
			mag: 3.91,
			bv: -.151
		},
		{
			id: 82952,
			name: "58Eps Her",
			ra: 17.004827,
			dec: 30.926405,
			mag: 3.92,
			bv: -.018
		},
		{
			id: 94873,
			name: "44Rho1Sgr",
			ra: 19.361211,
			dec: -17.847197,
			mag: 3.92,
			bv: .228
		},
		{
			id: 104649,
			name: "Kitalpha",
			ra: 21.263731,
			dec: 5.247845,
			mag: 3.92,
			bv: .549
		},
		{
			id: 2069,
			name: "Kap Phe",
			ra: .436716,
			dec: -43.679829,
			mag: 3.93,
			bv: .175
		},
		{
			id: 7068,
			name: "Del Phe",
			ra: 1.520851,
			dec: -49.072702,
			mag: 3.93,
			bv: .972
		},
		{
			id: 13497,
			name: "18Tau Per",
			ra: 2.904295,
			dec: 52.762479,
			mag: 3.93,
			bv: .758
		},
		{
			id: 21391,
			name: "48Nu  Eri",
			ra: 4.605317,
			dec: -3.352459,
			mag: 3.93,
			bv: -.21
		},
		{
			id: 37397,
			name: "Zet Vol",
			ra: 7.697004,
			dec: -72.606098,
			mag: 3.93,
			bv: 1.033
		},
		{
			id: 54304,
			name: "HIP 54463",
			ra: 11.143165,
			dec: -58.975037,
			mag: 3.93,
			bv: 1.225
		},
		{
			id: 78693,
			name: "9Ome1Sco",
			ra: 16.113452,
			dec: -20.669192,
			mag: 3.93,
			bv: -.046
		},
		{
			id: 87920,
			name: "67    Oph",
			ra: 18.010754,
			dec: 2.931568,
			mag: 3.93,
			bv: .029
		},
		{
			id: 5337,
			name: "Wurren",
			ra: 1.139742,
			dec: -55.24576,
			mag: 3.94,
			bv: -.12
		},
		{
			id: 37340,
			name: "26Alp Mon",
			ra: 7.687454,
			dec: -9.551131,
			mag: 3.94,
			bv: 1.022
		},
		{
			id: 37570,
			name: "3    Pup",
			ra: 7.73013,
			dec: -28.954826,
			mag: 3.94,
			bv: .16
		},
		{
			id: 42792,
			name: "Asellus Australis",
			ra: 8.74475,
			dec: 18.154309,
			mag: 3.94,
			bv: 1.083
		},
		{
			id: 103081,
			name: "58Nu  Cyg",
			ra: 20.952893,
			dec: 41.167136,
			mag: 3.94,
			bv: .027
		},
		{
			id: 9577,
			name: "50    Cas",
			ra: 2.057268,
			dec: 72.421294,
			mag: 3.95,
			bv: -.002
		},
		{
			id: 31512,
			name: "7Nu 2CMa",
			ra: 6.611399,
			dec: -19.255879,
			mag: 3.95,
			bv: 1.037
		},
		{
			id: 118887,
			name: "79Zet UMa",
			ra: 13.398996,
			dec: 54.920471,
			mag: 3.95,
			bv: .13
		},
		{
			id: 19296,
			name: "48    Per",
			ra: 4.144357,
			dec: 47.712513,
			mag: 3.96,
			bv: -.025
		},
		{
			id: 28256,
			name: "Eta Col",
			ra: 5.985778,
			dec: -42.815135,
			mag: 3.96,
			bv: 1.146
		},
		{
			id: 44120,
			name: "HIP 44248",
			ra: 9.010685,
			dec: 41.782911,
			mag: 3.96,
			bv: .463
		},
		{
			id: 44972,
			name: "HIP 45101",
			ra: 9.187985,
			dec: -62.316977,
			mag: 3.96,
			bv: -.18
		},
		{
			id: 94946,
			name: "Arkab Prior",
			ra: 19.377303,
			dec: -44.458965,
			mag: 3.96,
			bv: -.085
		},
		{
			id: 95052,
			name: "Rukbat",
			ra: 19.398103,
			dec: -40.61594,
			mag: 3.96,
			bv: -.105
		},
		{
			id: 99529,
			name: "32    Cyg",
			ra: 20.257867,
			dec: 47.714208,
			mag: 3.96,
			bv: 1.451
		},
		{
			id: 115073,
			name: "98    Aqr",
			ra: 23.382842,
			dec: -20.10058,
			mag: 3.96,
			bv: 1.082
		},
		{
			id: 20483,
			name: "Beemim",
			ra: 4.400613,
			dec: -34.016846,
			mag: 3.97,
			bv: 1.468
		},
		{
			id: 27604,
			name: "32Nu  Aur",
			ra: 5.858166,
			dec: 39.14848,
			mag: 3.97,
			bv: 1.132
		},
		{
			id: 35132,
			name: "Del Vol",
			ra: 7.280508,
			dec: -67.957152,
			mag: 3.97,
			bv: .76
		},
		{
			id: 42396,
			name: "Bet Pyx",
			ra: 8.668373,
			dec: -35.308352,
			mag: 3.97,
			bv: .936
		},
		{
			id: 59267,
			name: "Rho Cen",
			ra: 12.194202,
			dec: -52.36846,
			mag: 3.97,
			bv: -.156
		},
		{
			id: 77398,
			name: "5Chi Lup",
			ra: 15.849316,
			dec: -33.627165,
			mag: 3.97,
			bv: -.045
		},
		{
			id: 98184,
			name: "Eps Pav",
			ra: 20.009845,
			dec: -72.910504,
			mag: 3.97,
			bv: -.032
		},
		{
			id: 110650,
			name: "Del1Gru",
			ra: 22.487825,
			dec: -43.495565,
			mag: 3.97,
			bv: 1.022
		},
		{
			id: 112084,
			name: "47Lam Peg",
			ra: 22.775521,
			dec: 23.565654,
			mag: 3.97,
			bv: 1.07
		},
		{
			id: 18567,
			name: "Menkib",
			ra: 3.98275,
			dec: 35.791033,
			mag: 3.98,
			bv: .016
		},
		{
			id: 106139,
			name: "73Rho Cyg",
			ra: 21.56635,
			dec: 45.591837,
			mag: 3.98,
			bv: .885
		},
		{
			id: 9328,
			name: "59Ups Cet",
			ra: 2.000084,
			dec: -21.077831,
			mag: 3.99,
			bv: 1.554
		},
		{
			id: 29578,
			name: "5Gam Mon",
			ra: 6.247592,
			dec: -6.274776,
			mag: 3.99,
			bv: 1.319
		},
		{
			id: 50809,
			name: "HIP 50954",
			ra: 10.406592,
			dec: -74.031612,
			mag: 3.99,
			bv: .369
		},
		{
			id: 65272,
			name: "Alcor",
			ra: 13.420413,
			dec: 54.987958,
			mag: 3.99,
			bv: .169
		},
		{
			id: 114634,
			name: "Gam Tuc",
			ra: 23.290498,
			dec: -58.235734,
			mag: 3.99,
			bv: .41
		},
		{
			id: 44254,
			name: "Alp Vol",
			ra: 9.040777,
			dec: -66.396076,
			mag: 4,
			bv: .145
		},
		{
			id: 55476,
			name: "78Iot Leo",
			ra: 11.398736,
			dec: 10.529509,
			mag: 4,
			bv: .423
		},
		{
			id: 79134,
			name: "Jabbah",
			ra: 16.199926,
			dec: -19.460708,
			mag: 4,
			bv: .076
		},
		{
			id: 8053,
			name: "Phi Per",
			ra: 1.727675,
			dec: 50.688732,
			mag: 4.01,
			bv: -.098
		},
		{
			id: 22056,
			name: "57Mu  Eri",
			ra: 4.758375,
			dec: -3.254657,
			mag: 4.01,
			bv: -.148
		},
		{
			id: 34e3,
			name: "Mekbuda",
			ra: 7.068481,
			dec: 20.570297,
			mag: 4.01,
			bv: .899
		},
		{
			id: 34943,
			name: "28Ome CMa",
			ra: 7.246849,
			dec: -26.772667,
			mag: 4.01,
			bv: -.15
		},
		{
			id: 71639,
			name: "HIP 71865",
			ra: 14.699332,
			dec: -37.793498,
			mag: 4.01,
			bv: -.157
		},
		{
			id: 78290,
			name: "13The Dra",
			ra: 16.031532,
			dec: 58.565251,
			mag: 4.01,
			bv: .528
		},
		{
			id: 79759,
			name: "Gam2Nor",
			ra: 16.330687,
			dec: -50.155508,
			mag: 4.01,
			bv: 1.08
		},
		{
			id: 91507,
			name: "Zet Pav",
			ra: 18.71726,
			dec: -71.428113,
			mag: 4.01,
			bv: 1.134
		},
		{
			id: 100750,
			name: "41    Cyg",
			ra: 20.489926,
			dec: 30.368555,
			mag: 4.01,
			bv: .404
		},
		{
			id: 43286,
			name: "Gam Pyx",
			ra: 8.842204,
			dec: -27.709844,
			mag: 4.02,
			bv: 1.272
		},
		{
			id: 59020,
			name: "Alchiba",
			ra: 12.140225,
			dec: -24.728875,
			mag: 4.02,
			bv: .334
		},
		{
			id: 92951,
			name: "13Eps Aql",
			ra: 18.993711,
			dec: 15.068298,
			mag: 4.02,
			bv: 1.082
		},
		{
			id: 93136,
			name: "12    Aql",
			ra: 19.028008,
			dec: -5.739115,
			mag: 4.02,
			bv: 1.079
		},
		{
			id: 10645,
			name: "9Gam Tri",
			ra: 2.288573,
			dec: 33.847194,
			mag: 4.03,
			bv: .019
		},
		{
			id: 23467,
			name: "10Bet Cam",
			ra: 5.05697,
			dec: 60.442245,
			mag: 4.03,
			bv: .921
		},
		{
			id: 42984,
			name: "48Iot Cnc",
			ra: 8.778284,
			dec: 28.759898,
			mag: 4.03,
			bv: 1.007
		},
		{
			id: 62803,
			name: "Mu 1Cru",
			ra: 12.9099,
			dec: -57.177924,
			mag: 4.03,
			bv: -.18
		},
		{
			id: 88327,
			name: "70    Oph",
			ra: 18.090913,
			dec: 2.500099,
			mag: 4.03,
			bv: .86
		},
		{
			id: 101095,
			name: "Aldulfin",
			ra: 20.553547,
			dec: 11.303263,
			mag: 4.03,
			bv: -.123
		},
		{
			id: 117900,
			name: "28Ome Psc",
			ra: 23.988525,
			dec: 6.863321,
			mag: 4.03,
			bv: .419
		},
		{
			id: 19538,
			name: "Beid",
			ra: 4.197761,
			dec: -6.837581,
			mag: 4.04,
			bv: .327
		},
		{
			id: 57208,
			name: "3Nu  Vir",
			ra: 11.764322,
			dec: 6.529376,
			mag: 4.04,
			bv: 1.501
		},
		{
			id: 70274,
			name: "23The Boo",
			ra: 14.419967,
			dec: 51.850744,
			mag: 4.04,
			bv: .497
		},
		{
			id: 111147,
			name: "62Eta Aqr",
			ra: 22.589272,
			dec: -.117498,
			mag: 4.04,
			bv: -.083
		},
		{
			id: 14596,
			name: "Iot Per",
			ra: 3.151005,
			dec: 49.613278,
			mag: 4.05,
			bv: .595
		},
		{
			id: 40587,
			name: "Alp Cha",
			ra: 8.308703,
			dec: -76.919722,
			mag: 4.05,
			bv: .413
		},
		{
			id: 42765,
			name: "HIP 42884",
			ra: 8.739987,
			dec: -42.649276,
			mag: 4.05,
			bv: .874
		},
		{
			id: 55269,
			name: "77Sig Leo",
			ra: 11.352276,
			dec: 6.029322,
			mag: 4.05,
			bv: -.058
		},
		{
			id: 67246,
			name: "5Ups Boo",
			ra: 13.824623,
			dec: 15.797905,
			mag: 4.05,
			bv: 1.52
		},
		{
			id: 69867,
			name: "Psi Cen",
			ra: 14.342623,
			dec: -37.885295,
			mag: 4.05,
			bv: -.03
		},
		{
			id: 71310,
			name: "Rho Lup",
			ra: 14.631454,
			dec: -49.425828,
			mag: 4.05,
			bv: -.152
		},
		{
			id: 112357,
			name: "71Tau2Aqr",
			ra: 22.826528,
			dec: -13.592632,
			mag: 4.05,
			bv: 1.57
		},
		{
			id: 22904,
			name: "9Omi2Ori",
			ra: 4.939521,
			dec: 13.514466,
			mag: 4.06,
			bv: 1.158
		},
		{
			id: 36856,
			name: "69Ups Gem",
			ra: 7.598708,
			dec: 26.895741,
			mag: 4.06,
			bv: 1.54
		},
		{
			id: 55539,
			name: "15Gam Crt",
			ra: 11.414702,
			dec: -17.68401,
			mag: 4.06,
			bv: .216
		},
		{
			id: 59746,
			name: "Eps Mus",
			ra: 12.292917,
			dec: -67.960736,
			mag: 4.06,
			bv: 1.603
		},
		{
			id: 59826,
			name: "Zet Cru",
			ra: 12.307298,
			dec: -64.003071,
			mag: 4.06,
			bv: -.168
		},
		{
			id: 71783,
			name: "HIP 72010",
			ra: 14.727624,
			dec: -35.173655,
			mag: 4.06,
			bv: 1.356
		},
		{
			id: 82898,
			name: "Eps1Ara",
			ra: 16.993069,
			dec: -53.160438,
			mag: 4.06,
			bv: 1.452
		},
		{
			id: 69479,
			name: "Syrma",
			ra: 14.266908,
			dec: -6.000547,
			mag: 4.07,
			bv: .511
		},
		{
			id: 73889,
			name: "Lam Lup",
			ra: 15.147394,
			dec: -45.279857,
			mag: 4.07,
			bv: -.162
		},
		{
			id: 74595,
			name: "Bet Cir",
			ra: 15.291917,
			dec: -58.801208,
			mag: 4.07,
			bv: .088
		},
		{
			id: 110645,
			name: "27Del Cep",
			ra: 22.486183,
			dec: 58.415198,
			mag: 4.07,
			bv: .778
		},
		{
			id: 3685,
			name: "34Zet And",
			ra: .788981,
			dec: 24.267178,
			mag: 4.08,
			bv: 1.1
		},
		{
			id: 10975,
			name: "Del Hyi",
			ra: 2.362498,
			dec: -68.659418,
			mag: 4.08,
			bv: .034
		},
		{
			id: 12355,
			name: "82Del Cet",
			ra: 2.658044,
			dec: .328511,
			mag: 4.08,
			bv: -.212
		},
		{
			id: 14112,
			name: "11Tau3Eri",
			ra: 3.039863,
			dec: -23.624472,
			mag: 4.08,
			bv: .163
		},
		{
			id: 33073,
			name: "14The CMa",
			ra: 6.903167,
			dec: -12.038628,
			mag: 4.08,
			bv: 1.418
		},
		{
			id: 46841,
			name: "HIP 46974",
			ra: 9.574071,
			dec: -59.229753,
			mag: 4.08,
			bv: -.013
		},
		{
			id: 53584,
			name: "Alkes",
			ra: 10.996244,
			dec: -18.298783,
			mag: 4.08,
			bv: 1.079
		},
		{
			id: 92571,
			name: "13    Lyr",
			ra: 18.922249,
			dec: 43.946088,
			mag: 4.08,
			bv: 1.397
		},
		{
			id: 103804,
			name: "23The Cap",
			ra: 21.099118,
			dec: -17.232861,
			mag: 4.08,
			bv: -.01
		},
		{
			id: 105162,
			name: "1    Peg",
			ra: 21.36811,
			dec: 19.804508,
			mag: 4.08,
			bv: 1.108
		},
		{
			id: 26301,
			name: "40Phi2Ori",
			ra: 5.615108,
			dec: 9.290673,
			mag: 4.09,
			bv: .951
		},
		{
			id: 77214,
			name: "Gudja",
			ra: 15.812327,
			dec: 18.141564,
			mag: 4.09,
			bv: 1.616
		},
		{
			id: 7499,
			name: "Titawin",
			ra: 1.613299,
			dec: 41.405459,
			mag: 4.1,
			bv: .536
		},
		{
			id: 12744,
			name: "13The Per",
			ra: 2.736634,
			dec: 49.228448,
			mag: 4.1,
			bv: .514
		},
		{
			id: 38057,
			name: "HIP 38164",
			ra: 7.820638,
			dec: -46.373205,
			mag: 4.1,
			bv: -.16
		},
		{
			id: 90288,
			name: "Zet Tel",
			ra: 18.480505,
			dec: -49.070588,
			mag: 4.1,
			bv: .995
		},
		{
			id: 93865,
			name: "Bet CrA",
			ra: 19.167154,
			dec: -39.340796,
			mag: 4.1,
			bv: 1.163
		},
		{
			id: 12452,
			name: "Iot Eri",
			ra: 2.677781,
			dec: -39.855375,
			mag: 4.11,
			bv: 1.006
		},
		{
			id: 33956,
			name: "Muliphein",
			ra: 7.062637,
			dec: -15.633286,
			mag: 4.11,
			bv: -.112
		},
		{
			id: 42193,
			name: "HIP 42312",
			ra: 8.627399,
			dec: -42.989081,
			mag: 4.11,
			bv: .109
		},
		{
			id: 48219,
			name: "Zhang",
			ra: 9.85797,
			dec: -14.846603,
			mag: 4.11,
			bv: .918
		},
		{
			id: 51690,
			name: "Gam Cha",
			ra: 10.591166,
			dec: -78.607786,
			mag: 4.11,
			bv: 1.58
		},
		{
			id: 57266,
			name: "HIP 57439",
			ra: 11.775232,
			dec: -61.178398,
			mag: 4.11,
			bv: .895
		},
		{
			id: 76206,
			name: "Eps TrA",
			ra: 15.612,
			dec: -66.317037,
			mag: 4.11,
			bv: 1.161
		},
		{
			id: 93819,
			name: "Meridiana",
			ra: 19.157869,
			dec: -37.904474,
			mag: 4.11,
			bv: .042
		},
		{
			id: 113278,
			name: "Zet Gru",
			ra: 23.014677,
			dec: -52.754137,
			mag: 4.11,
			bv: .96
		},
		{
			id: 12360,
			name: "Eps Hyi",
			ra: 2.659799,
			dec: -68.266946,
			mag: 4.12,
			bv: -.061
		},
		{
			id: 19762,
			name: "51Mu  Per",
			ra: 4.248295,
			dec: 48.409331,
			mag: 4.12,
			bv: .935
		},
		{
			id: 28543,
			name: "61Mu  Ori",
			ra: 6.039722,
			dec: 9.647276,
			mag: 4.12,
			bv: .17
		},
		{
			id: 58773,
			name: "9Omi Vir",
			ra: 12.086817,
			dec: 8.732985,
			mag: 4.12,
			bv: .967
		},
		{
			id: 97721,
			name: "Iot Sgr",
			ra: 19.921026,
			dec: -41.868288,
			mag: 4.12,
			bv: 1.063
		},
		{
			id: 102647,
			name: "18Ome Cap",
			ra: 20.863692,
			dec: -26.919133,
			mag: 4.12,
			bv: 1.633
		},
		{
			id: 110696,
			name: "Del2Gru",
			ra: 22.495955,
			dec: -43.749224,
			mag: 4.12,
			bv: 1.57
		},
		{
			id: 25184,
			name: "29    Ori",
			ra: 5.399119,
			dec: -7.808065,
			mag: 4.13,
			bv: .943
		},
		{
			id: 30810,
			name: "18Nu  Gem",
			ra: 6.482719,
			dec: 20.212133,
			mag: 4.13,
			bv: -.115
		},
		{
			id: 77617,
			name: "46The Lib",
			ra: 15.897093,
			dec: -16.729293,
			mag: 4.13,
			bv: 1.003
		},
		{
			id: 102154,
			name: "16Psi Cap",
			ra: 20.76826,
			dec: -25.270898,
			mag: 4.13,
			bv: .426
		},
		{
			id: 112050,
			name: "Bet Oct",
			ra: 22.767692,
			dec: -81.381615,
			mag: 4.13,
			bv: .208
		},
		{
			id: 116405,
			name: "17Iot Psc",
			ra: 23.665844,
			dec: 5.626292,
			mag: 4.13,
			bv: .507
		},
		{
			id: 16328,
			name: "5    Tau",
			ra: 3.514549,
			dec: 12.936678,
			mag: 4.14,
			bv: 1.112
		},
		{
			id: 17566,
			name: "Merope",
			ra: 3.772104,
			dec: 23.948358,
			mag: 4.14,
			bv: -.051
		},
		{
			id: 42195,
			name: "4Del Hya",
			ra: 8.627602,
			dec: 5.703782,
			mag: 4.14,
			bv: .003
		},
		{
			id: 58895,
			name: "Eta Cru",
			ra: 12.114687,
			dec: -64.61373,
			mag: 4.14,
			bv: .353
		},
		{
			id: 75895,
			name: "4The CrB",
			ra: 15.548829,
			dec: 31.359133,
			mag: 4.14,
			bv: -.127
		},
		{
			id: 77923,
			name: "13Eps CrB",
			ra: 15.959794,
			dec: 26.87788,
			mag: 4.14,
			bv: 1.231
		},
		{
			id: 107011,
			name: "10Kap Peg",
			ra: 21.744092,
			dec: 25.645036,
			mag: 4.14,
			bv: .425
		},
		{
			id: 109591,
			name: "1    Lac",
			ra: 22.26616,
			dec: 37.748737,
			mag: 4.14,
			bv: 1.447
		},
		{
			id: 34677,
			name: "22Del Mon",
			ra: 7.197739,
			dec: -.492764,
			mag: 4.15,
			bv: -.005
		},
		{
			id: 84853,
			name: "75Rho Her",
			ra: 17.394708,
			dec: 37.145946,
			mag: 4.15,
			bv: -.011
		},
		{
			id: 116439,
			name: "19Kap And",
			ra: 23.673469,
			dec: 44.333932,
			mag: 4.15,
			bv: -.071
		},
		{
			id: 28664,
			name: "1    Gem",
			ra: 6.068671,
			dec: 23.263341,
			mag: 4.16,
			bv: .835
		},
		{
			id: 36263,
			name: "62Rho Gem",
			ra: 7.485195,
			dec: 31.78455,
			mag: 4.16,
			bv: .32
		},
		{
			id: 85081,
			name: "44    Oph",
			ra: 17.439504,
			dec: -24.175309,
			mag: 4.16,
			bv: .283
		},
		{
			id: 2592,
			name: "15Kap Cas",
			ra: .549997,
			dec: 62.931783,
			mag: 4.17,
			bv: .13
		},
		{
			id: 17833,
			name: "HIP 17874",
			ra: 3.824237,
			dec: -36.20025,
			mag: 4.17,
			bv: .927
		},
		{
			id: 109657,
			name: "Ancha",
			ra: 22.280565,
			dec: -7.78329,
			mag: 4.17,
			bv: .979
		},
		{
			id: 69205,
			name: "Kang",
			ra: 14.214929,
			dec: -10.273702,
			mag: 4.18,
			bv: 1.323
		},
		{
			id: 69510,
			name: "Xuange",
			ra: 14.273074,
			dec: 46.088305,
			mag: 4.18,
			bv: .087
		},
		{
			id: 81058,
			name: "HIP 81304",
			ra: 16.606242,
			dec: -35.255326,
			mag: 4.18,
			bv: 1.535
		},
		{
			id: 109511,
			name: "23Eps Cep",
			ra: 22.250544,
			dec: 57.043587,
			mag: 4.18,
			bv: .278
		},
		{
			id: 111601,
			name: "18Eps PsA",
			ra: 22.677594,
			dec: -27.043617,
			mag: 4.18,
			bv: -.105
		},
		{
			id: 67244,
			name: "2    Cen",
			ra: 13.824091,
			dec: -34.450776,
			mag: 4.19,
			bv: 1.52
		},
		{
			id: 91756,
			name: "110    Her",
			ra: 18.761035,
			dec: 20.546308,
			mag: 4.19,
			bv: .483
		},
		{
			id: 25749,
			name: "32    Ori",
			ra: 5.51307,
			dec: 5.948139,
			mag: 4.2,
			bv: -.143
		},
		{
			id: 38721,
			name: "11    Pup",
			ra: 7.94765,
			dec: -22.880119,
			mag: 4.2,
			bv: .718
		},
		{
			id: 51089,
			name: "31Bet LMi",
			ra: 10.464727,
			dec: 36.707212,
			mag: 4.2,
			bv: .908
		},
		{
			id: 80880,
			name: "35Sig Her",
			ra: 16.568384,
			dec: 42.437041,
			mag: 4.2,
			bv: -.013
		},
		{
			id: 112090,
			name: "46Xi  Peg",
			ra: 22.778216,
			dec: 12.172888,
			mag: 4.2,
			bv: .502
		},
		{
			id: 112886,
			name: "23Del PsA",
			ra: 22.932472,
			dec: -32.539628,
			mag: 4.2,
			bv: .952
		},
		{
			id: 16187,
			name: "HIP 16228",
			ra: 3.484482,
			dec: 59.94033,
			mag: 4.21,
			bv: .419
		},
		{
			id: 20583,
			name: "65Kap1Tau",
			ra: 4.422822,
			dec: 22.293874,
			mag: 4.21,
			bv: .136
		},
		{
			id: 81830,
			name: "22Eps UMi",
			ra: 16.766159,
			dec: 82.037262,
			mag: 4.21,
			bv: .897
		},
		{
			id: 100767,
			name: "2The Cep",
			ra: 20.493015,
			dec: 62.994105,
			mag: 4.21,
			bv: .199
		},
		{
			id: 105519,
			name: "Gam Pav",
			ra: 21.440705,
			dec: -65.366198,
			mag: 4.21,
			bv: .494
		},
		{
			id: 13221,
			name: "16    Per",
			ra: 2.843063,
			dec: 38.318644,
			mag: 4.22,
			bv: .343
		},
		{
			id: 17609,
			name: "27Tau6Eri",
			ra: 3.780804,
			dec: -23.249723,
			mag: 4.22,
			bv: .434
		},
		{
			id: 38406,
			name: "HIP 38518",
			ra: 7.888378,
			dec: -48.102934,
			mag: 4.22,
			bv: -.13
		},
		{
			id: 78678,
			name: "The Lup",
			ra: 16.109874,
			dec: -36.802288,
			mag: 4.22,
			bv: -.184
		},
		{
			id: 80327,
			name: "7Chi Oph",
			ra: 16.450399,
			dec: -18.456251,
			mag: 4.22,
			bv: .217
		},
		{
			id: 89630,
			name: "43Phi Dra",
			ra: 18.345955,
			dec: 71.337814,
			mag: 4.22,
			bv: -.093
		},
		{
			id: 91888,
			name: "Bet Sct",
			ra: 18.786242,
			dec: -4.747867,
			mag: 4.22,
			bv: 1.087
		},
		{
			id: 92319,
			name: "Lam Pav",
			ra: 18.870288,
			dec: -62.187593,
			mag: 4.22,
			bv: -.15
		},
		{
			id: 92502,
			name: "12Del2Lyr",
			ra: 18.908412,
			dec: 36.898613,
			mag: 4.22,
			bv: 1.575
		},
		{
			id: 102122,
			name: "52    Cyg",
			ra: 20.761043,
			dec: 30.719715,
			mag: 4.22,
			bv: 1.051
		},
		{
			id: 104764,
			name: "67Sig Cyg",
			ra: 21.290265,
			dec: 39.394681,
			mag: 4.22,
			bv: .098
		},
		{
			id: 114362,
			name: "90Phi Aqr",
			ra: 23.238711,
			dec: -6.049003,
			mag: 4.22,
			bv: 1.545
		},
		{
			id: 1595,
			name: "Zet Tuc",
			ra: .334142,
			dec: -64.874791,
			mag: 4.23,
			bv: .576
		},
		{
			id: 37522,
			name: "75Sig Gem",
			ra: 7.721867,
			dec: 28.88351,
			mag: 4.23,
			bv: 1.118
		},
		{
			id: 64189,
			name: "43Bet Com",
			ra: 13.197904,
			dec: 27.878183,
			mag: 4.23,
			bv: .572
		},
		{
			id: 66941,
			name: "1    Cen",
			ra: 13.761471,
			dec: -33.043721,
			mag: 4.23,
			bv: .39
		},
		{
			id: 68302,
			name: "93Tau Vir",
			ra: 14.027443,
			dec: 1.544532,
			mag: 4.23,
			bv: .121
		},
		{
			id: 78861,
			name: "11Phi Her",
			ra: 16.146162,
			dec: 44.934906,
			mag: 4.23,
			bv: -.045
		},
		{
			id: 81602,
			name: "Bet Aps",
			ra: 16.718126,
			dec: -77.517435,
			mag: 4.23,
			bv: 1.06
		},
		{
			id: 93530,
			name: "Gam CrA",
			ra: 19.106971,
			dec: -37.063437,
			mag: 4.23,
			bv: .523
		},
		{
			id: 106916,
			name: "Mu  Cep",
			ra: 21.725127,
			dec: 58.780046,
			mag: 4.23,
			bv: 2.242
		},
		{
			id: 107190,
			name: "81Pi 2Cyg",
			ra: 21.779891,
			dec: 49.30957,
			mag: 4.23,
			bv: -.12
		},
		{
			id: 5361,
			name: "HIP 5372",
			ra: 1.145613,
			dec: 86.25709,
			mag: 4.24,
			bv: 1.213
		},
		{
			id: 11380,
			name: "Kap Eri",
			ra: 2.449755,
			dec: -47.70384,
			mag: 4.24,
			bv: -.136
		},
		{
			id: 12737,
			name: "89Pi  Cet",
			ra: 2.735375,
			dec: -13.858696,
			mag: 4.24,
			bv: -.122
		},
		{
			id: 59816,
			name: "Bet Cha",
			ra: 12.305812,
			dec: -79.31224,
			mag: 4.24,
			bv: -.123
		},
		{
			id: 61124,
			name: "Chara",
			ra: 12.562411,
			dec: 41.35748,
			mag: 4.24,
			bv: .588
		},
		{
			id: 80665,
			name: "HIP 80911",
			ra: 16.523037,
			dec: -34.704366,
			mag: 4.24,
			bv: -.168
		},
		{
			id: 86298,
			name: "56Omi Ser",
			ra: 17.690243,
			dec: -12.875307,
			mag: 4.24,
			bv: .086
		},
		{
			id: 114493,
			name: "91Psi1Aqr",
			ra: 23.264859,
			dec: -9.087737,
			mag: 4.24,
			bv: 1.107
		},
		{
			id: 5884,
			name: "Kap Tuc",
			ra: 1.262704,
			dec: -68.875927,
			mag: 4.25,
			bv: .48
		},
		{
			id: 19119,
			name: "47Lam Per",
			ra: 4.109735,
			dec: 50.351262,
			mag: 4.25,
			bv: -.011
		},
		{
			id: 21349,
			name: "88    Tau",
			ra: 4.594239,
			dec: 10.16079,
			mag: 4.25,
			bv: .184
		},
		{
			id: 21423,
			name: "58    Per",
			ra: 4.611508,
			dec: 41.264808,
			mag: 4.25,
			bv: 1.171
		},
		{
			id: 23917,
			name: "69Lam Eri",
			ra: 5.15244,
			dec: -8.754081,
			mag: 4.25,
			bv: -.187
		},
		{
			id: 40959,
			name: "Alsciaukat",
			ra: 8.380588,
			dec: 43.188131,
			mag: 4.25,
			bv: 1.55
		},
		{
			id: 62699,
			name: "HIP 62896",
			ra: 12.890607,
			dec: -40.178872,
			mag: 4.25,
			bv: .224
		},
		{
			id: 70470,
			name: "5    UMi",
			ra: 14.458758,
			dec: 75.695993,
			mag: 4.25,
			bv: 1.431
		},
		{
			id: 107075,
			name: "10Nu  Cep",
			ra: 21.75748,
			dec: 61.120806,
			mag: 4.25,
			bv: .474
		},
		{
			id: 5423,
			name: "42Phi And",
			ra: 1.158368,
			dec: 47.241792,
			mag: 4.26,
			bv: .012
		},
		{
			id: 8183,
			name: "Torcular",
			ra: 1.756564,
			dec: 9.157736,
			mag: 4.26,
			bv: .942
		},
		{
			id: 15471,
			name: "82 G. Eri",
			ra: 3.331944,
			dec: -43.069784,
			mag: 4.26,
			bv: .711
		},
		{
			id: 16570,
			name: "19Tau5Eri",
			ra: 3.563132,
			dec: -21.632883,
			mag: 4.26,
			bv: -.106
		},
		{
			id: 19843,
			name: "Gam Dor",
			ra: 4.267097,
			dec: -51.486648,
			mag: 4.26,
			bv: .312
		},
		{
			id: 22730,
			name: "9Alp Cam",
			ra: 4.900836,
			dec: 66.342678,
			mag: 4.26,
			bv: -.008
		},
		{
			id: 43939,
			name: "Acubens",
			ra: 8.974784,
			dec: 11.857701,
			mag: 4.26,
			bv: .141
		},
		{
			id: 85907,
			name: "HIP 86170",
			ra: 17.609121,
			dec: -38.635308,
			mag: 4.26,
			bv: 1.075
		},
		{
			id: 87994,
			name: "95    Her",
			ra: 18.025113,
			dec: 21.595782,
			mag: 4.26,
			bv: .406
		},
		{
			id: 108573,
			name: "Kurhah",
			ra: 22.063135,
			dec: 64.627971,
			mag: 4.26,
			bv: .379
		},
		{
			id: 4896,
			name: "71Eps Psc",
			ra: 1.049058,
			dec: 7.890135,
			mag: 4.27,
			bv: .952
		},
		{
			id: 12795,
			name: "87Mu  Cet",
			ra: 2.749039,
			dec: 10.114146,
			mag: 4.27,
			bv: .311
		},
		{
			id: 19810,
			name: "49Mu  Tau",
			ra: 4.258905,
			dec: 8.892357,
			mag: 4.27,
			bv: -.054
		},
		{
			id: 21536,
			name: "90    Tau",
			ra: 4.635961,
			dec: 12.510838,
			mag: 4.27,
			bv: .122
		},
		{
			id: 21828,
			name: "94Tau Tau",
			ra: 4.704084,
			dec: 22.956926,
			mag: 4.27,
			bv: -.112
		},
		{
			id: 63801,
			name: "Xi 2Cen",
			ra: 13.11518,
			dec: -49.906246,
			mag: 4.27,
			bv: -.182
		},
		{
			id: 74682,
			name: "Mu  Lup",
			ra: 15.308897,
			dec: -47.875272,
			mag: 4.27,
			bv: -.086
		},
		{
			id: 94999,
			name: "Arkab Posterior",
			ra: 19.386976,
			dec: -44.799778,
			mag: 4.27,
			bv: .35
		},
		{
			id: 102201,
			name: "12Gam2Del",
			ra: 20.77764,
			dec: 16.124296,
			mag: 4.27,
			bv: 1.042
		},
		{
			id: 115465,
			name: "10The Psc",
			ra: 23.466138,
			dec: 6.378992,
			mag: 4.27,
			bv: 1.062
		},
		{
			id: 20659,
			name: "69Ups Tau",
			ra: 4.438461,
			dec: 22.813583,
			mag: 4.28,
			bv: .263
		},
		{
			id: 47060,
			name: "HIP 47193",
			ra: 9.618151,
			dec: 81.326382,
			mag: 4.28,
			bv: 1.488
		},
		{
			id: 51027,
			name: "Alp Ant",
			ra: 10.45253,
			dec: -31.067779,
			mag: 4.28,
			bv: 1.429
		},
		{
			id: 85164,
			name: "45    Oph",
			ra: 17.455909,
			dec: -29.867033,
			mag: 4.28,
			bv: .402
		},
		{
			id: 99336,
			name: "33    Cyg",
			ra: 20.223288,
			dec: 56.567722,
			mag: 4.28,
			bv: .114
		},
		{
			id: 105175,
			name: "32Iot Cap",
			ra: 21.370776,
			dec: -16.834542,
			mag: 4.28,
			bv: .888
		},
		{
			id: 109064,
			name: "29Pi 2Peg",
			ra: 22.166457,
			dec: 33.178224,
			mag: 4.28,
			bv: .471
		},
		{
			id: 113770,
			name: "The Gru",
			ra: 23.11465,
			dec: -43.520358,
			mag: 4.28,
			bv: .423
		},
		{
			id: 16811,
			name: "10    Tau",
			ra: 3.614551,
			dec: .401662,
			mag: 4.29,
			bv: .575
		},
		{
			id: 24785,
			name: "6Lam Lep",
			ra: 5.326257,
			dec: -13.176788,
			mag: 4.29,
			bv: -.235
		},
		{
			id: 52003,
			name: "HIP 52154",
			ra: 10.655112,
			dec: -55.603268,
			mag: 4.29,
			bv: 1.025
		},
		{
			id: 57763,
			name: "Bet Hya",
			ra: 11.881813,
			dec: -33.908124,
			mag: 4.29,
			bv: -.1
		},
		{
			id: 76819,
			name: "16Zet UMi",
			ra: 15.734299,
			dec: 77.794493,
			mag: 4.29,
			bv: .038
		},
		{
			id: 80648,
			name: "8Phi Oph",
			ra: 16.518991,
			dec: -16.612733,
			mag: 4.29,
			bv: .924
		},
		{
			id: 108793,
			name: "33Iot Aqr",
			ra: 22.107286,
			dec: -13.869679,
			mag: 4.29,
			bv: -.075
		},
		{
			id: 110841,
			name: "17Bet PsA",
			ra: 22.52509,
			dec: -32.346073,
			mag: 4.29,
			bv: .011
		},
		{
			id: 116265,
			name: "17Iot And",
			ra: 23.63561,
			dec: 43.268073,
			mag: 4.29,
			bv: -.083
		},
		{
			id: 4567,
			name: "Alp Scl",
			ra: .976766,
			dec: -29.357449,
			mag: 4.3,
			bv: -.154
		},
		{
			id: 11457,
			name: "73Xi 2Cet",
			ra: 2.469317,
			dec: 8.460054,
			mag: 4.3,
			bv: -.053
		},
		{
			id: 17489,
			name: "Taygeta",
			ra: 3.75347,
			dec: 24.467278,
			mag: 4.3,
			bv: -.11
		},
		{
			id: 17757,
			name: "HIP 17797",
			ra: 3.809963,
			dec: -37.620155,
			mag: 4.3,
			bv: -.038
		},
		{
			id: 20597,
			name: "68Del3Tau",
			ra: 4.424828,
			dec: 17.92791,
			mag: 4.3,
			bv: .049
		},
		{
			id: 28333,
			name: "35Pi  Aur",
			ra: 5.998917,
			dec: 45.936736,
			mag: 4.3,
			bv: 1.701
		},
		{
			id: 42680,
			name: "7Eta Hya",
			ra: 8.72041,
			dec: 3.398662,
			mag: 4.3,
			bv: -.192
		},
		{
			id: 53262,
			name: "54    Leo",
			ra: 10.92689,
			dec: 24.749718,
			mag: 4.3,
			bv: .016
		},
		{
			id: 56478,
			name: "91Ups Leo",
			ra: 11.615814,
			dec: -.823749,
			mag: 4.3,
			bv: .983
		},
		{
			id: 57496,
			name: "HIP 57669",
			ra: 11.828077,
			dec: -63.788478,
			mag: 4.3,
			bv: -.149
		},
		{
			id: 60983,
			name: "8Eta Crv",
			ra: 12.53451,
			dec: -16.196007,
			mag: 4.3,
			bv: .388
		},
		{
			id: 69846,
			name: "HIP 70069",
			ra: 14.338763,
			dec: -56.386497,
			mag: 4.3,
			bv: .082
		},
		{
			id: 99706,
			name: "5Alp1Cap",
			ra: 20.29413,
			dec: -12.508212,
			mag: 4.3,
			bv: .928
		},
		{
			id: 42449,
			name: "HIP 42568",
			ra: 8.676953,
			dec: -59.761003,
			mag: 4.31,
			bv: -.117
		},
		{
			id: 70415,
			name: "Del Oct",
			ra: 14.448801,
			dec: -83.667884,
			mag: 4.31,
			bv: 1.3
		},
		{
			id: 75182,
			name: "Alkalurops",
			ra: 15.408181,
			dec: 37.377167,
			mag: 4.31,
			bv: .309
		},
		{
			id: 78750,
			name: "10Ome2Sco",
			ra: 16.123424,
			dec: -20.868764,
			mag: 4.31,
			bv: .831
		},
		{
			id: 101519,
			name: "71    Aql",
			ra: 20.638967,
			dec: -1.105121,
			mag: 4.31,
			bv: .949
		},
		{
			id: 16785,
			name: "37Psi Per",
			ra: 3.608159,
			dec: 48.192634,
			mag: 4.32,
			bv: -.058
		},
		{
			id: 21710,
			name: "54    Eri",
			ra: 4.674031,
			dec: -19.671493,
			mag: 4.32,
			bv: 1.599
		},
		{
			id: 25880,
			name: "119    Tau",
			ra: 5.536875,
			dec: 18.594234,
			mag: 4.32,
			bv: 2.06
		},
		{
			id: 29623,
			name: "44Kap Aur",
			ra: 6.256304,
			dec: 29.498076,
			mag: 4.32,
			bv: 1.021
		},
		{
			id: 42948,
			name: "12    Hya",
			ra: 8.772927,
			dec: -13.54772,
			mag: 4.32,
			bv: .9
		},
		{
			id: 46617,
			name: "Alterf",
			ra: 9.528675,
			dec: 22.967971,
			mag: 4.32,
			bv: 1.541
		},
		{
			id: 58583,
			name: "The1Cru",
			ra: 12.050447,
			dec: -63.31293,
			mag: 4.32,
			bv: .28
		},
		{
			id: 64037,
			name: "Diadem",
			ra: 13.166469,
			dec: 17.529431,
			mag: 4.32,
			bv: .455
		},
		{
			id: 67455,
			name: "3    Cen",
			ra: 13.863779,
			dec: -32.994089,
			mag: 4.32,
			bv: -.146
		},
		{
			id: 72456,
			name: "Omi Lup",
			ra: 14.860641,
			dec: -43.575359,
			mag: 4.32,
			bv: -.154
		},
		{
			id: 84622,
			name: "53Nu  Ser",
			ra: 17.347128,
			dec: -12.846875,
			mag: 4.32,
			bv: .037
		},
		{
			id: 36182,
			name: "4Gam CMi",
			ra: 7.469387,
			dec: 8.92553,
			mag: 4.33,
			bv: 1.425
		},
		{
			id: 62670,
			name: "HIP 62867",
			ra: 12.885258,
			dec: -48.943315,
			mag: 4.33,
			bv: 1.344
		},
		{
			id: 70353,
			name: "Tau2Lup",
			ra: 14.436336,
			dec: -45.379276,
			mag: 4.33,
			bv: .434
		},
		{
			id: 84147,
			name: "Guniibuu",
			ra: 17.255836,
			dec: -26.602829,
			mag: 4.33,
			bv: .855
		},
		{
			id: 88589,
			name: "Pi  Pav",
			ra: 18.143,
			dec: -63.668553,
			mag: 4.33,
			bv: .228
		},
		{
			id: 89548,
			name: "1Kap Lyr",
			ra: 18.331031,
			dec: 36.064547,
			mag: 4.33,
			bv: 1.162
		},
		{
			id: 118742,
			name: "Alula Australis",
			ra: 11.303118,
			dec: 31.528783,
			mag: 4.33,
			bv: .59
		},
		{
			id: 2906,
			name: "29Pi  And",
			ra: .61468,
			dec: 33.719344,
			mag: 4.34,
			bv: -.123
		},
		{
			id: 3025,
			name: "30Eps And",
			ra: .642602,
			dec: 29.311751,
			mag: 4.34,
			bv: .871
		},
		{
			id: 5530,
			name: "33The Cas",
			ra: 1.185017,
			dec: 55.149901,
			mag: 4.34,
			bv: .17
		},
		{
			id: 27034,
			name: "Del Dor",
			ra: 5.746223,
			dec: -65.735526,
			mag: 4.34,
			bv: .217
		},
		{
			id: 31052,
			name: "4Xi 1CMa",
			ra: 6.530935,
			dec: -23.418422,
			mag: 4.34,
			bv: -.245
		},
		{
			id: 40773,
			name: "The Cha",
			ra: 8.344115,
			dec: -77.484477,
			mag: 4.34,
			bv: 1.161
		},
		{
			id: 45365,
			name: "HIP 45496",
			ra: 9.270024,
			dec: -57.541473,
			mag: 4.34,
			bv: 1.602
		},
		{
			id: 47042,
			name: "HIP 47175",
			ra: 9.613772,
			dec: -49.355026,
			mag: 4.34,
			bv: .173
		},
		{
			id: 68305,
			name: "Ups2Cen",
			ra: 14.028748,
			dec: -45.603421,
			mag: 4.34,
			bv: .598
		},
		{
			id: 76317,
			name: "Ome Lup",
			ra: 15.634232,
			dec: -42.567348,
			mag: 4.34,
			bv: 1.412
		},
		{
			id: 85096,
			name: "49Sig Oph",
			ra: 17.441911,
			dec: 4.14036,
			mag: 4.34,
			bv: 1.48
		},
		{
			id: 91684,
			name: "6Zet1Lyr",
			ra: 18.746209,
			dec: 37.605115,
			mag: 4.34,
			bv: .192
		},
		{
			id: 91874,
			name: "111    Her",
			ra: 18.783686,
			dec: 18.181519,
			mag: 4.34,
			bv: .148
		},
		{
			id: 107005,
			name: "9    Peg",
			ra: 21.74186,
			dec: 17.350017,
			mag: 4.34,
			bv: 1.161
		},
		{
			id: 110675,
			name: "5    Lac",
			ra: 22.492173,
			dec: 47.706887,
			mag: 4.34,
			bv: 1.679
		},
		{
			id: 14802,
			name: "Botein",
			ra: 3.193822,
			dec: 19.726677,
			mag: 4.35,
			bv: 1.033
		},
		{
			id: 22456,
			name: "2Pi 2Ori",
			ra: 4.843534,
			dec: 8.900176,
			mag: 4.35,
			bv: .01
		},
		{
			id: 31330,
			name: "HIP 31407",
			ra: 6.58294,
			dec: -52.975607,
			mag: 4.35,
			bv: -.021
		},
		{
			id: 33362,
			name: "15    Lyn",
			ra: 6.954612,
			dec: 58.422759,
			mag: 4.35,
			bv: .85
		},
		{
			id: 39681,
			name: "Eps Vol",
			ra: 8.132173,
			dec: -68.617062,
			mag: 4.35,
			bv: -.113
		},
		{
			id: 43113,
			name: "13Rho Hya",
			ra: 8.807214,
			dec: 5.837812,
			mag: 4.35,
			bv: -.044
		},
		{
			id: 60554,
			name: "15Gam Com",
			ra: 12.448966,
			dec: 28.268423,
			mag: 4.35,
			bv: 1.128
		},
		{
			id: 74628,
			name: "2    Lup",
			ra: 15.297178,
			dec: -30.148673,
			mag: 4.35,
			bv: 1.1
		},
		{
			id: 85560,
			name: "Yildun",
			ra: 17.536918,
			dec: 86.58646,
			mag: 4.35,
			bv: .021
		},
		{
			id: 89819,
			name: "Xi  Pav",
			ra: 18.387117,
			dec: -61.493901,
			mag: 4.35,
			bv: 1.462
		},
		{
			id: 94418,
			name: "21The Lyr",
			ra: 19.272804,
			dec: 38.133731,
			mag: 4.35,
			bv: 1.258
		},
		{
			id: 107037,
			name: "9Iot PsA",
			ra: 21.749113,
			dec: -33.025781,
			mag: 4.35,
			bv: -.053
		},
		{
			id: 2478,
			name: "Bet1Tuc",
			ra: .525725,
			dec: -62.958218,
			mag: 4.36,
			bv: -.064
		},
		{
			id: 3398,
			name: "Eta Phe",
			ra: .722567,
			dec: -57.46306,
			mag: 4.36,
			bv: .024
		},
		{
			id: 10300,
			name: "65Xi 1Cet",
			ra: 2.216665,
			dec: 8.846717,
			mag: 4.36,
			bv: .878
		},
		{
			id: 16294,
			name: "35Sig Per",
			ra: 3.509579,
			dec: 47.995216,
			mag: 4.36,
			bv: 1.367
		},
		{
			id: 18990,
			name: "37    Tau",
			ra: 4.078253,
			dec: 22.081926,
			mag: 4.36,
			bv: 1.064
		},
		{
			id: 22648,
			name: "61Ome Eri",
			ra: 4.881575,
			dec: -5.452695,
			mag: 4.36,
			bv: .257
		},
		{
			id: 24270,
			name: "4Kap Lep",
			ra: 5.220522,
			dec: -12.941291,
			mag: 4.36,
			bv: -.094
		},
		{
			id: 28127,
			name: "Gam Col",
			ra: 5.958947,
			dec: -35.28328,
			mag: 4.36,
			bv: -.165
		},
		{
			id: 33260,
			name: "20Iot CMa",
			ra: 6.935618,
			dec: -17.054242,
			mag: 4.36,
			bv: -.063
		},
		{
			id: 39750,
			name: "29Zet Mon",
			ra: 8.143236,
			dec: -2.983786,
			mag: 4.36,
			bv: .97
		},
		{
			id: 68642,
			name: "Chi Cen",
			ra: 14.10077,
			dec: -41.179633,
			mag: 4.36,
			bv: -.198
		},
		{
			id: 96165,
			name: "41Iot Aql",
			ra: 19.612022,
			dec: -1.286601,
			mag: 4.36,
			bv: -.079
		},
		{
			id: 154,
			name: "30    Psc",
			ra: .032672,
			dec: -6.014072,
			mag: 4.37,
			bv: 1.631
		},
		{
			id: 29734,
			name: "Kap Col",
			ra: 6.275871,
			dec: -35.140519,
			mag: 4.37,
			bv: .978
		},
		{
			id: 35317,
			name: "30Tau CMa",
			ra: 7.311802,
			dec: -24.954375,
			mag: 4.37,
			bv: -.132
		},
		{
			id: 53618,
			name: "HIP 53773",
			ra: 11.002572,
			dec: -42.225859,
			mag: 4.37,
			bv: .116
		},
		{
			id: 88610,
			name: "102    Her",
			ra: 18.14597,
			dec: 20.814557,
			mag: 4.37,
			bv: -.164
		},
		{
			id: 98101,
			name: "The1Sgr",
			ra: 19.995605,
			dec: -35.276305,
			mag: 4.37,
			bv: -.15
		},
		{
			id: 64034,
			name: "51The Vir",
			ra: 13.165831,
			dec: -5.53901,
			mag: 4.38,
			bv: -.008
		},
		{
			id: 98939,
			name: "1Kap Cep",
			ra: 20.148145,
			dec: 77.711419,
			mag: 4.38,
			bv: -.046
		},
		{
			id: 115304,
			name: "99    Aqr",
			ra: 23.434108,
			dec: -20.642014,
			mag: 4.38,
			bv: 1.46
		},
		{
			id: 115865,
			name: "Bet Scl",
			ra: 23.549512,
			dec: -37.818268,
			mag: 4.38,
			bv: -.095
		},
		{
			id: 8818,
			name: "Psi Phe",
			ra: 1.894102,
			dec: -46.302669,
			mag: 4.39,
			bv: 1.597
		},
		{
			id: 17842,
			name: "HIP 17884",
			ra: 3.825357,
			dec: 65.525972,
			mag: 4.39,
			bv: 1.87
		},
		{
			id: 26111,
			name: "37Phi1Ori",
			ra: 5.580344,
			dec: 9.489579,
			mag: 4.39,
			bv: -.157
		},
		{
			id: 27844,
			name: "54Chi1Ori",
			ra: 5.906386,
			dec: 20.276174,
			mag: 4.39,
			bv: .594
		},
		{
			id: 30346,
			name: "8Eps Mon",
			ra: 6.396135,
			dec: 4.592865,
			mag: 4.39,
			bv: .215
		},
		{
			id: 39200,
			name: "HIP 39311",
			ra: 8.03776,
			dec: 2.334571,
			mag: 4.39,
			bv: 1.252
		},
		{
			id: 49496,
			name: "31    Leo",
			ra: 10.131742,
			dec: 9.997508,
			mag: 4.39,
			bv: 1.448
		},
		{
			id: 73392,
			name: "110    Vir",
			ra: 15.048344,
			dec: 2.091303,
			mag: 4.39,
			bv: 1.026
		},
		{
			id: 82421,
			name: "25Iot Oph",
			ra: 16.900131,
			dec: 10.165359,
			mag: 4.39,
			bv: -.088
		},
		{
			id: 84636,
			name: "40Xi  Oph",
			ra: 17.350101,
			dec: -21.112933,
			mag: 4.39,
			bv: .394
		},
		{
			id: 96450,
			name: "Sham",
			ra: 19.668275,
			dec: 18.01389,
			mag: 4.39,
			bv: .777
		},
		{
			id: 96530,
			name: "6Bet Sge",
			ra: 19.68415,
			dec: 17.476041,
			mag: 4.39,
			bv: 1.041
		},
		{
			id: 104979,
			name: "The Ind",
			ra: 21.331096,
			dec: -53.449427,
			mag: 4.39,
			bv: .191
		},
		{
			id: 4453,
			name: "38Eta And",
			ra: .953445,
			dec: 23.417648,
			mag: 4.4,
			bv: .94
		},
		{
			id: 37962,
			name: "Omi Pup",
			ra: 7.801436,
			dec: -25.937169,
			mag: 4.4,
			bv: -.07
		},
		{
			id: 39793,
			name: "16    Pup",
			ra: 8.150455,
			dec: -19.245014,
			mag: 4.4,
			bv: -.16
		},
		{
			id: 92723,
			name: "Kap Pav",
			ra: 18.949177,
			dec: -67.233495,
			mag: 4.4,
			bv: .53
		},
		{
			id: 108086,
			name: "Del Ind",
			ra: 21.965293,
			dec: -54.992575,
			mag: 4.4,
			bv: .297
		},
		{
			id: 32675,
			name: "HIP 32761",
			ra: 6.830921,
			dec: -53.622449,
			mag: 4.41,
			bv: .899
		},
		{
			id: 34601,
			name: "46Tau Gem",
			ra: 7.185659,
			dec: 30.245163,
			mag: 4.41,
			bv: 1.261
		},
		{
			id: 70077,
			name: "HIP 70300",
			ra: 14.383956,
			dec: -39.511819,
			mag: 4.41,
			bv: -.185
		},
		{
			id: 85433,
			name: "Maasym",
			ra: 17.512308,
			dec: 26.110645,
			mag: 4.41,
			bv: 1.434
		},
		{
			id: 87726,
			name: "94Nu  Her",
			ra: 17.975041,
			dec: 30.189277,
			mag: 4.41,
			bv: .38
		},
		{
			id: 104800,
			name: "66Ups Cyg",
			ra: 21.298632,
			dec: 34.896898,
			mag: 4.41,
			bv: -.103
		},
		{
			id: 113861,
			name: "33Pi  Cep",
			ra: 23.131623,
			dec: 75.387496,
			mag: 4.41,
			bv: .802
		},
		{
			id: 114670,
			name: "93Psi2Aqr",
			ra: 23.298393,
			dec: -9.182513,
			mag: 4.41,
			bv: -.144
		},
		{
			id: 114740,
			name: "Gam Scl",
			ra: 23.313733,
			dec: -32.532027,
			mag: 4.41,
			bv: 1.109
		},
		{
			id: 28966,
			name: "67Nu  Ori",
			ra: 6.126201,
			dec: 14.768472,
			mag: 4.42,
			bv: -.164
		},
		{
			id: 31620,
			name: "8Nu 3CMa",
			ra: 6.631506,
			dec: -18.237478,
			mag: 4.42,
			bv: 1.137
		},
		{
			id: 34828,
			name: "HIP 34922",
			ra: 7.225637,
			dec: -44.639739,
			mag: 4.42,
			bv: 1.331
		},
		{
			id: 34887,
			name: "27    CMa",
			ra: 7.237559,
			dec: -26.352507,
			mag: 4.42,
			bv: -.17
		},
		{
			id: 40211,
			name: "HIP 40326",
			ra: 8.234143,
			dec: -40.34789,
			mag: 4.42,
			bv: 1.17
		},
		{
			id: 53798,
			name: "60    Leo",
			ra: 11.038827,
			dec: 20.179842,
			mag: 4.42,
			bv: .053
		},
		{
			id: 72345,
			name: "58    Hya",
			ra: 14.838147,
			dec: -27.960371,
			mag: 4.42,
			bv: 1.366
		},
		{
			id: 77022,
			name: "27Lam Ser",
			ra: 15.77406,
			dec: 7.353073,
			mag: 4.42,
			bv: .604
		},
		{
			id: 88018,
			name: "68    Oph",
			ra: 18.029222,
			dec: 1.305076,
			mag: 4.42,
			bv: .046
		},
		{
			id: 110192,
			name: "3Bet Lac",
			ra: 22.392675,
			dec: 52.229046,
			mag: 4.42,
			bv: 1.015
		},
		{
			id: 115258,
			name: "Alkarab",
			ra: 23.422993,
			dec: 23.404101,
			mag: 4.42,
			bv: .617
		},
		{
			id: 17551,
			name: "26Pi  Eri",
			ra: 3.769037,
			dec: -12.101589,
			mag: 4.43,
			bv: 1.604
		},
		{
			id: 19799,
			name: "Keid",
			ra: 4.254537,
			dec: -7.652871,
			mag: 4.43,
			bv: .82
		},
		{
			id: 22987,
			name: "7    Cam",
			ra: 4.95478,
			dec: 53.752101,
			mag: 4.43,
			bv: -.017
		},
		{
			id: 94186,
			name: "Aladfar",
			ra: 19.229302,
			dec: 39.145968,
			mag: 4.43,
			bv: -.15
		},
		{
			id: 98375,
			name: "62    Sgr",
			ra: 20.044299,
			dec: -27.709845,
			mag: 4.43,
			bv: 1.64
		},
		{
			id: 100260,
			name: "39    Cyg",
			ra: 20.397671,
			dec: 32.190172,
			mag: 4.43,
			bv: 1.331
		},
		{
			id: 101950,
			name: "11Del Del",
			ra: 20.724315,
			dec: 15.074581,
			mag: 4.43,
			bv: .302
		},
		{
			id: 102293,
			name: "3    Aqr",
			ra: 20.795621,
			dec: -5.027701,
			mag: 4.43,
			bv: 1.639
		},
		{
			id: 1169,
			name: "7    Cet",
			ra: .244005,
			dec: -18.932866,
			mag: 4.44,
			bv: 1.64
		},
		{
			id: 3778,
			name: "63Del Psc",
			ra: .811373,
			dec: 7.585079,
			mag: 4.44,
			bv: 1.5
		},
		{
			id: 19871,
			name: "Eps Ret",
			ra: 4.274738,
			dec: -59.302156,
			mag: 4.44,
			bv: 1.078
		},
		{
			id: 21717,
			name: "Alp Cae",
			ra: 4.676039,
			dec: -41.863752,
			mag: 4.44,
			bv: .342
		},
		{
			id: 29987,
			name: "2    Lyn",
			ra: 6.327052,
			dec: 59.010964,
			mag: 4.44,
			bv: .032
		},
		{
			id: 36689,
			name: "HIP 36795",
			ra: 7.567551,
			dec: -22.296067,
			mag: 4.44,
			bv: .521
		},
		{
			id: 39978,
			name: "HIP 40091",
			ra: 8.189304,
			dec: -39.618545,
			mag: 4.44,
			bv: 1.59
		},
		{
			id: 40591,
			name: "HIP 40706",
			ra: 8.309258,
			dec: -36.659288,
			mag: 4.44,
			bv: .222
		},
		{
			id: 70895,
			name: "Sig Lup",
			ra: 14.543629,
			dec: -50.457157,
			mag: 4.44,
			bv: -.177
		},
		{
			id: 95473,
			name: "Anser",
			ra: 19.478427,
			dec: 24.664905,
			mag: 4.44,
			bv: 1.502
		},
		{
			id: 7869,
			name: "106Nu  Psc",
			ra: 1.690526,
			dec: 5.487613,
			mag: 4.45,
			bv: 1.347
		},
		{
			id: 13114,
			name: "Bet For",
			ra: 2.818169,
			dec: -32.405898,
			mag: 4.45,
			bv: .981
		},
		{
			id: 24187,
			name: "3Iot Lep",
			ra: 5.204973,
			dec: -11.869219,
			mag: 4.45,
			bv: -.099
		},
		{
			id: 29353,
			name: "70Xi  Ori",
			ra: 6.198999,
			dec: 14.208765,
			mag: 4.45,
			bv: -.18
		},
		{
			id: 42283,
			name: "Minchir",
			ra: 8.645955,
			dec: 3.341435,
			mag: 4.45,
			bv: 1.216
		},
		{
			id: 44064,
			name: "HIP 44191",
			ra: 9.001505,
			dec: -41.253605,
			mag: 4.45,
			bv: .646
		},
		{
			id: 51700,
			name: "HIP 51849",
			ra: 10.59314,
			dec: -57.557636,
			mag: 4.45,
			bv: 1.604
		},
		{
			id: 52481,
			name: "Del2Cha",
			ra: 10.763087,
			dec: -80.540188,
			mag: 4.45,
			bv: -.188
		},
		{
			id: 54921,
			name: "74Phi Leo",
			ra: 11.277695,
			dec: -3.651601,
			mag: 4.45,
			bv: .21
		},
		{
			id: 80729,
			name: "9Ome Oph",
			ra: 16.535611,
			dec: -21.46639,
			mag: 4.45,
			bv: .13
		},
		{
			id: 94352,
			name: "60Tau Dra",
			ra: 19.259229,
			dec: 73.355468,
			mag: 4.45,
			bv: 1.257
		},
		{
			id: 95927,
			name: "38Mu  Aql",
			ra: 19.568153,
			dec: 7.378941,
			mag: 4.45,
			bv: 1.176
		},
		{
			id: 11542,
			name: "Iot Cas",
			ra: 2.484437,
			dec: 67.402474,
			mag: 4.46,
			bv: .153
		},
		{
			id: 18210,
			name: "32    Eri",
			ra: 3.904862,
			dec: -2.95473,
			mag: 4.46,
			bv: .672
		},
		{
			id: 24274,
			name: "17Rho Ori",
			ra: 5.221523,
			dec: 2.861265,
			mag: 4.46,
			bv: 1.166
		},
		{
			id: 44773,
			name: "15    UMa",
			ra: 9.147863,
			dec: 51.604648,
			mag: 4.46,
			bv: .288
		},
		{
			id: 54522,
			name: "11Bet Crt",
			ra: 11.194302,
			dec: -22.825847,
			mag: 4.46,
			bv: .025
		},
		{
			id: 58994,
			name: "HIP 59173",
			ra: 12.134788,
			dec: -50.661278,
			mag: 4.46,
			bv: -.163
		},
		{
			id: 80339,
			name: "Eps Nor",
			ra: 16.453067,
			dec: -47.554786,
			mag: 4.46,
			bv: -.07
		},
		{
			id: 112588,
			name: "22Gam PsA",
			ra: 22.875427,
			dec: -32.875504,
			mag: 4.46,
			bv: -.037
		},
		{
			id: 12810,
			name: "1Tau1Eri",
			ra: 2.751715,
			dec: -18.572563,
			mag: 4.47,
			bv: .481
		},
		{
			id: 15510,
			name: "HIP 15549",
			ra: 3.338989,
			dec: 29.048458,
			mag: 4.47,
			bv: 1.555
		},
		{
			id: 23069,
			name: "10Pi 6Ori",
			ra: 4.975806,
			dec: 1.714016,
			mag: 4.47,
			bv: 1.369
		},
		{
			id: 30715,
			name: "Lam CMa",
			ra: 6.469503,
			dec: -32.58007,
			mag: 4.47,
			bv: -.169
		},
		{
			id: 31139,
			name: "13    Mon",
			ra: 6.548396,
			dec: 7.332965,
			mag: 4.47,
			bv: .023
		},
		{
			id: 38847,
			name: "HIP 38957",
			ra: 7.970678,
			dec: -49.244912,
			mag: 4.47,
			bv: -.18
		},
		{
			id: 44471,
			name: "HIP 44599",
			ra: 9.085785,
			dec: -72.602705,
			mag: 4.47,
			bv: .607
		},
		{
			id: 46014,
			name: "1Kap Leo",
			ra: 9.410906,
			dec: 26.182324,
			mag: 4.47,
			bv: 1.222
		},
		{
			id: 46873,
			name: "26    UMa",
			ra: 9.580405,
			dec: 52.051477,
			mag: 4.47,
			bv: .027
		},
		{
			id: 57630,
			name: "HIP 57803",
			ra: 11.852419,
			dec: -45.17347,
			mag: 4.47,
			bv: 1.283
		},
		{
			id: 71058,
			name: "28Sig Boo",
			ra: 14.578,
			dec: 29.74513,
			mag: 4.47,
			bv: .364
		},
		{
			id: 72938,
			name: "16    Lib",
			ra: 14.953055,
			dec: -4.346462,
			mag: 4.47,
			bv: .318
		},
		{
			id: 104520,
			name: "7Del Equ",
			ra: 21.241337,
			dec: 10.006981,
			mag: 4.47,
			bv: .529
		},
		{
			id: 108765,
			name: "Lam Gru",
			ra: 22.101914,
			dec: -39.543353,
			mag: 4.47,
			bv: 1.349
		},
		{
			id: 3496,
			name: "22Omi Cas",
			ra: .74542,
			dec: 48.284364,
			mag: 4.48,
			bv: -.069
		},
		{
			id: 18697,
			name: "Gam Ret",
			ra: 4.014946,
			dec: -62.159284,
			mag: 4.48,
			bv: 1.5
		},
		{
			id: 20661,
			name: "71    Tau",
			ra: 4.439094,
			dec: 15.618265,
			mag: 4.48,
			bv: .262
		},
		{
			id: 32492,
			name: "18    Mon",
			ra: 6.79768,
			dec: 2.412159,
			mag: 4.48,
			bv: 1.099
		},
		{
			id: 49500,
			name: "15Alp Sex",
			ra: 10.1323,
			dec: -.371637,
			mag: 4.48,
			bv: -.032
		},
		{
			id: 75094,
			name: "Gam Cir",
			ra: 15.389625,
			dec: -59.320787,
			mag: 4.48,
			bv: .169
		},
		{
			id: 80101,
			name: "4Psi Oph",
			ra: 16.401718,
			dec: -20.037327,
			mag: 4.48,
			bv: .996
		},
		{
			id: 113529,
			name: "Fumalsamakah",
			ra: 23.064615,
			dec: 3.820045,
			mag: 4.48,
			bv: -.115
		},
		{
			id: 113757,
			name: "86    Aqr",
			ra: 23.111345,
			dec: -23.743115,
			mag: 4.48,
			bv: .892
		},
		{
			id: 9460,
			name: "48    Cas",
			ra: 2.032644,
			dec: 70.90702,
			mag: 4.49,
			bv: .164
		},
		{
			id: 21195,
			name: "50Ups1Eri",
			ra: 4.55849,
			dec: -29.766492,
			mag: 4.49,
			bv: .972
		},
		{
			id: 32164,
			name: "30    Gem",
			ra: 6.733137,
			dec: 13.228017,
			mag: 4.49,
			bv: 1.167
		},
		{
			id: 34741,
			name: "HIP 34834",
			ra: 7.20935,
			dec: -46.759305,
			mag: 4.49,
			bv: .324
		},
		{
			id: 38343,
			name: "HIP 38455",
			ra: 7.877402,
			dec: -38.862812,
			mag: 4.49,
			bv: -.188
		},
		{
			id: 49451,
			name: "21    LMi",
			ra: 10.123821,
			dec: 35.244693,
			mag: 4.49,
			bv: .19
		},
		{
			id: 71536,
			name: "29Pi 1Boo",
			ra: 14.678768,
			dec: 16.418324,
			mag: 4.49,
			bv: -.002
		},
		{
			id: 96138,
			name: "13The Cyg",
			ra: 19.607372,
			dec: 50.221103,
			mag: 4.49,
			bv: .395
		},
		{
			id: 103899,
			name: "24    Cap",
			ra: 21.118797,
			dec: -25.005853,
			mag: 4.49,
			bv: 1.604
		},
		{
			id: 106967,
			name: "78Mu 1Cyg",
			ra: 21.73571,
			dec: 28.742632,
			mag: 4.49,
			bv: .512
		},
		{
			id: 116562,
			name: "18Lam Psc",
			ra: 23.700779,
			dec: 1.780041,
			mag: 4.49,
			bv: .2
		},
		{
			id: 116605,
			name: "105Ome2Aqr",
			ra: 23.712039,
			dec: -14.544905,
			mag: 4.49,
			bv: -.032
		},
		{
			id: 117954,
			name: "Eps Tuc",
			ra: 23.998594,
			dec: -65.577132,
			mag: 4.49,
			bv: -.075
		},
		{
			id: 26529,
			name: "47Ome Ori",
			ra: 5.653096,
			dec: 4.121467,
			mag: 4.5,
			bv: -.098
		},
		{
			id: 27461,
			name: "Gam Pic",
			ra: 5.830451,
			dec: -56.166663,
			mag: 4.5,
			bv: 1.075
		},
		{
			id: 42986,
			name: "HIP 43105",
			ra: 8.778487,
			dec: -56.769776,
			mag: 4.5,
			bv: -.169
		},
		{
			id: 50532,
			name: "HIP 50676",
			ra: 10.348557,
			dec: -56.04322,
			mag: 4.5,
			bv: -.102
		},
		{
			id: 57392,
			name: "93    Leo",
			ra: 11.799762,
			dec: 20.218931,
			mag: 4.5,
			bv: .547
		},
		{
			id: 67063,
			name: "4Tau Boo",
			ra: 13.78771,
			dec: 17.456906,
			mag: 4.5,
			bv: .508
		},
		{
			id: 99554,
			name: "23    Vul",
			ra: 20.262816,
			dec: 27.814242,
			mag: 4.5,
			bv: 1.258
		},
		{
			id: 104122,
			name: "13Nu  Aqr",
			ra: 21.159902,
			dec: -11.371693,
			mag: 4.5,
			bv: .926
		},
		{
			id: 105698,
			name: "36    Cap",
			ra: 21.478721,
			dec: -21.80718,
			mag: 4.5,
			bv: .889
		},
		{
			id: 108939,
			name: "14Mu  PsA",
			ra: 22.139722,
			dec: -32.988468,
			mag: 4.5,
			bv: .054
		},
		{
			id: 109408,
			name: "HIP 109754",
			ra: 22.231312,
			dec: 39.714927,
			mag: 4.5,
			bv: 1.385
		},
		{
			id: 111591,
			name: "11    Lac",
			ra: 22.675233,
			dec: 44.276305,
			mag: 4.5,
			bv: 1.318
		},
		{
			id: 1470,
			name: "25Sig And",
			ra: .305463,
			dec: 36.785224,
			mag: 4.51,
			bv: .054
		},
		{
			id: 5574,
			name: "83Tau Psc",
			ra: 1.194342,
			dec: 30.089638,
			mag: 4.51,
			bv: 1.092
		},
		{
			id: 27414,
			name: "29Tau Aur",
			ra: 5.819567,
			dec: 39.181071,
			mag: 4.51,
			bv: .949
		},
		{
			id: 46382,
			name: "Eps Ant",
			ra: 9.487423,
			dec: -35.951335,
			mag: 4.51,
			bv: 1.408
		},
		{
			id: 47257,
			name: "HIP 47391",
			ra: 9.655839,
			dec: -61.32806,
			mag: 4.51,
			bv: -.07
		},
		{
			id: 76616,
			name: "21Iot Ser",
			ra: 15.692516,
			dec: 19.670401,
			mag: 4.51,
			bv: .062
		},
		{
			id: 98389,
			name: "67Rho Dra",
			ra: 20.04696,
			dec: 67.873565,
			mag: 4.51,
			bv: 1.313
		},
		{
			id: 102002,
			name: "Eta Ind",
			ra: 20.733966,
			dec: -51.920971,
			mag: 4.51,
			bv: .278
		},
		{
			id: 106381,
			name: "39Eps Cap",
			ra: 21.618008,
			dec: -19.466011,
			mag: 4.51,
			bv: -.18
		},
		{
			id: 110492,
			name: "Del Tuc",
			ra: 22.455531,
			dec: -64.966354,
			mag: 4.51,
			bv: -.029
		},
		{
			id: 117495,
			name: "7Rho Cas",
			ra: 23.906398,
			dec: 57.499382,
			mag: 4.51,
			bv: 1.19
		},
		{
			id: 13028,
			name: "Lilii Borea",
			ra: 2.79848,
			dec: 29.247118,
			mag: 4.52,
			bv: 1.112
		},
		{
			id: 65066,
			name: "HIP 65271",
			ra: 13.377211,
			dec: -60.988393,
			mag: 4.52,
			bv: -.141
		},
		{
			id: 65182,
			name: "HIP 65387",
			ra: 13.400128,
			dec: -64.535668,
			mag: 4.52,
			bv: .822
		},
		{
			id: 69751,
			name: "Khambalia",
			ra: 14.318498,
			dec: -13.371095,
			mag: 4.52,
			bv: .128
		},
		{
			id: 73517,
			name: "43Psi Boo",
			ra: 15.074098,
			dec: 26.947649,
			mag: 4.52,
			bv: 1.24
		},
		{
			id: 88835,
			name: "Eps Tel",
			ra: 18.187157,
			dec: -45.954418,
			mag: 4.52,
			bv: 1.009
		},
		{
			id: 94881,
			name: "46Ups Sgr",
			ra: 19.362117,
			dec: -15.955018,
			mag: 4.52,
			bv: .079
		},
		{
			id: 102100,
			name: "HIP 102431",
			ra: 20.755878,
			dec: 57.579725,
			mag: 4.52,
			bv: .535
		},
		{
			id: 105798,
			name: "2    Peg",
			ra: 21.499137,
			dec: 23.638838,
			mag: 4.52,
			bv: 1.618
		},
		{
			id: 110757,
			name: "6    Lac",
			ra: 22.508128,
			dec: 43.123376,
			mag: 4.52,
			bv: -.086
		},
		{
			id: 2479,
			name: "Bet2Tuc",
			ra: .525946,
			dec: -62.965561,
			mag: 4.53,
			bv: .147
		},
		{
			id: 3871,
			name: "35Nu  And",
			ra: .830234,
			dec: 41.078911,
			mag: 4.53,
			bv: -.136
		},
		{
			id: 28342,
			name: "HIP 28413",
			ra: 6.00093,
			dec: -3.074253,
			mag: 4.53,
			bv: 1.202
		},
		{
			id: 36990,
			name: "HIP 37096",
			ra: 7.622809,
			dec: -34.96853,
			mag: 4.53,
			bv: -.081
		},
		{
			id: 69261,
			name: "17Kap2Boo",
			ra: 14.224718,
			dec: 51.789965,
			mag: 4.53,
			bv: .233
		},
		{
			id: 85106,
			name: "HIP 85365",
			ra: 17.443856,
			dec: -5.086596,
			mag: 4.53,
			bv: .385
		},
		{
			id: 86803,
			name: "3    Sgr",
			ra: 17.792674,
			dec: -27.830788,
			mag: 4.53,
			bv: .6
		},
		{
			id: 102258,
			name: "54Lam Cyg",
			ra: 20.790149,
			dec: 36.490717,
			mag: 4.53,
			bv: -.083
		},
		{
			id: 114208,
			name: "7    And",
			ra: 23.20916,
			dec: 49.406207,
			mag: 4.53,
			bv: .302
		},
		{
			id: 24667,
			name: "16    Aur",
			ra: 5.302935,
			dec: 33.371613,
			mag: 4.54,
			bv: 1.252
		},
		{
			id: 31339,
			name: "5Xi 2CMa",
			ra: 6.584274,
			dec: -22.964793,
			mag: 4.54,
			bv: -.035
		},
		{
			id: 46643,
			name: "32Tau2Hya",
			ra: 9.533036,
			dec: -1.184664,
			mag: 4.54,
			bv: .109
		},
		{
			id: 46819,
			name: "10    LMi",
			ra: 9.570384,
			dec: 36.397558,
			mag: 4.54,
			bv: .914
		},
		{
			id: 46844,
			name: "24    UMa",
			ra: 9.574703,
			dec: 69.830343,
			mag: 4.54,
			bv: .781
		},
		{
			id: 72432,
			name: "37Xi  Boo",
			ra: 14.856493,
			dec: 19.10046,
			mag: 4.54,
			bv: .72
		},
		{
			id: 74164,
			name: "24Iot1Lib",
			ra: 15.203692,
			dec: -19.79171,
			mag: 4.54,
			bv: -.071
		},
		{
			id: 75075,
			name: "Phi2Lup",
			ra: 15.385931,
			dec: -36.858489,
			mag: 4.54,
			bv: -.155
		},
		{
			id: 97851,
			name: "59    Sgr",
			ra: 19.94912,
			dec: -27.169899,
			mag: 4.54,
			bv: 1.462
		},
		{
			id: 113783,
			name: "55    Peg",
			ra: 23.116739,
			dec: 9.409492,
			mag: 4.54,
			bv: 1.559
		},
		{
			id: 115554,
			name: "70    Peg",
			ra: 23.485915,
			dec: 12.760554,
			mag: 4.54,
			bv: .939
		},
		{
			id: 300,
			name: "2    Cet",
			ra: .06233,
			dec: -17.335988,
			mag: 4.55,
			bv: -.047
		},
		{
			id: 16241,
			name: "HIP 16281",
			ra: 3.49854,
			dec: 58.87875,
			mag: 4.55,
			bv: .489
		},
		{
			id: 23540,
			name: "Gam1Cae",
			ra: 5.07344,
			dec: -35.482978,
			mag: 4.55,
			bv: 1.177
		},
		{
			id: 33607,
			name: "HIP 33694",
			ra: 7.001081,
			dec: 76.977408,
			mag: 4.55,
			bv: 1.365
		},
		{
			id: 36322,
			name: "6    CMi",
			ra: 7.496606,
			dec: 12.006564,
			mag: 4.55,
			bv: 1.276
		},
		{
			id: 48265,
			name: "30Phi UMa",
			ra: 9.868433,
			dec: 54.064332,
			mag: 4.55,
			bv: .038
		},
		{
			id: 76137,
			name: "HIP 76371",
			ra: 15.598126,
			dec: -44.958389,
			mag: 4.55,
			bv: -.175
		},
		{
			id: 79837,
			name: "19Omi Sco",
			ra: 16.343939,
			dec: -24.16932,
			mag: 4.55,
			bv: .758
		},
		{
			id: 88562,
			name: "HIP 88839",
			ra: 18.134716,
			dec: -28.457093,
			mag: 4.55,
			bv: .938
		},
		{
			id: 106776,
			name: "11    Cep",
			ra: 21.698652,
			dec: 71.311417,
			mag: 4.55,
			bv: 1.108
		},
		{
			id: 110005,
			name: "2    Lac",
			ra: 22.350428,
			dec: 46.536569,
			mag: 4.55,
			bv: -.1
		},
		{
			id: 110263,
			name: "4    Lac",
			ra: 22.408609,
			dec: 49.476392,
			mag: 4.55,
			bv: .092
		},
		{
			id: 13294,
			name: "17    Per",
			ra: 2.858566,
			dec: 35.059741,
			mag: 4.56,
			bv: 1.554
		},
		{
			id: 18550,
			name: "Del Ret",
			ra: 3.979095,
			dec: -61.400185,
			mag: 4.56,
			bv: 1.59
		},
		{
			id: 27761,
			name: "136    Tau",
			ra: 5.88879,
			dec: 27.612262,
			mag: 4.56,
			bv: -.008
		},
		{
			id: 44572,
			name: "HIP 44700",
			ra: 9.108825,
			dec: 38.452215,
			mag: 4.56,
			bv: 1.037
		},
		{
			id: 54789,
			name: "72    Leo",
			ra: 11.253397,
			dec: 23.095502,
			mag: 4.56,
			bv: 1.657
		},
		{
			id: 70351,
			name: "Tau1Lup",
			ra: 14.435619,
			dec: -45.221424,
			mag: 4.56,
			bv: -.147
		},
		{
			id: 85829,
			name: "1Sig Ara",
			ra: 17.594332,
			dec: -46.505684,
			mag: 4.56,
			bv: -.02
		},
		{
			id: 102673,
			name: "31    Vul",
			ra: 20.868801,
			dec: 27.096979,
			mag: 4.56,
			bv: .835
		},
		{
			id: 103859,
			name: "63    Cyg",
			ra: 21.110026,
			dec: 47.648403,
			mag: 4.56,
			bv: 1.569
		},
		{
			id: 16829,
			name: "HIP 16870",
			ra: 3.618244,
			dec: -40.274545,
			mag: 4.57,
			bv: 1.023
		},
		{
			id: 80221,
			name: "Cujam",
			ra: 16.423598,
			dec: 14.03327,
			mag: 4.57,
			bv: .002
		},
		{
			id: 80232,
			name: "5Rho Oph",
			ra: 16.426422,
			dec: -23.447178,
			mag: 4.57,
			bv: .227
		},
		{
			id: 86347,
			name: "Dziban",
			ra: 17.698978,
			dec: 72.148843,
			mag: 4.57,
			bv: .434
		},
		{
			id: 92527,
			name: "113    Her",
			ra: 18.912468,
			dec: 22.645076,
			mag: 4.57,
			bv: .782
		},
		{
			id: 93710,
			name: "Del CrA",
			ra: 19.139156,
			dec: -40.496703,
			mag: 4.57,
			bv: 1.07
		},
		{
			id: 97575,
			name: "13    Vul",
			ra: 19.891026,
			dec: 24.079614,
			mag: 4.57,
			bv: -.047
		},
		{
			id: 26172,
			name: "42    Ori",
			ra: 5.589768,
			dec: -4.838358,
			mag: 4.58,
			bv: -.183
		},
		{
			id: 48237,
			name: "HIP 48374",
			ra: 9.861298,
			dec: -46.54762,
			mag: 4.58,
			bv: 1.172
		},
		{
			id: 52317,
			name: "HIP 52468",
			ra: 10.725639,
			dec: -60.566619,
			mag: 4.58,
			bv: 1.7
		},
		{
			id: 64220,
			name: "HIP 64425",
			ra: 13.204892,
			dec: -59.920579,
			mag: 4.58,
			bv: -.073
		},
		{
			id: 67414,
			name: "10    Dra",
			ra: 13.857205,
			dec: 64.723272,
			mag: 4.58,
			bv: 1.572
		},
		{
			id: 79164,
			name: "13    Sco",
			ra: 16.205057,
			dec: -27.926372,
			mag: 4.58,
			bv: -.172
		}
	]
}, ot = it(), st = tt(/* @__PURE__ */ new Date("2000-01-01T12:00:00Z"));
at.stars.map((e) => {
	let t = e.ra * Math.PI / 12, n = e.dec * Math.PI / 180, r = rt(ot, new nt(Math.cos(n) * Math.cos(t), Math.cos(n) * Math.sin(t), Math.sin(n), st)), i = e.bv === null ? [
		235,
		240,
		255
	] : e.bv < .35 ? [
		211,
		226,
		255
	] : e.bv > .9 ? [
		255,
		225,
		194
	] : [
		255,
		246,
		232
	], a = Math.max(0, Math.min(1, (e.mag - 2.7) / 1.88)), o = Math.max(0, Math.min(1, (2.7 - e.mag) / 4.2));
	return {
		...e,
		direction: [
			r.x,
			r.y,
			r.z
		],
		color: `rgb(${i.join(",")})`,
		alpha: .5 + .48 * o - .18 * a,
		radius: .7 + 1.05 * o - .1 * a
	};
}), Math.PI / 180, M.Mercury, M.Venus, M.Earth, M.Moon, M.Mars, M.Jupiter, M.Saturn, M.Uranus, M.Neptune;
//#endregion
//#region src/systems/terminatorTerrain.ts
var R = [
	{
		x: 0,
		z: 0
	},
	{
		x: 0,
		z: -100
	},
	{
		x: -48,
		z: -338
	},
	{
		x: -28,
		z: -580
	},
	{
		x: 66,
		z: -974
	},
	{
		x: 20,
		z: -1230
	},
	{
		x: -2,
		z: -1643
	},
	{
		x: -10,
		z: -1810
	},
	{
		x: 0,
		z: -2050
	}
];
function ct(e) {
	for (let t = 1; t < R.length; t++) {
		let n = R[t - 1], r = R[t];
		if (e >= r.z) {
			let t = Math.max(0, Math.min(1, (n.z - e) / (n.z - r.z))), i = t * t * (3 - 2 * t);
			return n.x + (r.x - n.x) * i;
		}
	}
	return 0;
}
var lt = (e) => e > -700 ? 11 : e > -1250 ? 9 : 7, ut = Array.from({ length: 501 }, (e, t) => ({
	x: ct(-t * 4),
	z: -t * 4
})), dt = (e) => ut.some((t) => Math.abs(t.z - e.z) < e.r * 1.4 + 14 && Math.hypot(t.x - e.x, t.z - e.z) < e.r * 1.4 + lt(t.z) + 2), ft = [
	{
		x: -91,
		z: -350,
		r: 20,
		d: 3.2,
		rim: .7
	},
	{
		x: 112,
		z: -980,
		r: 22,
		d: 3.5,
		rim: .75
	},
	{
		x: -42,
		z: -1640,
		r: 20,
		d: 3.2,
		rim: .7
	},
	{
		x: 20,
		z: -580,
		r: 12,
		d: 2,
		rim: .45
	},
	{
		x: -35,
		z: -1230,
		r: 13,
		d: 2.2,
		rim: .5
	},
	{
		x: 35,
		z: -1810,
		r: 11,
		d: 1.9,
		rim: .45
	}
], pt = {
	x: 0,
	z: 8,
	r: 40,
	d: 8,
	rim: 1.4
}, mt = 78013, z = () => (mt = Math.imul(mt, 1664525) + 1013904223 >>> 0) / 4294967296, B = (e, t) => t.some((t) => Math.hypot(e.x - t.x, e.z - t.z) < (e.r + t.r) * 1.4 + 5), V = [...ft];
for (let e = 0; e < 16e3 && V.length < 324; e++) {
	let t = e < 2400, n = (z() - .5) * (t ? 480 : 2400), r = 160 - z() * 2600, i = t ? 11 + z() ** 1.3 * 15 : 18 + z() ** 2 * 65, a = {
		x: n,
		z: r,
		r: i,
		d: i * (.11 + z() * .07),
		rim: .35 + z() * .55
	};
	dt(a) || B(a, [pt]) || B(a, V) || V.push(a);
}
var ht = V, gt = [
	{
		near: -150,
		far: -700,
		coverage: .16
	},
	{
		near: -700,
		far: -1250,
		coverage: .2
	},
	{
		near: -1250,
		far: -2e3,
		coverage: .24
	}
], H = [...V, pt];
for (let e of gt) {
	let t = 236 * (e.near - e.far), n = H.filter((t) => Math.abs(t.x) <= 118 && t.z < e.near && t.z >= e.far).reduce((e, t) => e + Math.PI * t.r * t.r, 0);
	for (let r = 0; r < 2e4 && n < t * e.coverage; r++) {
		let t = (z() - .5) * 236, r = e.near - z() * (e.near - e.far), i = 10 + z() * 12, a = {
			x: t,
			z: r,
			r: i,
			d: i * (.12 + z() * .06),
			rim: .35 + z() * .45
		};
		dt(a) || B(a, H) || (H.push(a), n += Math.PI * i * i);
	}
}
var _t = H, vt = (e = 13.6) => Number.isFinite(e) ? Math.max(3, Math.min(18, Math.round(e * 5) / 5)) : 13.6;
function yt(e = 13.6) {
	e = vt(e);
	let t = 16 + e, n = t * Math.sqrt(3) / 2;
	return {
		startZ: -650,
		firstZ: -680,
		pitch: n,
		diameter: 16,
		gap: e,
		spacing: t,
		finishZ: -680 - 8 * n - 28.3
	};
}
function bt(e = 13.6) {
	let t = yt(e);
	return Array.from({ length: 9 }, (e, n) => (n % 2 ? [-.5, .5] : [
		-1,
		0,
		1
	]).map((e) => ({
		x: e * t.spacing,
		z: t.firstZ - n * t.pitch,
		r: 16 / 2.8,
		d: 1.1,
		rim: .28
	}))).flat();
}
yt(), bt();
var xt = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) for (let e = Math.floor((n.x - n.r * 1.4) / 80); e <= Math.floor((n.x + n.r * 1.4) / 80); e++) for (let r = Math.floor((n.z - n.r * 1.4) / 80); r <= Math.floor((n.z + n.r * 1.4) / 80); r++) {
		let i = e + "," + r;
		t.set(i, [...t.get(i) || [], n]);
	}
	return t;
};
xt(_t), xt(ht), We(), ft.slice(3).map((e) => ({
	...e,
	takeoffZ: e.z + e.r * 1.1,
	landingZ: e.z - e.r * 1.1 - 3,
	width: 5,
	lip: .8
}));
var St = (e, t = "medium", n = !1, r = "") => `astra.mercuryDusk.${n ? r.startsWith("diamonds-") ? "manual.v3" : r ? "manual.v2" : "manual.v1" : e === "present" ? "v10" : "v9"}.${e}${e === "present" && t !== "medium" ? "." + t : ""}${n && r ? r.startsWith("diamonds-") ? "." + r : ".setup-" + r : ""}`;
function Ct(e) {
	try {
		let t = JSON.parse(e ?? "null");
		if (t && [
			t.score,
			t.time,
			t.fastest,
			t.runs,
			t.longitude
		].every(Number.isFinite) && t.score >= 0 && t.score <= 1e3 && t.time > 0 && t.fastest > 0 && t.fastest <= t.time && Number.isInteger(t.runs) && t.runs > 0 && Math.abs(t.longitude) <= Math.PI && C(new Date(t.epoch))) return t;
	} catch {}
}
//#endregion
//#region src/data/mercuryLineup.ts
function wt(e) {
	return e === "cal" ? ["land"] : e === "prokofiev" ? ["collect"] : e === "dusk" ? ["play"] : [];
}
//#endregion
//#region src/data/modernFlightSetup.ts
function Tt(e, t, n) {
	let r = ne(e), i = [
		1.15,
		3 * r,
		s()[2] * r
	];
	return ie(t === "overpower" ? i.map((e, t) => t ? e * 2 : e) : i, n);
}
function Et(e, t, n, i = "lander") {
	let a = Tt(e, t, n), o = y[e];
	return {
		throttleCount: 2,
		gravity: o.g,
		thrustAccel: a.map((e, t) => Se(t, o, r, a)),
		turnRate: r.ROT_RATE * (i === "collector" ? n?.collectorTurn ?? n?.turn ?? 1.25 : n?.turn ?? .4),
		...i === "collector" ? { landingTurnRate: r.ROT_RATE * (n?.collectorTurn ?? n?.turn ?? 1.25) } : {}
	};
}
//#endregion
//#region src/systems/ancientVenus.ts
var Dt = {
	saveKey: "astra.venusAscent.ancient.settings.v1",
	flightKey: "astra.venusAscent.ancient.flight.v8",
	recordsKey: "astra.venusAscent.ancient.records.v8",
	course: "free-v8",
	waterY: -2.8,
	launchHalfWidth: 8,
	scoreTime: 85,
	sampleRadius: 6,
	gustForce: 8,
	rainForce: 5,
	dragScale: .08,
	lateralSpeed: 36,
	upSpeed: 32,
	downSpeed: 26,
	weatherFloor: 70,
	weatherCeiling: 390,
	left: -44,
	right: 520,
	ceiling: 500,
	landingX: 440,
	landingHalfWidth: 8,
	landingVy: 5,
	landingVx: 4,
	landingAngle: .25,
	specialGap: 2
}, Ot = {
	grin: {
		glyph: "😀",
		label: "Grin"
	},
	wink: {
		glyph: "😉",
		label: "Wink"
	},
	cool: {
		glyph: "😎",
		label: "Cool"
	},
	melt: {
		glyph: "🫠",
		label: "Melt"
	},
	alien: {
		glyph: "👽",
		label: "Alien"
	},
	robot: {
		glyph: "🤖",
		label: "Robot"
	},
	cat: {
		glyph: "😺",
		label: "Cat"
	},
	ghost: {
		glyph: "👻",
		label: "Ghost"
	},
	pumpkin: {
		glyph: "🎃",
		label: "Pumpkin"
	},
	poop: {
		glyph: "💩",
		label: "Poop"
	}
};
({ ...Object.fromEntries(Object.entries(Ot).map(([e, t]) => [e, t.label])) }), [...Object.keys(Ot)], r.FOOT_M;
var U = {
	nasa: "https://science.nasa.gov/venus/venus-facts/",
	clouds: "https://www.esa.int/Science_Exploration/Space_Science/Venus_Express/New_details_on_venusian_clouds_revealed",
	acid: "https://arxiv.org/abs/1312.3750",
	lightning: "https://lasp.colorado.edu/events-and-outreach/lasp-mag-seminars/parker-solar-probe-observations-of-plasma-waves-in-venuss-induced-magnetosphere/"
};
U.clouds, U.nasa, U.acid, U.nasa, U.lightning, U.clouds;
//#endregion
//#region src/systems/venusAscentRecords.ts
var kt = "astra.venusAscent.standalone.records.lightning.v10", At = (e) => !e.activity && !e.variant && e.storm === "lightning-v1";
function jt(e) {
	try {
		let t = JSON.parse(e || "null");
		return Array.isArray(t) ? t.filter((e) => !!e && (e.activity === void 0 || e.activity === "catatumbo-v1") && typeof e.id == "string" && ["standard", "overpower"].includes(e.drive) && e.weatherVersion === 4 && (e.scoreVersion === void 0 || e.scoreVersion === 2) && (e.turning === void 0 || Number.isInteger(e.turning) && e.turning >= 1 && e.turning <= 5) && (e.ancientTuning === void 0 || !!re(e.ancientTuning)) && (e.ancientCourse === void 0 || e.ancientCourse === "arc-v3" || e.ancientCourse === "ocean-v4" || e.ancientCourse === "skim-v5" || e.ancientCourse === "skim-v6" || e.ancientCourse === "skim-v7" || e.ancientCourse === "free-v8") && (e.storm === void 0 || e.storm === "hell-v1" || e.storm === "lightning-v1") && (e.variant === void 0 || e.variant === "ancient") && (e.profile === void 0 || e.profile === "active-v2") && [
			e.at,
			e.score,
			e.time,
			e.hits,
			e.fuel,
			e.hull
		].every(Number.isFinite) && (e.arrivalQuality === void 0 || Number.isFinite(e.arrivalQuality) && e.arrivalQuality >= 0 && e.arrivalQuality <= 1) && e.at >= 0 && e.time >= 0 && e.score >= 0 && e.score <= 1e3 && e.hits >= 0 && e.fuel >= 0 && e.fuel <= 100 && e.hull >= 0 && e.hull <= 100) : [];
	} catch {
		return [];
	}
}
var Mt = (e) => JSON.stringify([
	...e?.power ?? [
		1,
		1,
		1
	],
	e?.turn ?? 1,
	e?.collectorTurn ?? e?.turn ?? 1
]);
function Nt(e, t, n, r, i) {
	return e.filter((e) => e.drive === t && e.profile === n && e.variant === r && (r !== "ancient" || Mt(e.ancientTuning) === Mt(i))).sort((e, t) => At(e) && At(t) ? e.time - t.time || e.at - t.at : t.score - e.score || e.time - t.time)[0];
}
//#endregion
//#region src/data/venusLineup.ts
function Pt(e) {
	return e === "ven" ? ["land"] : e === "maat" ? ["collect"] : e === "deck" ? ["play"] : [];
}
//#endregion
//#region src/data/earthCaveActivity.ts
var W = {
	home: "earth/lava-tube",
	destination: "earth-cave",
	activity: "cave",
	path: "earth-cave/",
	preview: "play2/game/earth_lava-tube.png"
}, Ft = "moon-crater-field-trial-v1", It = "moon-crater-circuit-v1", Lt = {
	x: 420,
	z: 530
}, Rt = {
	x: 450,
	z: 70
}, zt = {
	id: Ft,
	name: "Crater field",
	number: 4,
	tee: Lt,
	target: Rt,
	greenRadius: 18,
	puttingRadius: 12,
	bounds: {
		west: 340,
		east: 540,
		south: 0,
		north: 580
	},
	craters: [
		{
			...Lt,
			r: 10,
			depth: .8,
			rim: .22,
			role: "tee"
		},
		{
			x: 380,
			z: 434,
			r: 8,
			depth: 1.1,
			rim: .28,
			role: "scenery"
		},
		{
			x: 468,
			z: 374,
			r: 17,
			depth: 2.4,
			rim: .5,
			role: "scenery"
		},
		{
			x: 391,
			z: 293,
			r: 12,
			depth: 1.6,
			rim: .35,
			role: "scenery"
		},
		{
			x: 478,
			z: 228,
			r: 22,
			depth: 3.1,
			rim: .65,
			role: "scenery"
		},
		{
			x: 401,
			z: 142,
			r: 14,
			depth: 2,
			rim: .4,
			role: "scenery"
		},
		{
			x: 503,
			z: 59,
			r: 9,
			depth: 1.2,
			rim: .3,
			role: "scenery"
		},
		{
			...Rt,
			r: 18,
			depth: 1.4,
			rim: .4,
			role: "target"
		}
	]
}, Bt = {
	x: 450,
	z: 530
}, Vt = {
	x: 420,
	z: 200
}, Ht = {
	x: 420,
	z: 650
}, Ut = {
	x: 470,
	z: 50
};
({ ...zt }), { ...Bt }, { ...Vt }, { ...Ht }, { ...Ut };
//#endregion
//#region src/systems/golfCourseRound.ts
var Wt = (e, t) => `astra.golf.${e}${t ? "." + t : ""}.round.v1`;
function Gt(e, t) {
	try {
		let n = JSON.parse(e ?? "null");
		return !n || n.version !== 1 || n.world !== t || typeof n.id != "string" || !n.id || !Number.isFinite(n.startedAt) || n.startedAt <= 0 || !Number.isInteger(n.index) || n.index < 0 || n.index > 2 || !Array.isArray(n.scores) || n.scores.length < n.index || n.scores.length > n.index + 1 || n.scores.some((e) => !Number.isInteger(e) || Number(e) < 1 || Number(e) > 1e4) || !(n.best === null || Number.isInteger(n.best) && n.best >= 3) ? null : n;
	} catch {
		return null;
	}
}
//#endregion
//#region src/data/activityHomes.ts
var Kt = {
	"mercury/cal": [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	"mercury/prokofiev": [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	"mercury/dusk": [{
		id: "present",
		name: "Dusk Runner · Present Day",
		lane: "play",
		era: "present"
	}, {
		id: "bombardment",
		name: "Dusk Runner · ~4 billion years ago",
		lane: "play",
		era: "bombardment",
		gate: "mercury"
	}],
	"venus/ven": [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	"venus/maat": [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	"venus/deck": [{
		id: "modern",
		name: "Through the Veil · Present Day",
		lane: "play",
		era: "modern"
	}, {
		id: "ancient",
		name: "Through the Veil · ~2.9 billion years ago",
		lane: "play",
		era: "ancient",
		gate: "venus"
	}],
	"earth/gcy": [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	"earth/fuji": [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	[W.home]: [{
		id: W.activity,
		name: "Play",
		activity: W.activity,
		destination: W.destination
	}],
	[e.shkr.home]: [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	[e.ari.home]: [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	"moon/playground": [{
		id: "golf",
		name: "Moon Golf",
		activity: "golf",
		destination: "moon"
	}],
	"moon/apollo11": [{
		id: "play",
		name: "Play",
		activity: "play",
		destination: "apollo11"
	}],
	"mars/vm": [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	"mars/vmar": [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	"mars/jezero2": [{
		id: "play",
		name: "Play",
		activity: "play",
		destination: "jezero2"
	}],
	"mars/gale": [{
		id: "guided-tour",
		name: "Curiosity Expedition",
		activity: "guided-tour",
		destination: "gale"
	}, {
		id: "explore",
		name: "Free Roam",
		activity: "explore",
		destination: "gale"
	}],
	[g.grs.home]: [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	[g.pole.home]: [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	[g.moons.home]: [{
		id: g.moons.activity,
		name: g.moons.name,
		lane: "play",
		activity: g.moons.activity,
		destination: g.moons.destination
	}],
	"uranus/station": [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	"uranus/relay": [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	"uranus/miranda": [{
		id: "cliff-run",
		name: "Cliff Run",
		lane: "play"
	}],
	"neptune/gale": [{
		id: "gale",
		name: "Gale",
		lane: "play"
	}],
	"neptune/gds": [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	"neptune/scoot": [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	"saturn/hex": [{
		id: "lander",
		name: "Lander",
		lane: "land"
	}],
	"saturn/south-vortex": [{
		id: "collector",
		name: "Collector",
		lane: "collect"
	}],
	"saturn/moons": [{
		id: "remote-moons",
		name: "Saturn Moons",
		lane: "play",
		activity: "remote-moons",
		destination: "saturn-moons"
	}],
	"saturn/ring-runner": [{
		id: "ring-runner",
		name: "Ring Surfer II",
		lane: "play"
	}]
};
function G(e) {
	return Object.keys(Kt).filter((t) => t.startsWith(`${e}/`)).map((t) => t.slice(e.length + 1));
}
function qt(e, t) {
	return [...new Set((Kt[`${e}/${t}`] ?? []).flatMap((e) => !e.planned && e.lane ? [e.lane] : []))];
}
//#endregion
//#region src/data/marsLineup.ts
function Jt(e) {
	return e === "vm" ? ["land"] : e === "vmar" ? ["collect"] : [];
}
//#endregion
//#region src/data/moonLineup.ts
function Yt(e) {
	let n = t(e);
	return n ? [n.lane] : [];
}
//#endregion
//#region src/data/modernFlight.ts
var Xt = (e, t) => e === "moon" && t === "shk" ? "crg" : t, Zt = (e) => e.world === "uranus" && ["station", "relay"].includes(e.id) || e.world === "neptune" && ["gds", "scoot"].includes(e.id) || e.world === "earth" && [
	"gcy",
	"vic",
	"mtm",
	"fuji"
].includes(e.id) && !be("earth") || e.world === "mars" && [
	"vm",
	"vmar",
	"jez",
	"gale"
].includes(e.id) || e.world === "moon" && [
	"trq",
	"shk",
	"shkr",
	"ari"
].includes(e.id) || e.world === "mercury" && [
	"cal",
	"pro",
	"prokofiev"
].includes(e.id) || e.world === "venus" && ["ven", "maat"].includes(e.id) || e.world === "saturn" && ["hex", "south-vortex"].includes(e.id) || e.world === "jupiter" && ["grs", "pole"].includes(e.id), Qt = [
	{
		world: "uranus",
		site: "station",
		flightSite: "station",
		name: "Sideways Station"
	},
	{
		world: "uranus",
		site: "relay",
		flightSite: "relay",
		name: "Twilight Relay"
	},
	{
		world: "mercury",
		site: "cal",
		flightSite: "cal"
	},
	{
		world: "mercury",
		site: "pro",
		flightSite: "pro",
		name: "Retired Mercury course",
		historical: !0
	},
	{
		world: "mercury",
		site: "prokofiev",
		flightSite: "prokofiev",
		name: "Prokofiev"
	},
	...["ven", "maat"].map((e) => ({
		world: "venus",
		site: e,
		flightSite: e
	})),
	...[
		"gcy",
		"vic",
		"mtm",
		"fuji"
	].map((e) => ({
		world: "earth",
		site: e,
		flightSite: e
	})),
	{
		world: "moon",
		site: "trq",
		flightSite: "trq",
		name: "Tranquility Base",
		historical: !0
	},
	{
		world: "moon",
		site: "shk",
		flightSite: "crg",
		name: "Shackleton Connecting Ridge",
		historical: !0
	},
	{
		world: "moon",
		site: "shkr",
		flightSite: "shkr",
		name: "Shackleton Rim"
	},
	{
		world: "moon",
		site: "ari",
		flightSite: "ari",
		name: "Aristarchus"
	},
	...[
		"vm",
		"vmar",
		"jez",
		"gale"
	].map((e) => ({
		world: "mars",
		site: e,
		flightSite: e
	})),
	{
		world: "neptune",
		site: "gds",
		flightSite: "gds",
		name: "Dark Spot Overlook"
	},
	{
		world: "neptune",
		site: "scoot",
		flightSite: "scoot",
		name: "Scooter Cloud Relay"
	},
	{
		world: "saturn",
		site: "hex",
		flightSite: "hex",
		name: "Hexagon Overlook"
	},
	{
		world: "saturn",
		site: "south-vortex",
		flightSite: "south-vortex",
		name: "South Polar Vortex"
	},
	...["grs", "pole"].map((e) => ({
		world: "jupiter",
		site: e,
		flightSite: e
	}))
];
function $t(e, t) {
	let n = t.toLowerCase(), r = e === "mercury" && n === "hollows terrace" ? "pro" : e === "moon" && n === "aristarchus west terraces" ? "ari" : n;
	return Qt.find((t) => t.world === e && (t.site === r || t.flightSite === r || t.name?.toLowerCase() === r));
}
//#endregion
//#region src/ui/recordContext.ts
var en = (e) => e === e.toUpperCase() ? e.toLowerCase().replace(/\b\w/g, (e) => e.toUpperCase()) : e;
function tn(e, t, n = t) {
	let r = $t(e, t);
	return r?.name ? r.name : e === "jupiter" && Object.prototype.hasOwnProperty.call(g, t) ? g[t].name : en(y[e]?.sites.find((n) => n.id === t || Xt(e, n.id) === t)?.name ?? n);
}
//#endregion
//#region src/systems/flightV2Stages.ts
var nn = {
	mercury: {
		site: "cal",
		label: "Caloris Basin",
		description: "Cratered plains and the fractured basin rim.",
		ground: 8550507,
		ridge: 6578525,
		sky: 526863,
		sun: 16770749,
		seed: 761203
	},
	venus: {
		site: "ven",
		label: "Venera Plains",
		description: "Fractured volcanic slabs beneath a deep amber sky.",
		ground: 7954492,
		ridge: 6770739,
		sky: 7031849,
		sun: 16764548,
		seed: 81031
	},
	earth: {
		site: "uyu",
		label: "Salar de Uyuni",
		description: "Polygonal salt crust, shallow reflective pools and distant mountains.",
		ground: 13226191,
		ridge: 6581891,
		sky: 9219536,
		sun: 16771269,
		seed: 92118
	},
	moon: {
		site: "trq",
		label: "Tranquility Base",
		description: "Cool regolith, impact bowls and bright ejecta rays.",
		ground: 8751250,
		ridge: 6449013,
		sky: 329228,
		sun: 15265791,
		seed: 19690720
	},
	mars: {
		site: "jez",
		label: "Jezero Crater Delta",
		description: "Layered delta cliffs, dark basalt and wind-carved red sand.",
		ground: 10182721,
		ridge: 7686712,
		sky: 7956830,
		sun: 16767148,
		seed: 20210218
	}
};
({ ...nn }), { ...nn.mars };
var rn = {
	site: "crg",
	label: "Shackleton Connecting Ridge",
	description: "Artemis · Return to the Moon. Preparing the way for astronauts; illustrative ridge terrain near deep polar shadows.",
	ground: 9606298,
	ridge: 6448493,
	sky: 132103,
	sun: 16777215,
	seed: 20280925
};
({ ...rn }), e.shkr.id, e.shkr.name, { ...rn }, e.ari.id, e.ari.name;
//#endregion
//#region src/data/v2PlayRoster.ts
var an = {
	mercury: [
		"cal",
		"prokofiev",
		"dusk"
	],
	venus: [
		"ven",
		"maat",
		"deck"
	],
	earth: ["gcy", "fuji"],
	moon: Object.values(e).map((e) => e.id),
	mars: [
		"vm",
		"vmar",
		"gale"
	],
	uranus: G("uranus"),
	neptune: G("neptune"),
	jupiter: G("jupiter"),
	saturn: G("saturn")
}, on = [
	[-19, 18],
	[-25, 39],
	[-13, 57],
	[25, 39],
	[19, 18]
];
//#endregion
//#region src/systems/collectorGen.ts
function sn(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0) % 1e5 / 1e5;
}
function cn(e) {
	let t = Math.floor(e * 233280) || 1;
	return () => (t = (t * 9301 + 49297) % 233280, t / 233280);
}
var K = (e, t, n) => e < t ? t : e > n ? n : e, ln = (e) => Math.round(e / 10) * 10, un = (e) => Math.round(e / 2) * 2;
function dn(e, t) {
	let n = y[e];
	if (e === "earth" && t === "mtm") return {
		id: "earth_mtm",
		name: "EARTH · MOUNT MITCHELL",
		note: "A compact five-target summit circuit returning to the overlook.",
		worldId: e,
		siteId: t,
		g: n.g,
		air: n.air,
		spaceW: 100,
		spaceH: 120,
		groundY: 24,
		par: 40,
		start: {
			x: 50,
			y: 24
		},
		platforms: [],
		collectibles: on.map(([t, n]) => ({
			x: 50 + t,
			y: 24 + n,
			worldId: e,
			kind: "target"
		}))
	};
	let r = n.g, i = n.air, a = n.sites.find((e) => e.id === t), o = a ? a.name : t.toUpperCase(), s = e === "earth" ? 130 : 100, c = cn(sn(`${e}_${t}`)), l = sn(`${e}_${t}_j`), u = .12 * (l * 2 - 1), d = K(120 * (1 + u), 110, 132), f = K((s === 130 ? 116 : 104) * (1 - u * .7), 92, 128);
	d = ln(d), f = un(f);
	let p = d / 5, m = {
		x: f / 2,
		y: p
	}, h = K(4 + Math.round((l - .5) * 2), 4, 5), g = .92 * d, _ = p + .1 * d, v = [];
	for (let t = 1; t <= h; t++) {
		let n = _ + (t - .5) * (g - _) / h + (c() - .5) * .05 * d, r = t % 2 == 1 ? (.16 + .18 * c()) * f : (.66 + .18 * c()) * f;
		v.push({
			x: Math.round(r),
			y: Math.round(K(n, _, g)),
			worldId: e,
			kind: "target"
		});
	}
	let ee = [], b = Math.round(d * .34), x = r < 1 ? "Floaty" : r > 5 ? "Heavy" : "Moderate";
	return {
		id: `${e}_${t}`,
		name: `${n.name} · ${o}`,
		note: `${x} climb · ${h} orbs`,
		worldId: e,
		siteId: t,
		spaceW: f,
		spaceH: d,
		groundY: p,
		g: r,
		air: i,
		par: b,
		start: m,
		platforms: ee,
		collectibles: v
	};
}
//#endregion
//#region src/data/collectorLevels.ts
var fn = {
	id: "mirror",
	name: "EARTH · SALAR DE UYUNI",
	note: "The mirror salt flat — same world as the lander game. Grab the 3 orbs and land home.",
	worldId: "earth",
	siteId: "uyu",
	spaceW: 150,
	spaceH: 120,
	groundY: 24,
	g: 9.81,
	air: 1,
	par: 45,
	start: {
		x: 75,
		y: 24
	},
	platforms: [],
	collectibles: [
		{
			x: 118,
			y: 52,
			worldId: "earth",
			kind: "target"
		},
		{
			x: 30,
			y: 92,
			worldId: "earth",
			kind: "target"
		},
		{
			x: 98,
			y: 106,
			worldId: "earth",
			kind: "target"
		}
	]
};
ee.flatMap((e) => y[e].sites.map((t) => e === "earth" && t.id === "uyu" ? fn : dn(e, t.id)));
//#endregion
//#region src/ui/playMenuData.ts
function pn(e) {
	return b.flatMap((e) => (an[e] ?? []).map((t) => {
		let n = y[e].sites.findIndex((e) => e.id === t), r = y[e].sites[n];
		return {
			world: e,
			id: t,
			key: `${e}_${t}`,
			index: n,
			name: e === "mars" && t === "vmar" ? "VALLES MARINERIS" : e === "mars" && t === "vm" ? "OLYMPUS MONS" : e === "mars" && t === "jez" ? "JEZERO · KODIAK OVERLOOK" : e === "mars" && t === "gale" ? "GALE · MOUNT SHARP" : e === "moon" && t === "shk" ? "SHACKLETON CONNECTING RIDGE" : e === "mercury" && t === "montes" ? "CALORIS AREA" : r.name,
			worldName: y[e].name,
			known: !0,
			lanes: [
				"jupiter",
				"saturn",
				"uranus",
				"neptune"
			].includes(e) ? qt(e, t) : e === "mercury" ? wt(t) : e === "venus" ? Pt(t) : e === "moon" ? Yt(t) : e === "mars" ? Jt(t) : e === "earth" ? t === "gcy" ? ["land"] : t === "fuji" ? ["collect"] : [] : r.game === "play" ? ["play"] : ["land", "collect"]
		};
	}));
}
function mn(e, t, n, r) {
	if (n === "play") return {};
	let i = tn(t.world, t.id), a = n === "land" ? "landing" : "collector", o = ["jupiter", "neptune"].includes(t.world) ? [] : e.flights.filter((e) => (e.worldId ?? e.world.toLowerCase()) === t.world && tn(t.world, e.siteId ?? e.site) === i && e.kind === a && (a === "landing" ? e.cleared !== !1 : e.cleared === !0)).map(m);
	if (Zt(t) || t.world === "earth" && [
		"gcy",
		"vic",
		"mtm",
		"fuji"
	].includes(t.id)) try {
		o.push(...Le(JSON.parse(r?.getItem(Ie(Xt(t.world, t.id), t.world)) ?? "[]")).filter((e) => e.mode === (n === "land" ? "lander" : "collector")).map(m));
	} catch {}
	let s = o.sort((e, t) => t.score - e.score)[0];
	return s ? {
		score: s.score,
		...s.grade ? { letter: s.grade } : {}
	} : {};
}
//#endregion
//#region src/save/MirandaCliffRecords.ts
var hn = "astra.miranda.cliff-run.best.v1", gn = "astra.miranda.cliff-run.review.v1";
function _n(e) {
	return !!e && Number.isFinite(e.score) && e.score >= 0 && e.score <= 1800 && Number.isFinite(e.time) && e.time >= 0 && e.time <= 150 && Number.isInteger(e.stars) && e.stars >= 0 && e.stars <= 3 && Number.isFinite(e.fuel) && e.fuel >= 0 && e.fuel <= 780;
}
function vn(e = localStorage) {
	let t = [];
	for (let n of [hn, gn]) try {
		let r = JSON.parse(e.getItem(n) ?? "null");
		_n(r) && t.push(r);
	} catch {}
	return t.sort((e, t) => t.score - e.score || e.time - t.time)[0];
}
//#endregion
//#region src/systems/neptuneGaleRecords.ts
var yn = "astra.neptune.gale.survey.records.v1", bn = () => ({
	fastest: null,
	efficient: null
}), xn = (e) => Math.round(e * 100) / 100;
function Sn(e) {
	let t = e;
	return !!t && typeof t.time == "number" && Number.isFinite(t.time) && t.time > 0 && typeof t.thrust == "number" && Number.isFinite(t.thrust) && t.thrust >= 0;
}
function Cn(e) {
	return {
		time: xn(e.time),
		thrust: xn(e.thrust)
	};
}
function wn(e, t = yn) {
	try {
		let n = JSON.parse(e.getItem(t) ?? "null");
		return {
			fastest: Sn(n?.fastest) ? Cn(n.fastest) : null,
			efficient: Sn(n?.efficient) ? Cn(n.efficient) : null
		};
	} catch {
		return bn();
	}
}
function Tn(e) {
	let t = Math.round(e * 100);
	return `${Math.floor(t / 6e3)}:${String(Math.floor(t / 100) % 60).padStart(2, "0")}.${String(t % 100).padStart(2, "0")}`;
}
//#endregion
//#region src/systems/neptuneGaleCourses.ts
var En = [
	{
		id: "cloud-survey",
		name: "Cloud Survey",
		seed: 61526,
		description: "The original wide circuit: climb into the haze, cross the jet stream, then dive for the deep sample.",
		home: [.15, .5],
		samples: [
			[.52, .11],
			[.82, .55],
			[.3, .86]
		],
		rain: [[.56, .29], [.34, .73]]
	},
	{
		id: "crosswind-traverse",
		name: "Crosswind Traverse",
		seed: 82741,
		description: "Launch from the east and cross the sky twice. Learn when to ride a gust and when to brake for a station.",
		home: [.82, .5],
		samples: [
			[.24, .12],
			[.6, .56],
			[.18, .86]
		],
		rain: [[.36, .29], [.25, .73]]
	},
	{
		id: "deep-return",
		name: "Deep Return",
		seed: 93417,
		description: "Launch high, descend to a deeper station, then save a long climb for the return home.",
		home: [.5, .24],
		samples: [
			[.77, .11],
			[.22, .55],
			[.72, .9]
		],
		rain: [[.7, .3], [.65, .76]]
	}
], Dn = (e) => `astra.neptune.gale.course.${e.id}.records.v1`, q = {
	cInner: 74658,
	bInner: 91975,
	bOuter: 117507,
	aInner: 122340,
	aOuter: 136780,
	f: 139826
};
function On(e) {
	let t = [
		[0, 136780],
		[.25, 122340],
		[.36, 117507],
		[.64, 91975],
		[.75, 89975],
		[1, 74658]
	], n = Math.max(0, Math.min(1, e));
	for (let e = 1; e < t.length; e++) if (n <= t[e][0]) {
		let r = t[e - 1], i = t[e];
		return r[1] + (i[1] - r[1]) * (n - r[0]) / (i[0] - r[0]);
	}
	return 74658;
}
On(.23) / 1e3 * 1.65, q.cInner, q.bInner, q.bInner, q.bOuter, q.aInner, q.aOuter;
//#endregion
//#region src/systems/ringShuttle.ts
var J = {
	revision: "ring-shuttle-v6",
	radius: 125e6,
	mu: 0x86c1225054a000,
	cruise: 80,
	lateralSpeed: 48,
	verticalSpeed: 48,
	acceleration: 180,
	verticalAcceleration: 180,
	width: 140,
	inwardWidth: 530,
	height: 48,
	target: 10,
	altitudeGrace: 5,
	captureRadius: 4.5,
	ringThickness: 10
};
Math.sqrt(J.mu / J.radius ** 3);
//#endregion
//#region src/systems/ringShuttleRecords.ts
var kn = "astra.saturn.ring-shuttle.records.v6", An = () => ({
	schemaVersion: 1,
	runs: [],
	best: null
});
function Y(e, t = J.revision) {
	return !!e && typeof e.id == "string" && e.id.length > 0 && e.revision === t && Number.isFinite(Date.parse(e.epoch)) && Number.isFinite(e.seconds) && e.seconds >= 0 && Number.isSafeInteger(e.hull) && e.hull >= 0 && e.hull <= 100 && Number.isInteger(e.rocks) && e.rocks >= 0 && e.rocks <= 10 && typeof e.complete == "boolean" && (!e.complete || e.rocks === 10 && e.hull > 0) && Number.isInteger(e.seed) && e.seed >= 0 && e.seed <= 4294967295;
}
function jn(e, t, n) {
	try {
		let r = e.getItem(t);
		if (r === null) return {
			data: An(),
			writable: !0
		};
		let i = JSON.parse(r);
		if (i?.schemaVersion !== 1 || !Array.isArray(i.runs) || !i.runs.every((e) => Y(e, n)) || !(i.best === null || Y(i.best, n) && i.best.complete)) throw Error();
		return {
			data: i,
			writable: !0
		};
	} catch {
		return {
			data: An(),
			writable: !1
		};
	}
}
function Mn(e) {
	return jn(e, kn, J.revision);
}
var X = 1.7;
490 * X, 452 * X;
var Nn = [
	{
		id: "shore",
		x: 44 * X,
		y: 24,
		label: "Icy shoreline"
	},
	{
		id: "inlet",
		x: 113 * X,
		y: 12,
		label: "Methane inlet"
	},
	{
		id: "bank",
		x: 180 * X,
		y: 36,
		label: "Channel bank"
	},
	{
		id: "ridge",
		x: 230 * X,
		y: 59,
		label: "Ridge haze"
	},
	{
		id: "delta",
		x: 281 * X,
		y: 26,
		label: "Delta air"
	},
	{
		id: "lagoon",
		x: 331 * X,
		y: 12,
		label: "Quiet lagoon"
	},
	{
		id: "ice",
		x: 405 * X,
		y: 33,
		label: "Ice terrace"
	}
], Pn = "astra.saturn.titan-lander.records.v3", Fn = "astra.saturn.titan-lander.records.v2", In = "astra.saturn.titan-lander.records.v1", Ln = [
	"cloud-base",
	"pressure",
	"acid",
	"wind",
	"electrical",
	"island-turn",
	"cloud-top"
], Rn = () => ({
	schemaVersion: 1,
	runs: [],
	best: null,
	attempts: 0,
	completions: 0
}), zn = (e, t = "current") => !!e && e.revision === (t === "veil" ? "titan-veil-v1" : t === "inlets" ? "titan-inlets-v2" : "titan-inlets-v3") && typeof e.id == "string" && e.id.length > 0 && typeof e.completed == "boolean" && Number.isFinite(e.seconds) && e.seconds >= 0 && e.seconds <= 86400 && [
	e.score,
	e.fuel,
	e.hull
].every((e) => Number.isFinite(e) && e >= 0 && e <= 100) && Number.isFinite(e.arrival) && e.arrival >= 0 && e.arrival <= 1 && Array.isArray(e.samples) && new Set(e.samples).size === e.samples.length && e.samples.every((e) => t === "veil" ? Ln.includes(e) : Nn.some((t) => t.id === e)) && (!e.completed || e.samples.length === 7 && e.hull > 0) && Number.isFinite(Date.parse(e.selectedDate)) && Number.isFinite(Date.parse(e.recordedAt)) && [
	"selected",
	"day",
	"dusk",
	"night"
].includes(e.lighting);
function Bn(e, t = "current") {
	let n = t === !0 ? "veil" : t === !1 ? "current" : t;
	try {
		let t = e.getItem(n === "veil" ? In : n === "inlets" ? Fn : Pn);
		if (t === null) return {
			data: Rn(),
			writable: !0
		};
		let r = JSON.parse(t);
		if (r?.schemaVersion !== 1 || !Array.isArray(r.runs) || !r.runs.every((e) => zn(e, n)) || !(r.best === null || zn(r.best, n) && r.best.completed) || !Number.isSafeInteger(r.attempts) || !Number.isSafeInteger(r.completions) || r.attempts < r.runs.length || r.completions < r.runs.filter((e) => e.completed).length || r.completions > r.attempts || r.completions < 0 || r.completions > 0 != (r.best !== null) && !(r.recordsCleared === !0 && r.best === null)) throw Error("Unknown records");
		return {
			data: r,
			writable: !0
		};
	} catch {
		return {
			data: Rn(),
			writable: !1
		};
	}
}
var Vn = (e) => Bn(e).data, Hn = [
	{
		id: "geyser-1",
		name: "Frost fan",
		x: 98,
		height: 86,
		offset: 0,
		period: 8.4,
		start: 1.1,
		end: 5.9,
		rise: .65,
		fall: 1.1,
		jets: 1,
		spread: 19,
		lean: -8,
		fan: 0,
		mouth: 3,
		depth: 8,
		lip: 3,
		shoulder: 10
	},
	{
		id: "geyser-2",
		name: "Twin spires",
		x: 207,
		height: 152,
		offset: 2.3,
		period: 11.3,
		start: 1.3,
		end: 7.5,
		rise: 1.1,
		fall: .9,
		jets: 2,
		spread: 6,
		lean: 5,
		fan: 10,
		mouth: 2,
		depth: 14,
		lip: 7,
		shoulder: 8
	},
	{
		id: "geyser-3",
		name: "Ice cathedral",
		x: 383,
		height: 188,
		offset: 5.1,
		period: 13.7,
		start: 1.6,
		end: 9.2,
		rise: 1.5,
		fall: 1.8,
		jets: 5,
		spread: 12,
		lean: -6,
		fan: 17,
		mouth: 5,
		depth: 18,
		lip: 9,
		shoulder: 17
	},
	{
		id: "geyser-4",
		name: "Silver curtain",
		x: 498,
		height: 112,
		offset: 7.2,
		period: 9.7,
		start: .9,
		end: 6.7,
		rise: .8,
		fall: 1.4,
		jets: 7,
		spread: 8,
		lean: 10,
		fan: 24,
		mouth: 9,
		depth: 6,
		lip: 2,
		shoulder: 23
	}
];
Et("venus", "standard", {
	power: [
		1,
		1,
		1
	],
	turn: .4,
	collectorTurn: 1.25
}, "collector");
//#endregion
//#region src/systems/enceladusPhotoRecords.ts
var Un = "astra.saturn.enceladus-photo.records.v2", Wn = "astra.saturn.enceladus-photo.records.v1", Gn = () => ({
	schemaVersion: 1,
	runs: [],
	best: null,
	attempts: 0,
	completions: 0
}), Kn = (e, t = !1) => !!e && e.revision === (t ? "enceladus-photo-v1" : "enceladus-photo-v2") && typeof e.id == "string" && e.id.length > 0 && typeof e.completed == "boolean" && Number.isFinite(e.seconds) && e.seconds >= 0 && e.seconds <= 86400 && [
	e.score,
	e.fuel,
	e.hull
].every((e) => Number.isFinite(e) && e >= 0 && e <= 100) && Number.isFinite(e.arrival) && e.arrival >= 0 && e.arrival <= 1 && Array.isArray(e.samples) && new Set(e.samples).size === e.samples.length && e.samples.every((e) => Hn.some((t) => t.id === e)) && (!e.completed || e.samples.length === 4 && e.hull > 0) && Number.isFinite(Date.parse(e.selectedDate)) && Number.isFinite(Date.parse(e.recordedAt)) && [
	"selected",
	"day",
	"dusk",
	"night"
].includes(e.lighting);
function qn(e, t = !1) {
	try {
		let n = e.getItem(t ? Wn : Un);
		if (n === null) return {
			data: Gn(),
			writable: !0
		};
		let r = JSON.parse(n);
		if (r?.schemaVersion !== 1 || !Array.isArray(r.runs) || !r.runs.every((e) => Kn(e, t)) || !(r.best === null || Kn(r.best, t) && r.best.completed) || !Number.isSafeInteger(r.attempts) || !Number.isSafeInteger(r.completions) || r.attempts < r.runs.length || r.completions < r.runs.filter((e) => e.completed).length || r.completions > r.attempts || r.completions < 0 || r.completions > 0 != (r.best !== null) && !(r.recordsCleared === !0 && r.best === null)) throw Error("Unknown records");
		return {
			data: r,
			writable: !0
		};
	} catch {
		return {
			data: Gn(),
			writable: !1
		};
	}
}
var Jn = (e) => qn(e).data, Yn = "io-traverse-v3", Xn = [
	{
		id: "vent-one",
		x: 100,
		y: 29
	},
	{
		id: "low-pass",
		x: 185,
		y: 10
	},
	{
		id: "vent-two",
		x: 245,
		y: 38
	},
	{
		id: "vent-three",
		x: 345,
		y: 29
	},
	{
		id: "arrival",
		x: 430,
		y: 57
	}
], Zn = "europa-ocean-v3", Qn = [
	{
		id: "ice-fall",
		x: 62,
		y: 70
	},
	{
		id: "mineral-drift",
		x: 140,
		y: 35
	},
	{
		id: "warm-current",
		x: 225,
		y: 70
	},
	{
		id: "deep-rock",
		x: 320,
		y: 26
	},
	{
		id: "far-water",
		x: 382,
		y: 90
	}
], $n = (e, t) => 22 * Math.exp(-(((e - t) / 12) ** 4)), Z = (e) => -10 + 7 * Math.sin(e * .025) + 4 * Math.cos(e * .061) - $n(e, 105) - $n(e, 300);
Z(70) + 7, Z(105) + 7, Z(230) + 7, Z(300) + 7, Z(390) + 7;
//#endregion
//#region src/systems/jupiterMoonProbe.ts
var er = Object.freeze([
	"near-ice",
	"ridge-ice",
	"far-ice"
].flatMap((e) => Array.from({ length: 6 }, (t, n) => `${e}-${n + 1}`))), tr = "astra.jupiter.remote-moons.v1.progress", nr = (e) => `astra.jupiter.remote-moons.v1.${e}.runs`, Q = (e) => !!e && typeof e == "object" && !Array.isArray(e), rr = (e) => e === "io" || e === "europa", ir = () => ({
	completed: !1,
	best: null,
	attempts: 0,
	completions: 0
});
function ar(e, t) {
	try {
		let n = e.getItem(t);
		if (n === null) return {
			value: {
				schemaVersion: 1,
				courses: {}
			},
			writable: !0
		};
		let r = JSON.parse(n);
		return !Q(r) || r.schemaVersion !== 1 || !Q(r.courses) ? {
			value: {},
			writable: !1
		} : {
			value: r,
			writable: !0
		};
	} catch {
		return {
			value: {},
			writable: !1
		};
	}
}
function or(e) {
	if (!Q(e) || e.schemaVersion !== 1 || !rr(e.moon) || typeof e.courseRevision != "string" || !e.courseRevision || typeof e.completed != "boolean" || typeof e.activeSeconds != "number" || !Number.isFinite(e.activeSeconds) || e.activeSeconds < 0 || typeof e.energyRemaining != "number" || !Number.isFinite(e.energyRemaining) || e.energyRemaining < 0 || !Q(e.metrics) || typeof e.selectedDate != "string" || !Number.isFinite(Date.parse(e.selectedDate)) || typeof e.recordedAt != "string" || !Number.isFinite(Date.parse(e.recordedAt)) || !Number.isSafeInteger(e.seed) || e.seed < 0) return !1;
	let t = e.metrics;
	if (e.courseRevision === "io-traverse-v3" || e.courseRevision === "io-traverse-v2" || e.courseRevision === "europa-ocean-v3" || e.courseRevision === "europa-ocean-v2") {
		let n = e.courseRevision === "io-traverse-v3" || e.courseRevision === "io-traverse-v2";
		if (e.moon !== (n ? "io" : "europa")) return !1;
		let r = (n ? Xn : Qn).map((e) => e.id), i = t.observationIds;
		if (!Array.isArray(i) || new Set(i).size !== i.length || i.some((e) => !r.includes(e)) || t.observations !== i.length || e.completed && (i.length !== 5 || t.returnedToStation !== !0)) return !1;
	}
	if (e.moon === "io" && e.courseRevision === "io-volcano-v1" && e.completed) {
		let e = t.observationIds;
		if (t.observations !== 3 || !Array.isArray(e) || e.length !== 3 || new Set(e).size !== 3 || ![
			"rim",
			"plume",
			"far-ridge"
		].every((t) => e.includes(t))) return !1;
	}
	if (e.moon === "europa" && e.courseRevision === "europa-survey-v1" && e.completed) {
		let e = er, n = t.surveyBinIds;
		if (t.surveyBins !== 18 || t.surveyTotalBins !== 18 || t.surveyCoveredMeters !== 36 || t.surveyTotalMeters !== 36 || !Array.isArray(n) || n.length !== 18 || new Set(n).size !== 18 || !e.every((e) => n.includes(e))) return !1;
	}
	return Number.isSafeInteger(t.observations) && t.observations >= 0 && typeof t.observationSeconds == "number" && Number.isFinite(t.observationSeconds) && t.observationSeconds >= 0 && typeof t.returnedToStation == "boolean" && (e.failure === null || typeof e.failure == "string") && (!e.completed || t.returnedToStation && (e.moon === "europa" && e.courseRevision === "europa-survey-v1" || t.observations >= 1));
}
function sr(e, t) {
	return `${e}/${t}`;
}
function cr(e, t, n) {
	if (!Q(e) || typeof e.completed != "boolean" || !Number.isSafeInteger(e.attempts) || !Number.isSafeInteger(e.completions) || e.attempts < 0 || e.completions < 0 || e.completions > e.attempts) return null;
	let r = e.best;
	if (t === "io" && n === "io-volcano-v1" || t === "europa" && n === "europa-survey-v1" || n === "io-traverse-v3" || n === "io-traverse-v2" || n === "europa-ocean-v3" || n === "europa-ocean-v2") {
		let t = e.completions > 0;
		if (e.completed !== t || r !== null !== t && !(t && r === null && e.recordsCleared === !0)) return null;
	}
	return r !== null && (!or(r) || r.moon !== t || r.courseRevision !== n || !r.completed) ? null : {
		completed: e.completed,
		best: r,
		attempts: e.attempts,
		completions: e.completions
	};
}
function lr(e, t) {
	return e ? t && (t.activeSeconds < e.activeSeconds || t.activeSeconds === e.activeSeconds && t.energyRemaining > e.energyRemaining) ? t : e : t;
}
function ur(e, t, n) {
	let r = ar(e, tr).value.courses, i = cr(Q(r) ? r[sr(t, n)] : void 0, t, n) ?? ir(), a = ar(e, nr(t)).value, o = Q(a.rollups) ? cr(a.rollups[n], t, n) : null, s = Q(a.courses) ? a.courses[n] : void 0, c = Array.isArray(s) ? s.filter((e) => or(e) && e.moon === t && e.courseRevision === n) : [];
	for (let e of [o, {
		completed: c.some((e) => e.completed),
		best: c.filter((e) => e.completed).reduce(lr, null),
		attempts: c.length,
		completions: c.filter((e) => e.completed).length
	}]) e && (i.completed || (i.completed = e.completed), i.best = lr(i.best, e.best), i.attempts = Math.max(i.attempts, e.attempts), i.completions = Math.max(i.completions, e.completions));
	return i;
}
//#endregion
//#region src/ui/activityButtonRecord.ts
var $ = (e, t = " / 100") => `Hi score · ${e === void 0 ? "—" : Number(e.toFixed(1)) + t}`;
function dr(e, t, n, r) {
	try {
		if (t.lane === "land" || t.lane === "collect") {
			let i = pn(n).find((t) => `${t.world}/${t.id}` === e);
			return i ? $(mn(n, i, t.lane, r).score) : null;
		}
		if (e === "mercury/dusk") return $(Ct(r.getItem(St(t.era === "bombardment" ? "bombardment" : "present", "medium")))?.score);
		if (e === "venus/deck") {
			let e = t.era === "ancient", n = Nt(jt(r.getItem(e ? Dt.recordsKey : kt)), "standard", "active-v2", e ? "ancient" : void 0);
			return e ? $(n?.score, " points") : `Best time · ${n ? n.time.toFixed(1) + " s" : "—"}`;
		}
		if (e === "uranus/miranda") return $(vn(r)?.score, " points");
		if (e === "neptune/gale") {
			let e = wn(r, Dn(En[0])).fastest;
			return `Best time · ${e ? Tn(e.time) : "—"}`;
		}
		if (e === "saturn/ring-runner") {
			let e = Mn(r).data.best;
			return `Best time · ${e ? e.seconds.toFixed(1) + " s" : "—"}`;
		}
		if (t.activity === "golf") {
			let e = Gt(r.getItem(Wt("moon", It)), "moon")?.best;
			return `Best round · ${e == null ? "—" : e + " strokes"}`;
		}
		return null;
	} catch {
		return null;
	}
}
function fr(e, t) {
	if (e === "miranda") return $(vn(t)?.score, " points");
	if (e === "titan") return $(Vn(t).best?.score);
	if (e === "enceladus") return $(Jn(t).best?.score);
	if (e === "io" || e === "europa") {
		let n = ur({
			...t,
			getItem: (e) => t.getItem(e),
			setItem: () => {}
		}, e, e === "io" ? Yn : Zn).best;
		return `Best time · ${n ? n.activeSeconds.toFixed(1) + " s" : "—"}`;
	}
	return null;
}
//#endregion
export { dr as activityButtonRecord, fr as moonButtonRecord };
