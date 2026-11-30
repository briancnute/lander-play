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
}, t = {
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
}, n = {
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
				name: t.grs.name.toUpperCase(),
				skin: "day"
			},
			{
				id: "pole",
				name: t.pole.name.toUpperCase(),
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
				name: t.moons.name.toUpperCase(),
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
}, r = {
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
var i = (e, t) => Math.atan2((Math.sin(e) + Math.sin(t)) / 2, (Math.cos(e) + Math.cos(t)) / 2);
r.mercury_lanes - Math.PI / 2, i(r.venus_ven, r.venus_maat), i(r.moon_shk, r.moon_tyc), i(r.mars_jez, r.mars_tp), ((e) => Math.atan2(e.reduce((e, t) => e + Math.sin(t), 0) / e.length, e.reduce((e, t) => e + Math.cos(t), 0) / e.length))(Object.entries(r).filter(([e]) => e.startsWith("earth_")).map(([, e]) => e));
//#endregion
//#region src/data/craftTune.ts
var a = 9.81;
function o(e) {
	let t = n[e ?? ""]?.g ?? a;
	return Math.max(1, a / t);
}
//#endregion
//#region src/data/tuning.ts
var s = {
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
//#endregion
//#region src/systems/scoring.ts
function c(e) {
	return Math.round(Math.max(0, Math.min(100, Number.isFinite(e) ? e : 0)) * 10) / 10;
}
//#endregion
//#region src/systems/collector.ts
var l = [
	1.5,
	1.7,
	1.85
];
function u(e) {
	let t = e && e.length === 3 ? e : s.TH_MULT, n = [
		0,
		1,
		2
	].map((e) => +(Math.max(0, t[e]) * l[e]).toFixed(3));
	return n[1] = Math.max(n[1], n[0] + .15), n[2] = Math.max(n[2], n[1] + .15), n;
}
({ ...s }), u(s.TH_MULT);
//#endregion
//#region src/data/flightTuning.ts
function d(e, t) {
	if (!t) return [...e];
	let n = e.map((e, n) => e * t.power[n]);
	return n[1] = Math.max(n[0] * 1.01, n[1]), n[2] = Math.max(n[1] * 1.01, n[2]), n;
}
//#endregion
//#region src/systems/earthUnderwater.ts
var f = .22;
//#endregion
//#region src/systems/sim.ts
function p(e, t, n = s, r, i = "auto", a, o) {
	let c = (r ?? n.TH_MULT)[e] * (t.underwater ? f : 1), l = t.thrustMul ?? 1;
	return i === "planet" ? c * (o ?? t.g) * l : i === "custom" && a?.[e] ? c * n.G_REF : c * t.g * l;
}
//#endregion
//#region src/data/modernFlightSetup.ts
function m(e, t, n) {
	let r = o(e), i = [
		1.15,
		3 * r,
		u()[2] * r
	];
	return d(t === "overpower" ? i.map((e, t) => t ? e * 2 : e) : i, n);
}
function h(e, t, r, i = "lander") {
	let a = m(e, t, r), o = n[e];
	return {
		throttleCount: 2,
		gravity: o.g,
		thrustAccel: a.map((e, t) => p(t, o, s, a)),
		turnRate: s.ROT_RATE * (i === "collector" ? r?.collectorTurn ?? r?.turn ?? 1.25 : r?.turn ?? .4),
		...i === "collector" ? { landingTurnRate: s.ROT_RATE * (r?.collectorTurn ?? r?.turn ?? 1.25) } : {}
	};
}
//#endregion
//#region src/data/craftAppearance.ts
var g = {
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
({ ...Object.fromEntries(Object.entries(g).map(([e, t]) => [e, t.label])) }), [...Object.keys(g)], s.FOOT_M;
var _ = {
	nasa: "https://science.nasa.gov/venus/venus-facts/",
	clouds: "https://www.esa.int/Science_Exploration/Space_Science/Venus_Express/New_details_on_venusian_clouds_revealed",
	acid: "https://arxiv.org/abs/1312.3750",
	lightning: "https://lasp.colorado.edu/events-and-outreach/lasp-mag-seminars/parker-solar-probe-observations-of-plasma-waves-in-venuss-induced-magnetosphere/"
};
_.clouds, _.nasa, _.acid, _.nasa, _.lightning, _.clouds;
var v = 1.7;
490 * v, 452 * v;
var y = [
	{
		id: "shore",
		x: 44 * v,
		y: 24,
		label: "Icy shoreline"
	},
	{
		id: "inlet",
		x: 113 * v,
		y: 12,
		label: "Methane inlet"
	},
	{
		id: "bank",
		x: 180 * v,
		y: 36,
		label: "Channel bank"
	},
	{
		id: "ridge",
		x: 230 * v,
		y: 59,
		label: "Ridge haze"
	},
	{
		id: "delta",
		x: 281 * v,
		y: 26,
		label: "Delta air"
	},
	{
		id: "lagoon",
		x: 331 * v,
		y: 12,
		label: "Quiet lagoon"
	},
	{
		id: "ice",
		x: 405 * v,
		y: 33,
		label: "Ice terrace"
	}
], b = "astra.saturn.titan-lander.records.v3", x = "astra.saturn.titan-lander.records.v2", S = "astra.saturn.titan-lander.records.v1", ee = [
	"cloud-base",
	"pressure",
	"acid",
	"wind",
	"electrical",
	"island-turn",
	"cloud-top"
], C = () => ({
	schemaVersion: 1,
	runs: [],
	best: null,
	attempts: 0,
	completions: 0
}), w = (e, t = "current") => !!e && e.revision === (t === "veil" ? "titan-veil-v1" : t === "inlets" ? "titan-inlets-v2" : "titan-inlets-v3") && typeof e.id == "string" && e.id.length > 0 && typeof e.completed == "boolean" && Number.isFinite(e.seconds) && e.seconds >= 0 && e.seconds <= 86400 && [
	e.score,
	e.fuel,
	e.hull
].every((e) => Number.isFinite(e) && e >= 0 && e <= 100) && Number.isFinite(e.arrival) && e.arrival >= 0 && e.arrival <= 1 && Array.isArray(e.samples) && new Set(e.samples).size === e.samples.length && e.samples.every((e) => t === "veil" ? ee.includes(e) : y.some((t) => t.id === e)) && (!e.completed || e.samples.length === 7 && e.hull > 0) && Number.isFinite(Date.parse(e.selectedDate)) && Number.isFinite(Date.parse(e.recordedAt)) && [
	"selected",
	"day",
	"dusk",
	"night"
].includes(e.lighting);
function T(e, t = "current") {
	let n = t === !0 ? "veil" : t === !1 ? "current" : t;
	try {
		let t = e.getItem(n === "veil" ? S : n === "inlets" ? x : b);
		if (t === null) return {
			data: C(),
			writable: !0
		};
		let r = JSON.parse(t);
		if (r?.schemaVersion !== 1 || !Array.isArray(r.runs) || !r.runs.every((e) => w(e, n)) || !(r.best === null || w(r.best, n) && r.best.completed) || !Number.isSafeInteger(r.attempts) || !Number.isSafeInteger(r.completions) || r.attempts < r.runs.length || r.completions < r.runs.filter((e) => e.completed).length || r.completions > r.attempts || r.completions < 0 || r.completions > 0 != (r.best !== null) && !(r.recordsCleared === !0 && r.best === null)) throw Error("Unknown records");
		return {
			data: r,
			writable: !0
		};
	} catch {
		return {
			data: C(),
			writable: !1
		};
	}
}
var E = (e) => T(e).data, D = (e) => T(e, "veil").data, O = (e) => T(e, "inlets").data, te = [
	{
		id: "saturn/hex",
		name: "Hexagon Overlook",
		lane: "land",
		milestone: 2,
		description: "A powered station suspended above the northern hexagonal jet."
	},
	{
		id: "saturn/south-vortex",
		name: "South Polar Vortex",
		lane: "collect",
		milestone: 3,
		description: "Gather research capsules and return HOME through towering southern clouds."
	},
	{
		id: "saturn/moons",
		name: "Saturn Moons",
		lane: "play",
		milestone: 4,
		description: "One familiar moon browser. Two very different expeditions."
	},
	{
		id: "saturn/ring-runner",
		name: "Ring Surfer II",
		lane: "play",
		milestone: 7,
		description: "Pilot an orbital shuttle above, below and through the rings. Collect 10 rocks and coalesce a named moonlet."
	}
], ne = [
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
], re = (e) => ne.some((t) => t.id === e);
function k(e, t) {
	if (!re(e) || !Number.isInteger(t) || t < 1) throw Error("Invalid Saturn record identity");
	return `astra.saturn.${e}.records.v${t}`;
}
k("hex-lander", 1), k("south-vortex-collector", 1);
//#endregion
//#region src/ui/titanExplorerRecords.ts
var A = "Titan · Lander flight";
function j(e) {
	return [
		{
			name: "Extended inlets",
			id: "titan-inlets-v3",
			historical: !1,
			records: E(e)
		},
		{
			name: "Earlier polar inlets",
			id: "titan-inlets-v2",
			historical: !0,
			records: O(e)
		},
		{
			name: "Earlier veil course",
			id: "titan-veil-v1",
			historical: !0,
			records: D(e)
		}
	].flatMap((e) => e.records.runs.map((t) => ({
		id: t.id,
		at: Date.parse(t.recordedAt),
		category: "special",
		world: "saturn",
		site: te.find((e) => e.id === "saturn/moons").name,
		activity: A,
		era: "Present day",
		scoring: e.name,
		cohort: `saturn:titan:${e.id}`,
		status: t.completed ? "Finished" : "Incomplete",
		score: t.score,
		unit: "/ 100",
		time: t.seconds,
		fuel: t.fuel,
		hull: t.hull,
		arrival: t.arrival * 100,
		details: `Samples: ${t.samples.length} / 7 · Lighting: ${t.lighting}`,
		historical: e.historical
	})));
}
var M = [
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
h("venus", "standard", {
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
var ie = "astra.saturn.enceladus-photo.records.v2", ae = "astra.saturn.enceladus-photo.records.v1", N = () => ({
	schemaVersion: 1,
	runs: [],
	best: null,
	attempts: 0,
	completions: 0
}), P = (e, t = !1) => !!e && e.revision === (t ? "enceladus-photo-v1" : "enceladus-photo-v2") && typeof e.id == "string" && e.id.length > 0 && typeof e.completed == "boolean" && Number.isFinite(e.seconds) && e.seconds >= 0 && e.seconds <= 86400 && [
	e.score,
	e.fuel,
	e.hull
].every((e) => Number.isFinite(e) && e >= 0 && e <= 100) && Number.isFinite(e.arrival) && e.arrival >= 0 && e.arrival <= 1 && Array.isArray(e.samples) && new Set(e.samples).size === e.samples.length && e.samples.every((e) => M.some((t) => t.id === e)) && (!e.completed || e.samples.length === 4 && e.hull > 0) && Number.isFinite(Date.parse(e.selectedDate)) && Number.isFinite(Date.parse(e.recordedAt)) && [
	"selected",
	"day",
	"dusk",
	"night"
].includes(e.lighting);
function F(e, t = !1) {
	try {
		let n = e.getItem(t ? ae : ie);
		if (n === null) return {
			data: N(),
			writable: !0
		};
		let r = JSON.parse(n);
		if (r?.schemaVersion !== 1 || !Array.isArray(r.runs) || !r.runs.every((e) => P(e, t)) || !(r.best === null || P(r.best, t) && r.best.completed) || !Number.isSafeInteger(r.attempts) || !Number.isSafeInteger(r.completions) || r.attempts < r.runs.length || r.completions < r.runs.filter((e) => e.completed).length || r.completions > r.attempts || r.completions < 0 || r.completions > 0 != (r.best !== null) && !(r.recordsCleared === !0 && r.best === null)) throw Error("Unknown records");
		return {
			data: r,
			writable: !0
		};
	} catch {
		return {
			data: N(),
			writable: !1
		};
	}
}
var oe = (e) => F(e).data, se = (e) => F(e, !0).data, I = {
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
I.start, I.end, I.source, I.frame, I.stepSeconds;
//#endregion
//#region src/systems/enceladusExpedition.ts
var L = "enceladus-burns-v2", R = [
	{
		id: "near-margin",
		name: "Near margin",
		x: 74,
		y: 28
	},
	{
		id: "high-spray",
		name: "High spray",
		x: 122,
		y: 61
	},
	{
		id: "fracture-rim",
		name: "Fracture rim",
		x: 199,
		y: 37
	},
	{
		id: "ice-grains",
		name: "Ice grains",
		x: 252,
		y: 79
	},
	{
		id: "far-margin",
		name: "Far margin",
		x: 376,
		y: 36
	}
];
//#endregion
//#region src/systems/moonExpeditionProgress.ts
function z(e) {
	let t = () => ({
		schemaVersion: 1,
		runs: [],
		best: null,
		attempts: 0,
		completions: 0
	});
	function n(t) {
		return !!t && t.revision === e.revision && typeof t.completed == "boolean" && Number.isFinite(t.seconds) && t.seconds >= 0 && t.seconds <= e.maxSeconds + .01 && Number.isFinite(t.hull) && t.hull >= 0 && t.hull <= 100 && Array.isArray(t.samples) && new Set(t.samples).size === t.samples.length && t.samples.every((t) => e.samples.some((e) => e.id === t)) && (!t.completed || t.samples.length === 5 && t.hull > 0) && Number.isFinite(Date.parse(t.selectedDate)) && Number.isFinite(Date.parse(t.recordedAt)) && [
			"selected",
			"day",
			"dusk",
			"night"
		].includes(t.lighting);
	}
	function r(r) {
		try {
			let i = r.getItem(e.key);
			if (i === null) return {
				data: t(),
				writable: !0
			};
			let a = JSON.parse(i);
			if (a?.schemaVersion !== 1 || !Array.isArray(a.runs) || !a.runs.every(n) || !(a.best === null || n(a.best) && a.best.completed) || !Number.isSafeInteger(a.attempts) || !Number.isSafeInteger(a.completions) || a.attempts < a.runs.length || a.completions < a.runs.filter((e) => e.completed).length || a.completions > a.attempts || a.completions < 0 || a.completions > 0 != (a.best !== null) && !(a.recordsCleared === !0 && a.best === null)) throw Error("Unknown records");
			return {
				data: a,
				writable: !0
			};
		} catch {
			return {
				data: t(),
				writable: !1
			};
		}
	}
	let i = (e) => r(e).data;
	function a(t, i, a, o) {
		let s = {
			revision: e.revision,
			completed: i.status === "complete",
			seconds: i.time,
			hull: i.hull,
			samples: [...i.orbs],
			selectedDate: a,
			lighting: o,
			recordedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (!["complete", "failed"].includes(i.status) || !n(s)) return !1;
		let { data: c, writable: l } = r(t);
		if (!l) return !1;
		let u = s.completed && (!c.best || s.seconds < c.best.seconds || s.seconds === c.best.seconds && s.hull > c.best.hull) ? s : c.best;
		try {
			return t.setItem(e.key, JSON.stringify({
				...c,
				recordsCleared: !u && c.recordsCleared === !0,
				runs: [...c.runs, s].slice(-50),
				best: u,
				attempts: c.attempts + 1,
				completions: c.completions + Number(s.completed)
			})), !0;
		} catch {
			return !1;
		}
	}
	return {
		read: i,
		inspect: r,
		save: a
	};
}
//#endregion
//#region src/systems/enceladusProgress.ts
var B = k("enceladus-expedition", 2), V = z({
	key: k("enceladus-expedition", 1),
	revision: "enceladus-stripes-v1",
	samples: R,
	maxSeconds: 360
}), H = V.read;
V.inspect;
var U = z({
	key: B,
	revision: L,
	samples: R,
	maxSeconds: 360
}), W = U.read;
U.save, U.inspect;
//#endregion
//#region src/systems/titanExpedition.ts
var G = "titan-coast-routes-v2", K = [
	{
		id: "inlet",
		name: "Inlet",
		x: 85,
		y: 19
	},
	{
		id: "headland",
		name: "Headland",
		x: 190,
		y: 112
	},
	{
		id: "channel",
		name: "Channel",
		x: 305,
		y: 15
	},
	{
		id: "upland",
		name: "Upland haze",
		x: 414,
		y: 118
	},
	{
		id: "lagoon",
		name: "Lagoon",
		x: 520,
		y: 21
	}
], ce = [{
	id: "headland",
	name: "Headland",
	start: 140,
	end: 230,
	low: {
		x: 182,
		y: 36
	}
}, {
	id: "upland",
	name: "Upland",
	start: 370,
	end: 455,
	low: {
		x: 414,
		y: 42
	}
}];
K.flatMap((e, t) => {
	let n = ce.find((t) => t.id === e.id);
	return [{
		...e,
		index: t,
		route: n ? "high" : void 0,
		radius: n ? 7 : 6
	}, ...n ? [{
		...e,
		...n.low,
		index: t,
		route: "low",
		radius: 4.5
	}] : []];
});
//#endregion
//#region src/systems/titanProgress.ts
var le = k("titan-expedition", 2), ue = k("titan-expedition", 1), q = z({
	key: le,
	revision: G,
	samples: K,
	maxSeconds: 300
}), J = z({
	key: ue,
	revision: "titan-coast-v1",
	samples: K,
	maxSeconds: 300
}), de = q.read;
q.save, q.inspect;
var fe = J.read;
J.inspect;
function pe(e) {
	return e.scoringVersion === "mastery-v2" ? e.calibrationVersion === "lander-human-v1" ? "V2 Lander · human v1" : e.calibrationVersion === "collector-identity-v1" ? "V2 Collector · unchanged" : e.calibrationVersion ? `V2 · ${e.calibrationVersion}` : "V2 · original" : e.scoringVersion ?? "Historical";
}
//#endregion
//#region src/systems/recordTableBest.ts
var me = /* @__PURE__ */ new Set([
	"score",
	"time",
	"fuel",
	"soft",
	"speed",
	"hits",
	"arrival",
	"hull",
	"thrusts",
	"recoveries"
]);
function Y(e) {
	let t = e;
	return JSON.stringify([
		t.worldId ?? t.world,
		t.siteId ?? t.site,
		t.kind ?? t.mode,
		t.variant,
		pe(t),
		t.profile,
		t.ancientCourse,
		t.storm,
		t.profile ? t.drive : void 0,
		t.ancientTuning
	]);
}
function he(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of t) {
		if (i.best === !1 || !i.best && !me.has(i.key)) continue;
		let t = /* @__PURE__ */ new Map();
		for (let r of e) {
			let e = r;
			if (e.status !== void 0 && !["finished", "Finished"].includes(e.status) || e.cleared === !1 || e.kind === "collector" && e.cleared !== !0) continue;
			let a = i.value(r);
			if (typeof a != "number" || !Number.isFinite(a)) continue;
			let o = n ? n(r) : Y(r), s = t.get(o);
			!s || (i.direction === "asc" ? a < s.value : a > s.value) ? t.set(o, {
				value: a,
				rows: /* @__PURE__ */ new Set([r])
			}) : a === s.value && s.rows.add(r);
		}
		r.set(i.key, new Set([...t.values()].flatMap((e) => [...e.rows])));
	}
	return r;
}
//#endregion
//#region src/ui/sharedFlightTuningEditor.ts
var ge = [
	"#68b789",
	"#9cba68",
	"#d5be62",
	"#d69961",
	"#cc7370"
];
//#endregion
//#region src/systems/scoreMedal.ts
function X(e) {
	if (!(!Number.isFinite(e) || e < 0 || e > 100) && (e = c(e), !(e < 70))) return e >= 90 ? "gold" : e >= 80 ? "silver" : "bronze";
}
//#endregion
//#region src/systems/recordTableSort.ts
function _e(e, t, n) {
	let r = (e) => e == null || typeof e == "number" && !Number.isFinite(e);
	return e.map((e, t) => ({
		row: e,
		index: t
	})).sort((e, i) => {
		let a = t.value(e.row), o = t.value(i.row), s = r(a), c = r(o);
		return s || c ? s === c ? e.index - i.index : s ? 1 : -1 : (typeof a == "number" && typeof o == "number" ? a - o : String(a).localeCompare(String(o), void 0, {
			numeric: !0,
			sensitivity: "base"
		})) * (n === "asc" ? 1 : -1) || e.index - i.index;
	}).map((e) => e.row);
}
//#endregion
//#region src/ui/recordsTable.ts
function Z(e, t, n = "Run records", r = !0, i = {}) {
	let a = [
		"world",
		"site",
		"activity",
		"score",
		"time",
		"fuel",
		"speed",
		"soft",
		t.some((e) => e.key === "arrival") ? "arrival" : "hits"
	];
	t = t.filter((e) => ![
		"grade",
		"scoringVersion",
		"calibrationVersion",
		"version",
		"rawScore",
		"drive",
		"environment"
	].includes(e.key) && !e.key.startsWith("part-"));
	let o = (e) => e.basic ?? a.includes(e.key);
	t.sort((e, t) => Number(o(t)) - Number(o(e)));
	let s = i.cohort ?? Y, c = i.groupRows === !1 ? [""] : [...new Set(e.map(s))], l = he(e, t, s), u = [
		"speed",
		"soft",
		"arrival"
	].find((e) => t.some((t) => t.key === e)), d = /* @__PURE__ */ new Set(["score", ...u ? [u] : []]), f = document.createElement("div");
	f.className = "records-table-scroll", f.tabIndex = 0, f.setAttribute("role", "region"), f.setAttribute("aria-label", n), i.visibleRows !== void 0 && (f.classList.add("records-fixed-rows"), f.style.setProperty("--record-visible-rows", String(Math.max(1, Math.min(5, i.visibleRows)))));
	let p = document.createElement("table");
	p.className = "records-table";
	let m = p.createCaption();
	m.textContent = n, m.className = "records-sr-only";
	let h = document.createElement("div");
	h.className = "records-toolbar", h.hidden = !0, f.style.setProperty("--records-toolbar-height", "0px");
	let g = p.createTHead().insertRow(), _ = p.createTBody();
	f.append(h, p);
	let v = i.initialSort ?? "score", y = i.initialDirection ?? t.find((e) => e.key === v)?.direction ?? "desc", b = t.map((e) => {
		let t = document.createElement("th");
		t.scope = "col", d.has(e.key) && t.classList.add("record-divider");
		let n = document.createElement("button");
		return n.type = "button", n.dataset.column = e.key, n.onclick = () => {
			y = v === e.key ? y === "asc" ? "desc" : "asc" : e.direction, v = e.key, x();
		}, t.append(n), g.append(t), {
			th: t,
			button: n,
			column: e
		};
	});
	function x() {
		let n = t.find((e) => e.key === v) ?? t[0];
		b.forEach(({ th: e, button: t, column: r }) => {
			let i = r.key === n.key;
			e.setAttribute("aria-sort", i ? y === "asc" ? "ascending" : "descending" : "none"), t.textContent = r.label + (i ? y === "asc" ? " ↑" : " ↓" : "");
		}), _.replaceChildren();
		for (let [a, o] of c.entries()) {
			let u = i.groupRows === !1 ? e : e.filter((e) => s(e) === o);
			if (c.length > 1) {
				let e = _.insertRow().insertCell();
				e.colSpan = t.length, e.className = "record-group", e.textContent = i.groupLabel?.(u[0], a) ?? `Separate comparison group ${a + 1}`;
			}
			for (let e of _e(u, n, y)) {
				let n = _.insertRow(), a = e.id;
				a && (n.dataset.runId = a), a && a === i.targetId && (n.classList.add("record-target"), n.setAttribute("aria-label", "Run from this postcard"));
				for (let a of t) {
					let t = n.insertCell();
					t.dataset.column = a.key;
					let o = a.value(e);
					if (t.textContent = a.format ? a.format(e) : o == null ? "—" : String(o), typeof o == "number" && (t.className = "numeric"), d.has(a.key) && t.classList.add("record-divider"), l.get(a.key)?.has(e)) {
						t.classList.add("record-stat-best"), t.title = `Best ${a.label}`;
						let e = document.createElement("span");
						e.className = "records-sr-only", e.textContent = " · Column best", t.append(e);
					}
					if (a.tier) {
						let n = a.tier(e);
						n && (t.style.color = ge[n - 1], t.title = `${a.label}: ${n} of 5 · setting intensity`);
					}
					if (a.key === "score") {
						t.classList.add("record-overall");
						let n = r && (!i.medal || i.medal(e)) && typeof o == "number" ? X(o) : void 0;
						if (n) {
							let e = document.createElement("span");
							e.className = `score-medal medal-${n}`, e.setAttribute("role", "img"), e.setAttribute("aria-label", `${n} medal`), t.prepend(e);
						}
					}
				}
			}
		}
		if (!e.length) {
			let e = _.insertRow().insertCell();
			e.colSpan = t.length, e.textContent = "No completed runs yet.";
		}
	}
	return x(), i.targetId && requestAnimationFrame(() => {
		if (!f.isConnected) return;
		let e = [..._.rows].find((e) => e.dataset.runId === i.targetId);
		e && (f.scrollTop = Math.max(0, e.offsetTop - f.clientHeight / 2));
	}), f;
}
//#endregion
//#region src/ui/titanRecords.ts
var ve = () => Q("titan");
function Q(...__astraArguments){return ((readEnceladusPhotoRecords,readOriginalPhotoRecords,readSaturnExpeditionRecords,readTitanInletsRecords,readTitanLanderRecords,readTitanVeilRecords,recordsTable)=>{
function openSurveyRecords(initialMoon, original = false, inlets = false, expedition = false) {
    let moon = initialMoon, course = expedition ? (original ? 'original-expedition' : 'expedition') : original ? 'original' : inlets ? 'inlets' : 'current';
    const focus = document.activeElement, dialog = document.createElement('dialog');
    dialog.className = 'special-run-records records-book';
    const store = { getItem: (key) => localStorage.getItem(key) };
    function render(navigated = false) {
        const historyOpen = dialog.querySelector('.rb-history')?.open ?? course !== 'current';
        const titan = moon === 'titan', name = titan ? 'Titan' : 'Enceladus', archived = course === 'expedition' || course === 'original-expedition';
        const labels = titan ? {
            current: 'Extended inlets', inlets: 'Earlier polar inlets', original: 'Earlier veil course',
            expedition: 'Coastal routes · Earlier drone flights', 'original-expedition': 'Original coast · Earlier drone flights',
        } : {
            current: 'Geyser Photographer', original: 'Earlier four-vent route',
            expedition: 'Plume crossings · Earlier sample flights', 'original-expedition': 'Original stripes · Earlier sample flights',
        };
        dialog.dataset.rbMoon = moon;
        dialog.dataset.rbCourse = course;
        dialog.setAttribute('aria-label', name + ' records');
        const header = document.createElement('header');
        header.className = 'rb-header';
        const h = document.createElement('h2');
        h.textContent = name + ' records';
        h.tabIndex = -1;
        const close = document.createElement('button');
        close.type = 'button';
        close.textContent = 'Close';
        close.dataset.rbClose = '';
        close.onclick = () => dialog.close();
        header.append(h, close);
        const context = document.createElement('p');
        context.className = 'rb-context';
        context.textContent = labels[course] + (course === 'current' ? ' · Current course' : ' · Historical course');
        const best = document.createElement('section');
        best.className = 'rb-best';
        best.setAttribute('aria-label', 'Best saved result');
        const bestLabel = document.createElement('h3');
        bestLabel.className = 'rb-best-label';
        const bestValue = document.createElement('p');
        bestValue.className = 'rb-best-value';
        const bestMeta = document.createElement('p');
        bestMeta.className = 'rb-best-meta';
        best.append(bestLabel, bestValue, bestMeta);
        const counts = document.createElement('p');
        counts.className = 'rb-counts';
        const area = document.createElement('div');
        area.className = 'special-record-table';
        if (archived) {
            const data = readSaturnExpeditionRecords(moon, course === 'original-expedition');
            bestLabel.textContent = 'Best crossing';
            bestValue.textContent = data.best ? data.best.seconds.toFixed(1) + ' s' : '—';
            bestMeta.textContent = data.best ? `${data.best.samples.length} / 5 samples · ${data.best.hull.toFixed(1)}% hull on this run` : 'No completed crossing saved for this course.';
            counts.textContent = `Lifetime: ${data.completions} crossings completed · ${data.attempts} attempts`;
            area.append(recordsTable([...data.runs].reverse().map(r => ({ ...r, status: r.completed ? 'finished' : 'failed' })), [
                { direction: 'asc', key: 'result', basic: true, label: 'Result', value: r => r.completed ? 'Completed' : 'Incomplete' },
                { direction: 'asc', key: 'time', basic: true, label: 'Time', value: r => r.seconds, format: r => r.seconds.toFixed(1) + ' s' },
                { direction: 'asc', key: 'samples', basic: true, label: 'Samples', value: r => r.samples.length + ' / 5' },
                { direction: 'desc', key: 'hull', basic: true, label: 'Hull', value: r => r.hull, format: r => r.hull + '%' },
                { direction: 'asc', key: 'selectedDate', basic: true, label: 'Selected date', value: r => r.selectedDate.slice(0, 10) },
                { direction: 'asc', key: 'lighting', basic: true, label: 'Lighting', value: r => r.lighting },
            ], name + ' · ' + labels[course], false, { initialSort: 'time', initialDirection: 'asc' }));
        }
        else {
            const count = titan ? 7 : 4, data = (titan ? (course === 'original' ? readTitanVeilRecords : course === 'inlets' ? readTitanInletsRecords : readTitanLanderRecords) : (course === 'original' ? readOriginalPhotoRecords : readEnceladusPhotoRecords))(store);
            bestLabel.textContent = 'Best landing score';
            bestValue.textContent = data.best ? data.best.score + ' / 100' : '—';
            bestMeta.textContent = data.best ? `${data.best.seconds.toFixed(1)} s · ${data.best.fuel.toFixed(1)}% fuel on this run` : 'No completed landing saved for this course.';
            counts.textContent = `Lifetime: ${data.completions} landings completed · ${data.attempts} attempts`;
            area.append(recordsTable([...data.runs].reverse().map(r => ({ ...r, status: r.completed ? 'finished' : 'failed' })), [
                { direction: 'asc', key: 'result', basic: true, label: 'Result', value: r => r.completed ? 'Landed' : 'Incomplete' },
                { direction: 'desc', key: 'score', basic: true, label: 'Score', value: r => r.score, format: r => r.score + ' / 100' },
                { direction: 'asc', key: 'time', basic: true, label: 'Time', value: r => r.seconds, format: r => r.seconds.toFixed(1) + ' s' },
                { direction: 'desc', key: 'samples', basic: true, label: titan ? 'Samples' : 'Photographs', value: r => r.samples.length + ' / ' + count },
                { direction: 'desc', key: 'fuel', basic: true, label: 'Fuel', value: r => r.fuel, format: r => r.fuel.toFixed(1) + '%' },
                { direction: 'desc', key: 'arrival', label: 'Landing', value: r => r.arrival, format: r => Math.round(r.arrival * 100) + '%' },
                { direction: 'asc', key: 'date', label: 'Selected date', value: r => r.selectedDate.slice(0, 10) },
            ], name + ' · ' + labels[course], true, { initialSort: 'score', initialDirection: 'desc', medal: r => r.completed }));
        }
        const history = document.createElement('details');
        history.className = 'rb-history';
        history.open = historyOpen;
        const summary = document.createElement('summary');
        summary.textContent = 'History & other records';
        const choices = document.createElement('nav');
        choices.className = 'rb-history-options';
        choices.setAttribute('aria-label', name + ' record courses');
        for (const next of ['current', 'inlets', 'original', 'expedition', 'original-expedition']) {
            if (!labels[next])
                continue;
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.rbCourse = next;
            button.textContent = next === 'current' ? labels[next] + ' · Current' : labels[next];
            if (next === course)
                button.setAttribute('aria-current', 'page');
            button.onclick = () => { course = next; render(true); };
            choices.append(button);
        }
        const other = document.createElement('button');
        other.type = 'button';
        other.dataset.rbMoon = titan ? 'enceladus' : 'titan';
        other.textContent = titan ? 'Enceladus records' : 'Titan records';
        other.onclick = () => { moon = titan ? 'enceladus' : 'titan'; course = 'current'; render(true); };
        const note = document.createElement('p');
        note.className = 'rb-history-note';
        note.textContent = 'Courses keep separate best results. Up to 50 recent attempts per course are shown; the saved best can be older. Clearing scores keeps lifetime counts.';
        history.append(summary, choices, other, note);
        dialog.replaceChildren(header, context, best, counts, area, history);
        if (navigated) {
            dialog.scrollTop = 0;
            h.focus({ preventScroll: true });
        }
    }
    dialog.onclose = () => { dialog.remove(); if (focus?.isConnected)
        focus.focus({ preventScroll: true }); };
    for (const type of ['keydown', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'])
        dialog.addEventListener(type, e => e.stopPropagation());
    render();
    document.body.append(dialog);
    dialog.showModal();
    dialog.querySelector('[data-rb-close]')?.focus({ preventScroll: true });
    return dialog;
}
return openSurveyRecords;
})(oe,se,$,O,E,D,Z)(...__astraArguments);}
function $(...__astraArguments){return ((readEnceladusLegacyProgress,readEnceladusProgress,readTitanLegacyProgress,readTitanProgress)=>{
function readSaturnExpeditionRecords(moon, original = false) {
    const reader = moon === 'titan' ? (original ? readTitanLegacyProgress : readTitanProgress) : (original ? readEnceladusLegacyProgress : readEnceladusProgress);
    return reader({ getItem: key => localStorage.getItem(key) });
}
return readSaturnExpeditionRecords;
})(H,W,fe,de)(...__astraArguments);}
//#endregion
export { T as inspectTitanLanderRecords, ve as openTitanRecords, E as readTitanLanderRecords, j as titanExplorerRecords };
