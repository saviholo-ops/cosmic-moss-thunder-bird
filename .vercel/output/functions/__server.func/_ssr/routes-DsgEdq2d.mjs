import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as Check, D as ArrowDown, E as ArrowUp, S as ChevronLeft, T as BicepsFlexed, _ as Footprints, b as Dumbbell, c as Share2, d as PersonStanding, f as PenLine, g as House, h as Lock, i as Trophy, l as Settings, m as Medal, n as Weight, o as Trash2, p as Moon, r as Truck, s as Sun, t as X, u as Scale, v as Flower2, w as CalendarDays, x as ChevronRight, y as Flame } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { a as ReferenceLine, i as Area, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as AreaChart } from "../_libs/recharts+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DsgEdq2d.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function kgSteps(start, end, step = 2.5) {
	const count = Math.round((end - start) / step);
	const steps = [];
	for (let i = 0; i <= count; i += 1) {
		const value = +(start + i * step).toFixed(1);
		const label = Number.isInteger(value) ? String(value) : value.toFixed(1);
		steps.push({
			value,
			label,
			detail: `${label} кг`,
			metric: "record"
		});
	}
	return steps;
}
function decadeRanks(start, end, names) {
	const first = Math.ceil(start / 10) * 10;
	const values = [];
	for (let value = first; value <= end; value += 10) values.push(value);
	if (values.length !== names.length) throw new Error(`Rank count mismatch: ${values.length} vs ${names.length}`);
	return values.map((value, index) => ({
		value,
		name: names[index]
	}));
}
var benchRanks = decadeRanks(40, 120, [
	"Новичок",
	"Жимовик",
	"Грудник",
	"Плиточник",
	"Силач",
	"Тяжёлый",
	"Сотка",
	"Монстр",
	"Король жима"
]);
var squatRanks = decadeRanks(50, 150, [
	"Присед",
	"База",
	"Квадры",
	"Глубина",
	"Станок",
	"Сотник",
	"Атлант",
	"Монолит",
	"Титан",
	"Разрушитель",
	"Король приседа"
]);
var deadRanks = decadeRanks(60, 180, [
	"Тяга",
	"Тягач",
	"Цепь",
	"Сталь",
	"Центурион",
	"Молот",
	"Зверь",
	"Гора",
	"Легенда",
	"Титан тяги",
	"Скала",
	"Гигант",
	"Король тяги"
]);
var LADDERS = [
	{
		id: "bench",
		name: "Жим лёжа",
		short: "Жим",
		kind: "record",
		unit: "kg",
		lead: "Нажми свой максимум. Всё, что легче, откроется само. Каждые 10 кг — звание к нику.",
		steps: kgSteps(40, 120),
		ranks: benchRanks
	},
	{
		id: "squat",
		name: "Присед",
		short: "Присед",
		kind: "record",
		unit: "kg",
		lead: "Нажми свой максимум. Всё, что легче, откроется само. Каждые 10 кг — звание к нику.",
		steps: kgSteps(50, 150),
		ranks: squatRanks
	},
	{
		id: "deadlift",
		name: "Становая тяга",
		short: "Тяга",
		kind: "record",
		unit: "kg",
		lead: "Нажми свой максимум. Всё, что легче, откроется само. Каждые 10 кг — звание к нику.",
		steps: kgSteps(60, 180),
		ranks: deadRanks
	},
	{
		id: "bicep",
		name: "Бицепс",
		short: "Бицепс",
		kind: "record",
		unit: "kg",
		lead: "Нажми свой максимум. Всё, что легче, откроется само. Каждые 10 кг — звание к нику.",
		steps: kgSteps(15, 65),
		ranks: [
			{
				value: 20,
				name: "Банки"
			},
			{
				value: 30,
				name: "Пик"
			},
			{
				value: 40,
				name: "Пушки"
			},
			{
				value: 50,
				name: "Горы"
			},
			{
				value: 60,
				name: "Король рук"
			},
			{
				value: 65,
				name: "Абсолют"
			}
		]
	},
	{
		id: "pullups",
		name: "Подтягивания",
		short: "Турник",
		kind: "record",
		unit: "label",
		lead: "Выбери свой уровень. Всё, что ниже, откроется само.",
		steps: [
			5,
			10,
			15,
			20
		].map((value) => ({
			value,
			label: `${value} раз`,
			detail: "Чистые повторения",
			metric: "record"
		})),
		ranks: [
			{
				value: 5,
				name: "Хват"
			},
			{
				value: 10,
				name: "Турник"
			},
			{
				value: 15,
				name: "Крылья"
			},
			{
				value: 20,
				name: "Мастер"
			}
		]
	},
	{
		id: "dips",
		name: "Брусья",
		short: "Брусья",
		kind: "record",
		unit: "label",
		lead: "Выбери свой уровень. Всё, что ниже, откроется само.",
		steps: [
			{
				value: 1,
				label: "15 раз",
				detail: "Своим весом"
			},
			{
				value: 2,
				label: "+10 кг",
				detail: "С отягощением"
			},
			{
				value: 3,
				label: "+20 кг",
				detail: "Тяжёлые брусья"
			},
			{
				value: 4,
				label: "+30 кг",
				detail: "Мощь трицепса"
			}
		].map((step) => ({
			...step,
			metric: "record"
		})),
		ranks: [
			{
				value: 1,
				name: "Брусья"
			},
			{
				value: 2,
				name: "С весом"
			},
			{
				value: 3,
				name: "Тяжёлые"
			},
			{
				value: 4,
				name: "Горилла"
			}
		]
	},
	{
		id: "ohp",
		name: "Жим стоя",
		short: "Жим стоя",
		kind: "record",
		unit: "kg",
		lead: "Выбери свой максимум. Всё, что легче, откроется само.",
		steps: [
			40,
			50,
			60
		].map((value) => ({
			value,
			label: `${value}`,
			detail: `${value} кг`,
			metric: "record"
		})),
		ranks: [
			{
				value: 40,
				name: "Плечи"
			},
			{
				value: 50,
				name: "Армеец"
			},
			{
				value: 60,
				name: "Пушки плеч"
			}
		]
	},
	{
		id: "tonnage",
		name: "Тоннаж",
		short: "Тоннаж",
		kind: "record",
		unit: "label",
		lead: "Отметь лучший тоннаж за одну тренировку. Меньшие пороги откроются тоже.",
		steps: [
			{
				value: 3,
				label: "3 тонны",
				detail: "За тренировку"
			},
			{
				value: 5,
				label: "5 тонн",
				detail: "За тренировку"
			},
			{
				value: 10,
				label: "10 тонн",
				detail: "За тренировку"
			}
		].map((step) => ({
			...step,
			metric: "record"
		})),
		ranks: [
			{
				value: 3,
				name: "Тонна"
			},
			{
				value: 5,
				name: "Грузовик"
			},
			{
				value: 10,
				name: "Ракета"
			}
		]
	},
	{
		id: "streak",
		name: "Стрики",
		short: "Стрик",
		kind: "auto",
		unit: "label",
		lead: "Считаются сами — по серии дней и числу тренировок. Звание можно надеть на ник.",
		steps: [
			{
				value: 1,
				label: "Первый подход",
				detail: "1 тренировка",
				metric: "workouts"
			},
			{
				value: 3,
				label: "Ритм 3 дня",
				detail: "Лучшая серия 3 дня",
				metric: "streak"
			},
			{
				value: 7,
				label: "Неделя железа",
				detail: "Лучшая серия 7 дней",
				metric: "streak"
			},
			{
				value: 14,
				label: "Две недели",
				detail: "Лучшая серия 14 дней",
				metric: "streak"
			},
			{
				value: 30,
				label: "Месяц силы",
				detail: "Лучшая серия 30 дней",
				metric: "streak"
			},
			{
				value: 50,
				label: "50 тренировок",
				detail: "Всего 50 занятий",
				metric: "workouts"
			},
			{
				value: 60,
				label: "Машина",
				detail: "Лучшая серия 60 дней",
				metric: "streak"
			},
			{
				value: 100,
				label: "Сотня дней",
				detail: "Лучшая серия 100 дней",
				metric: "streak"
			},
			{
				value: 180,
				label: "Полгода",
				detail: "Лучшая серия 180 дней",
				metric: "streak"
			},
			{
				value: 365,
				label: "Год титана",
				detail: "Лучшая серия 365 дней",
				metric: "streak"
			}
		],
		ranks: [
			{
				value: 7,
				name: "В ритме"
			},
			{
				value: 30,
				name: "Железный"
			},
			{
				value: 100,
				name: "Сотня"
			},
			{
				value: 365,
				name: "Год титана"
			}
		]
	}
];
function titleId(category, value) {
	return `${category}:${value}`;
}
function allTitles() {
	return LADDERS.flatMap((ladder) => ladder.ranks.map((rank) => ({
		id: titleId(ladder.id, rank.value),
		category: ladder.id,
		value: rank.value,
		name: rank.name,
		categoryName: ladder.name,
		short: ladder.short
	})));
}
function ladderById(id) {
	const ladder = LADDERS.find((item) => item.id === id);
	if (!ladder) throw new Error(`Unknown ladder ${id}`);
	return ladder;
}
function titleById(id) {
	if (!id) return void 0;
	return allTitles().find((title) => title.id === id);
}
function bandsFor(ladder) {
	if (ladder.unit !== "kg" || ladder.steps.length <= 8) return [{
		rank: null,
		steps: ladder.steps
	}];
	const ranks = [...ladder.ranks].sort((a, b) => a.value - b.value);
	const bands = [];
	const first = ranks[0]?.value ?? 1e400;
	const before = ladder.steps.filter((step) => step.value < first);
	if (before.length) bands.push({
		rank: null,
		steps: before
	});
	ranks.forEach((rank, index) => {
		const next = ranks[index + 1]?.value ?? 1e400;
		const steps = ladder.steps.filter((step) => step.value >= rank.value && step.value < next);
		if (steps.length) bands.push({
			rank,
			steps
		});
	});
	return bands;
}
function formatKg(value) {
	return Number.isInteger(value) ? String(value) : value.toFixed(1);
}
var MONTHS = [
	"январь",
	"февраль",
	"март",
	"апрель",
	"май",
	"июнь",
	"июль",
	"август",
	"сентябрь",
	"октябрь",
	"ноябрь",
	"декабрь"
];
var MONTHS_GEN = [
	"января",
	"февраля",
	"марта",
	"апреля",
	"мая",
	"июня",
	"июля",
	"августа",
	"сентября",
	"октября",
	"ноября",
	"декабря"
];
var MONTHS_SHORT = [
	"янв",
	"фев",
	"мар",
	"апр",
	"мая",
	"июн",
	"июл",
	"авг",
	"сен",
	"окт",
	"ноя",
	"дек"
];
var WEEKDAYS = [
	"Пн",
	"Вт",
	"Ср",
	"Чт",
	"Пт",
	"Сб",
	"Вс"
];
function formatISODate(date) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function parseISODate(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(y, (m ?? 1) - 1, d ?? 1);
}
function todayISO(now = /* @__PURE__ */ new Date()) {
	return formatISODate(now);
}
function addDays(iso, days) {
	const date = parseISODate(iso);
	date.setDate(date.getDate() + days);
	return formatISODate(date);
}
function monthTitle(year, month) {
	return `${MONTHS[month]} ${year}`;
}
function readableDate(iso) {
	const date = parseISODate(iso);
	return `${date.getDate()} ${MONTHS_GEN[date.getMonth()]} ${date.getFullYear()}`;
}
function shortDate(iso) {
	const date = parseISODate(iso);
	return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}
function calendarYears(now = /* @__PURE__ */ new Date()) {
	const start = now.getFullYear();
	const end = Math.max(2030, start);
	const years = [];
	for (let year = start; year <= end; year += 1) years.push(year);
	return years;
}
var defaultPersisted = () => ({
	theme: "ink",
	userName: "Атлет",
	equippedTitleId: null,
	startWeight: null,
	goalWeight: null,
	heightCm: null,
	workouts: {},
	weights: [],
	bestStreak: 0,
	records: {},
	recordDates: {}
});
function analyzeWorkouts(workouts, storedBest, now = /* @__PURE__ */ new Date()) {
	const today = todayISO(now);
	const dates = Object.keys(workouts).filter((date) => date <= today).sort();
	let maxStreak = dates.length > 0 ? 1 : 0;
	let run = dates.length > 0 ? 1 : 0;
	for (let i = 1; i < dates.length; i += 1) {
		const prev = parseISODate(dates[i - 1]);
		const curr = parseISODate(dates[i]);
		const diff = Math.round((curr.getTime() - prev.getTime()) / 864e5);
		if (diff === 1) {
			run += 1;
			if (run > maxStreak) maxStreak = run;
		} else if (diff > 1) run = 1;
	}
	const yesterday = new Date(now);
	yesterday.setDate(yesterday.getDate() - 1);
	const yesterdayISO = formatISODate(yesterday);
	let current = 0;
	const cursor = workouts[today] ? parseISODate(today) : workouts[yesterdayISO] ? parseISODate(yesterdayISO) : null;
	while (cursor) {
		if (!workouts[formatISODate(cursor)]) break;
		current += 1;
		cursor.setDate(cursor.getDate() - 1);
	}
	return {
		current,
		best: Math.max(storedBest || 0, maxStreak, current),
		total: dates.length,
		today
	};
}
function stepMet(step, ladder, data, stats) {
	if (step.metric === "streak") return stats.best >= step.value;
	if (step.metric === "workouts") return stats.total >= step.value;
	const record = data.records[ladder.id];
	return record != null && record + .001 >= step.value;
}
function ladderProgress(ladder, data, stats) {
	return {
		done: ladder.steps.filter((step) => stepMet(step, ladder, data, stats)).length,
		total: ladder.steps.length
	};
}
function overallProgress(data, stats) {
	let done = 0;
	let total = 0;
	for (const ladder of [
		"bench",
		"squat",
		"deadlift",
		"bicep",
		"pullups",
		"dips",
		"ohp",
		"tonnage",
		"streak"
	]) {
		const progress = ladderProgress(ladderById(ladder), data, stats);
		done += progress.done;
		total += progress.total;
	}
	return {
		done,
		total
	};
}
function rankMet(ladder, rankValue, data, stats) {
	if (ladder.kind === "auto") return stats.best >= rankValue;
	const record = data.records[ladder.id];
	return record != null && record + .001 >= rankValue;
}
function unlockedTitles(data, stats) {
	return allTitles().filter((title) => rankMet(ladderById(title.category), title.value, data, stats));
}
function isTitleUnlocked(id, data, stats) {
	return unlockedTitles(data, stats).some((title) => title.id === id);
}
function highestNewTitle(category, previous, next) {
	const gained = ladderById(category).ranks.filter((rank) => next + .001 >= rank.value && (previous == null || previous + .001 < rank.value));
	const top = gained[gained.length - 1];
	if (!top) return void 0;
	return allTitles().find((title) => title.id === titleId(category, top.value));
}
function bmi(weight, heightCm) {
	const meters = heightCm / 100;
	return weight / (meters * meters);
}
function bmiLabel(value) {
	if (value < 18.5) return "ниже ориентира";
	if (value < 25) return "в ориентире";
	if (value < 30) return "выше ориентира";
	return "высокий";
}
function goalProgress(start, current, goal) {
	if (start === goal) return null;
	const toward = goal > start && current >= start || goal < start && current <= start;
	const total = Math.abs(goal - start);
	const achieved = Math.abs(current - start);
	return {
		pct: toward ? Math.max(0, Math.min(100, Math.round(achieved / total * 100))) : 0,
		left: Math.abs(current - goal)
	};
}
function asNumber(value) {
	return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function migrateLegacy(raw) {
	if (!raw || typeof raw !== "object") return null;
	const old = raw;
	const base = defaultPersisted();
	base.theme = old.theme === "frost" ? "frost" : "ink";
	base.userName = typeof old.userName === "string" && old.userName.trim() ? old.userName.trim() : "Атлет";
	base.startWeight = asNumber(old.startWeight);
	base.goalWeight = asNumber(old.goalWeight);
	base.heightCm = asNumber(old.heightCm);
	base.bestStreak = asNumber(old.bestStreak) ?? 0;
	if (old.workouts && typeof old.workouts === "object") for (const [date, value] of Object.entries(old.workouts)) {
		if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !value || typeof value !== "object") continue;
		const workout = value;
		const blob = `${workout.type ?? ""} ${workout.emoji ?? ""}`;
		const activity = blob.includes("Кардио") || blob.includes("🏃") ? "cardio" : blob.includes("Домаш") || blob.includes("💪") ? "home" : blob.includes("Йога") || blob.includes("Растяж") || blob.includes("🧘") ? "mobility" : "gym";
		base.workouts[date] = {
			activity,
			note: typeof workout.note === "string" ? workout.note : ""
		};
	}
	if (Array.isArray(old.weights)) base.weights = old.weights.map((item) => {
		if (!item || typeof item !== "object") return null;
		const entry = item;
		if (!entry.date || typeof entry.weight !== "number") return null;
		return {
			date: entry.date,
			weight: entry.weight
		};
	}).filter((item) => item != null).sort((a, b) => a.date.localeCompare(b.date));
	const manual = old.manualAchievements && typeof old.manualAchievements === "object" ? old.manualAchievements : {};
	const maxPrefixed = (prefix) => {
		let max = -1;
		for (const key of Object.keys(manual)) {
			if (!key.startsWith(prefix)) continue;
			const value = Number(key.slice(prefix.length).replace("_", "."));
			if (!Number.isNaN(value) && value > max) max = value;
		}
		return max >= 0 ? max : void 0;
	};
	const bench = maxPrefixed("bench_");
	const squat = maxPrefixed("squat_");
	const deadlift = maxPrefixed("deadlift_");
	const bicep = maxPrefixed("bicep_");
	const pullups = maxPrefixed("pullups_");
	const ohp = maxPrefixed("ohp_");
	if (bench) base.records.bench = bench;
	if (squat) base.records.squat = squat;
	if (deadlift) base.records.deadlift = deadlift;
	if (bicep) base.records.bicep = bicep;
	if (pullups) base.records.pullups = pullups;
	if (ohp) base.records.ohp = ohp;
	let dips = 0;
	if (manual.dips_15) dips = 1;
	if (manual.dips_plus10) dips = 2;
	if (manual.dips_plus20) dips = 3;
	if (manual.dips_plus30) dips = 4;
	if (dips) base.records.dips = dips;
	let tonnage = 0;
	if (manual.tonnage_3t) tonnage = 3;
	if (manual.tonnage_5t) tonnage = 5;
	if (manual.tonnage_10t) tonnage = 10;
	if (tonnage) base.records.tonnage = tonnage;
	base.bestStreak = analyzeWorkouts(base.workouts, base.bestStreak).best;
	return base;
}
function sanitize(raw) {
	if (!raw || typeof raw !== "object") return null;
	const data = raw;
	if (!data.workouts || typeof data.workouts !== "object" || !data.records) return null;
	return {
		...defaultPersisted(),
		...data,
		theme: data.theme === "frost" ? "frost" : "ink",
		userName: typeof data.userName === "string" && data.userName.trim() ? data.userName.trim() : "Атлет",
		equippedTitleId: typeof data.equippedTitleId === "string" ? data.equippedTitleId : null,
		workouts: data.workouts ?? {},
		weights: Array.isArray(data.weights) ? data.weights : [],
		records: data.records ?? {},
		recordDates: data.recordDates ?? {},
		bestStreak: typeof data.bestStreak === "number" ? data.bestStreak : 0
	};
}
var STORAGE_KEY = "getbigger-v1";
var LEGACY_KEY = "getbigger_glass_v1";
function readPersisted() {
	if (typeof localStorage === "undefined") return defaultPersisted();
	try {
		const current = localStorage.getItem(STORAGE_KEY);
		if (current) {
			const parsed = sanitize(JSON.parse(current));
			if (parsed) {
				parsed.bestStreak = analyzeWorkouts(parsed.workouts, parsed.bestStreak).best;
				return parsed;
			}
		}
	} catch {}
	try {
		const legacy = localStorage.getItem(LEGACY_KEY);
		if (legacy) {
			const migrated = migrateLegacy(JSON.parse(legacy));
			if (migrated) return migrated;
		}
	} catch {}
	return defaultPersisted();
}
function writePersisted(data) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function shareReport(data, stats) {
	const title = allTitles().find((item) => item.id === data.equippedTitleId);
	const lines = [`${title ? `${data.userName} · ${title.name}` : data.userName} — GetBigger`, `Стрик: ${stats.current} дн. · Рекорд серии: ${stats.best} · Тренировок: ${stats.total}`];
	const prs = [
		"bench",
		"squat",
		"deadlift",
		"bicep"
	].map((id) => {
		const value = data.records[id];
		if (value == null) return null;
		return `${ladderById(id).short} ${Number.isInteger(value) ? value : value.toFixed(1)}`;
	}).filter((item) => Boolean(item));
	if (prs.length) lines.push(prs.join(" · "));
	const latest = data.weights[data.weights.length - 1];
	if (latest) lines.push(`Вес: ${latest.weight.toFixed(1)} кг`);
	return lines.join("\n");
}
var toastTimer = 0;
var resetTimer = 0;
function persistedSlice(state) {
	return {
		theme: state.theme,
		userName: state.userName,
		equippedTitleId: state.equippedTitleId,
		startWeight: state.startWeight,
		goalWeight: state.goalWeight,
		heightCm: state.heightCm,
		workouts: state.workouts,
		weights: state.weights,
		bestStreak: state.bestStreak,
		records: state.records,
		recordDates: state.recordDates
	};
}
var useTracker = create((set, get) => ({
	...defaultPersisted(),
	hydrated: false,
	view: { screen: "home" },
	toast: null,
	day: null,
	profileOpen: false,
	resetArmed: false,
	hydrate: () => {
		const data = readPersisted();
		set({
			...data,
			hydrated: true
		});
		writePersisted(data);
	},
	setView: (view) => set({ view }),
	showToast: (text) => {
		window.clearTimeout(toastTimer);
		set({ toast: text });
		toastTimer = window.setTimeout(() => set({ toast: null }), 2800);
	},
	setTheme: (theme) => {
		set({ theme });
		writePersisted(persistedSlice(get()));
		document.documentElement.dataset.theme = theme;
		const meta = document.querySelector("meta[name='theme-color']");
		if (meta) meta.setAttribute("content", theme === "frost" ? "#e4edf7" : "#070a10");
	},
	toggleTheme: () => {
		get().setTheme(get().theme === "frost" ? "ink" : "frost");
	},
	openDay: (date) => set({
		day: date,
		profileOpen: false
	}),
	closeDay: () => set({ day: null }),
	setProfileOpen: (open) => set({
		profileOpen: open,
		day: open ? null : get().day,
		resetArmed: false
	}),
	saveProfile: (patch) => {
		set({
			userName: patch.userName.trim() || "Атлет",
			startWeight: patch.startWeight,
			goalWeight: patch.goalWeight,
			heightCm: patch.heightCm,
			profileOpen: false
		});
		writePersisted(persistedSlice(get()));
		get().showToast("Профиль сохранён");
	},
	equipTitle: (id) => {
		if (id) {
			const stats = analyzeWorkouts(get().workouts, get().bestStreak);
			if (!isTitleUnlocked(id, persistedSlice(get()), stats)) return;
		}
		set({ equippedTitleId: id });
		writePersisted(persistedSlice(get()));
		get().showToast(id ? "Звание на нике" : "Звание снято");
	},
	upsertWorkout: (date, workout) => {
		const workouts = {
			...get().workouts,
			[date]: workout
		};
		set({
			workouts,
			bestStreak: analyzeWorkouts(workouts, get().bestStreak).best
		});
		writePersisted(persistedSlice(get()));
	},
	removeWorkout: (date) => {
		const workouts = { ...get().workouts };
		delete workouts[date];
		set({
			workouts,
			bestStreak: analyzeWorkouts(workouts, get().bestStreak).best
		});
		writePersisted(persistedSlice(get()));
	},
	addWeight: (weight) => {
		const date = todayISO();
		const weights = get().weights.filter((item) => item.date !== date);
		weights.push({
			date,
			weight
		});
		weights.sort((a, b) => a.date.localeCompare(b.date));
		set({
			weights,
			startWeight: get().startWeight ?? weights[0]?.weight ?? null
		});
		writePersisted(persistedSlice(get()));
		get().showToast(`Вес ${weight.toFixed(1)} кг записан`);
	},
	removeWeight: (date) => {
		set({ weights: get().weights.filter((item) => item.date !== date) });
		writePersisted(persistedSlice(get()));
	},
	setRecord: (category, value) => {
		const previous = get().records[category];
		if (previous != null && Math.abs(previous - value) < .001) return null;
		const rising = previous == null || value > previous;
		const title = rising ? highestNewTitle(category, previous, value) : void 0;
		const equipped = get().equippedTitleId;
		let equippedTitleId = equipped;
		if (equipped?.startsWith(`${category}:`)) {
			const equippedValue = Number(equipped.split(":")[1]);
			if (value + .001 < equippedValue) equippedTitleId = null;
		}
		set({
			records: {
				...get().records,
				[category]: value
			},
			recordDates: {
				...get().recordDates,
				[category]: todayISO()
			},
			equippedTitleId
		});
		writePersisted(persistedSlice(get()));
		const ladder = ladderById(category);
		const step = ladder.steps.find((item) => item.value === value);
		const label = ladder.unit === "kg" ? `${Number.isInteger(value) ? value : value.toFixed(1)} кг` : step?.label ?? String(value);
		get().showToast(rising ? title ? `Открыто до ${label}. Звание «${title.name}» можно надеть` : `Рекорд ${label}. Всё легче уже открыто` : `Рекорд снижен до ${label}`);
		return title?.name ?? null;
	},
	clearRecord: (category) => {
		const records = { ...get().records };
		delete records[category];
		const recordDates = { ...get().recordDates };
		delete recordDates[category];
		const equipped = get().equippedTitleId;
		set({
			records,
			recordDates,
			equippedTitleId: equipped?.startsWith(`${category}:`) ? null : equipped
		});
		writePersisted(persistedSlice(get()));
		get().showToast("Рекорд снят");
	},
	armReset: () => {
		window.clearTimeout(resetTimer);
		set({ resetArmed: true });
		resetTimer = window.setTimeout(() => set({ resetArmed: false }), 4e3);
	},
	resetAll: () => {
		const theme = get().theme;
		const data = {
			...defaultPersisted(),
			theme
		};
		set({
			...data,
			hydrated: true,
			view: { screen: "home" },
			profileOpen: false,
			day: null,
			resetArmed: false
		});
		writePersisted(data);
		get().showToast("Прогресс сброшен");
	}
}));
var activityIcon = {
	gym: Dumbbell,
	cardio: Footprints,
	home: House,
	mobility: Flower2
};
var categoryIcon = {
	bench: Dumbbell,
	squat: PersonStanding,
	deadlift: Weight,
	bicep: BicepsFlexed,
	pullups: ArrowUp,
	dips: ArrowDown,
	ohp: Medal,
	tonnage: Truck,
	streak: Flame
};
function AchievementsView() {
	const workouts = useTracker((s) => s.workouts);
	const bestStreak = useTracker((s) => s.bestStreak);
	const records = useTracker((s) => s.records);
	const setView = useTracker((s) => s.setView);
	const data = useTracker((s) => s);
	const stats = analyzeWorkouts(workouts, bestStreak);
	const total = overallProgress(data, stats);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "glass rounded-3xl p-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-3 pt-3 pb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-semibold tracking-tight",
				children: "Достижения"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Выбери упражнение и отметь свой рекорд. Открыто ",
					total.done,
					" из ",
					total.total,
					"."
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-2",
			children: LADDERS.map((ladder) => {
				const Icon = categoryIcon[ladder.id];
				const progress = ladderProgress(ladder, data, stats);
				const pct = progress.total ? Math.round(progress.done / progress.total * 100) : 0;
				const record = records[ladder.id];
				const subtitle = ladder.kind === "auto" ? `Серия ${stats.current} · рекорд ${stats.best}` : record == null ? "Рекорд не выбран" : ladder.unit === "kg" ? `Рекорд ${formatKg(record)} кг` : `Уровень: ${ladder.steps.find((step) => step.value === record)?.label ?? formatKg(record)}`;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setView({
						screen: "record",
						category: ladder.id
					}),
					className: "press island flex w-full items-center gap-3 rounded-2xl p-3 text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: ladder.kind === "auto" ? "icon-tile icon-tile-gold" : "icon-tile",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-5",
								strokeWidth: 1.75
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-baseline justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: ladder.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-sm font-semibold text-ice tabular-nums",
										children: [
											progress.done,
											"/",
											progress.total
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block truncate text-sm text-muted",
									children: subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bar mt-2 block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${pct}%` } })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 shrink-0 text-faint" })
					]
				}, ladder.id);
			})
		})]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function CalendarView() {
	const today = todayISO();
	const currentYear = Number(today.slice(0, 4));
	const currentMonth = Number(today.slice(5, 7)) - 1;
	const years = calendarYears(new Date(currentYear, currentMonth, 1));
	const [year, setYear] = (0, import_react.useState)(currentYear);
	const workouts = useTracker((s) => s.workouts);
	const openDay = useTracker((s) => s.openDay);
	const scrolled = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (scrolled.current || year !== currentYear) return;
		scrolled.current = true;
		document.getElementById("month-now")?.scrollIntoView({ block: "center" });
	}, [currentYear, year]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "glass rounded-3xl p-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 px-3 pt-3 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-semibold tracking-tight",
					children: "Календарь"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Планы и тренировки до 2030. Нажми день."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setYear(currentYear);
						requestAnimationFrame(() => document.getElementById("month-now")?.scrollIntoView({
							block: "center",
							behavior: "smooth"
						}));
					},
					className: "press island h-11 rounded-2xl px-4 text-sm font-semibold",
					children: "Сегодня"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto px-2 pb-2",
				children: years.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setYear(item),
					className: cn("press h-10 shrink-0 rounded-xl px-4 font-display text-sm font-semibold tabular-nums", item === year ? "step-open" : "island text-muted"),
					children: item
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 md:grid-cols-2 xl:grid-cols-3",
				children: Array.from({ length: 12 }, (_, month) => {
					const current = year === currentYear && month === currentMonth;
					const lead = (new Date(year, month, 1).getDay() + 6) % 7;
					const days = new Date(year, month + 1, 0).getDate();
					const cells = [...Array.from({ length: lead }, () => null), ...Array.from({ length: days }, (_, index) => {
						const day = index + 1;
						return {
							day,
							iso: formatISODate(new Date(year, month, day))
						};
					})];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						id: current ? "month-now" : void 0,
						className: cn("island rounded-2xl p-3", current && "ring-2 ring-ice"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold capitalize",
									children: monthTitle(year, month)
								}), current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-ice",
									children: "сейчас"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-7 gap-1 text-center text-xs text-faint",
								children: WEEKDAYS.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: day }, day))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 grid grid-cols-7 gap-1",
								children: cells.map((cell, index) => {
									if (!cell) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}, `e-${index}`);
									const workout = workouts[cell.iso];
									const Icon = workout ? activityIcon[workout.activity] : null;
									const future = cell.iso > today;
									const isToday = cell.iso === today;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openDay(cell.iso),
										className: cn("press relative flex aspect-square flex-col items-center justify-center rounded-lg text-xs font-semibold tabular-nums", workout && !future && "step-open", workout && future && "island text-ice", !workout && future && "text-faint", !workout && !future && "text-muted", isToday && "ring-2 ring-gold"),
										children: [cell.day, Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-3" })]
									}, cell.iso);
								})
							})
						]
					}, month);
				})
			})
		]
	});
}
var ACTIVITIES$1 = [
	{
		id: "gym",
		label: "Зал"
	},
	{
		id: "cardio",
		label: "Кардио"
	},
	{
		id: "home",
		label: "Дома"
	},
	{
		id: "mobility",
		label: "Йога"
	}
];
function HomeView() {
	const hydrated = useTracker((s) => s.hydrated);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkin, {}, hydrated ? "ready" : "boot");
}
function Checkin() {
	const today = todayISO();
	const workouts = useTracker((s) => s.workouts);
	const bestStreak = useTracker((s) => s.bestStreak);
	const upsert = useTracker((s) => s.upsertWorkout);
	const remove = useTracker((s) => s.removeWorkout);
	const openDay = useTracker((s) => s.openDay);
	const showToast = useTracker((s) => s.showToast);
	const existing = workouts[today];
	const stats = analyzeWorkouts(workouts, bestStreak);
	const [activity, setActivity] = (0, import_react.useState)(existing?.activity ?? "gym");
	const [note, setNote] = (0, import_react.useState)(existing?.note ?? "");
	const dirty = Boolean(existing && (existing.activity !== activity || existing.note !== note.trim()));
	const monday = (() => {
		const now = parseISODate(today);
		const diff = now.getDay() === 0 ? -6 : 1 - now.getDay();
		now.setDate(now.getDate() + diff);
		return formatISODate(now);
	})();
	function commit(nextNote = note) {
		upsert(today, {
			activity,
			note: nextNote.trim()
		});
		burst();
		showToast(existing ? "Отметка обновлена" : `Засчитано: ${ACTIVITIES$1.find((item) => item.id === activity)?.label}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "glass rounded-3xl p-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-3 pt-3 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-ice",
					children: "Сегодня"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: shortDate(today)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "island rounded-2xl p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold tracking-tight",
						children: "Отметь тренировку"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: existing && !dirty ? "День закрыт. Завтра серия не должна оборваться." : stats.current === 0 ? "Один заход — и серия началась." : `Серия ${stats.current} дн. Закрой и этот.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid grid-cols-4 gap-2",
						children: ACTIVITIES$1.map((item) => {
							const Icon = activityIcon[item.id];
							const active = activity === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": active,
								onClick: () => setActivity(item.id),
								className: cn("press flex h-16 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold", active ? "step-open" : "island text-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-5",
									strokeWidth: 1.75
								}), item.label]
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Заметка"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "relative block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: note,
								maxLength: 80,
								onChange: (event) => setNote(event.target.value),
								placeholder: "Жим 100, спина, 5 км…",
								className: "field pl-10"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid gap-2",
						children: !existing || dirty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => commit(),
							className: "press btn-ice h-14 rounded-2xl text-base font-semibold",
							children: existing ? "Обновить отметку" : "Я потренировался"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "island flex items-center justify-between gap-3 rounded-2xl px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5 text-ice" }), "Закрыто"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									remove(today);
									showToast("Отметка снята");
								},
								className: "press text-sm font-semibold text-muted",
								children: "Снять"
							})]
						})
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "glass grid gap-2 rounded-3xl p-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						value: stats.current,
						label: "Стрик",
						hint: "дней подряд",
						hot: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						value: stats.best,
						label: "Рекорд",
						hint: "лучшая серия"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						value: stats.total,
						label: "Всего",
						hint: "тренировок"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "island rounded-2xl p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: "Эта неделя"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "нажми день"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-7 gap-1.5",
					children: WEEKDAYS.map((name, index) => {
						const date = addDays(monday, index);
						const workout = workouts[date];
						const Icon = workout ? activityIcon[workout.activity] : null;
						const isToday = date === today;
						const future = date > today;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openDay(date),
							className: cn("press flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border border-transparent px-0.5 py-1.5", workout && !future && "step-open", workout && future && "island text-ice", !workout && "island text-muted", isToday && "ring-2 ring-ice"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium",
									children: name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-sm font-semibold tabular-nums",
									children: parseISODate(date).getDate()
								}),
								Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-3.5",
									strokeWidth: 2
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-3.5" })
							]
						}, date);
					})
				})]
			})]
		})]
	});
}
function Stat({ value, label, hint, hot = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "island rounded-2xl px-2 py-3 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("font-display text-3xl font-semibold tabular-nums", hot ? "text-ice" : "text-fg"),
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm font-semibold",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs text-muted",
				children: hint
			})
		]
	});
}
function burst() {
	if (typeof window === "undefined") return;
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	const canvas = document.createElement("canvas");
	canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:80";
	document.body.appendChild(canvas);
	const ctx = canvas.getContext("2d");
	if (!ctx) {
		canvas.remove();
		return;
	}
	const dpr = window.devicePixelRatio || 1;
	canvas.width = window.innerWidth * dpr;
	canvas.height = window.innerHeight * dpr;
	ctx.scale(dpr, dpr);
	const colors = [
		"#7eebf5",
		"#e8b86d",
		"#f4f7fb",
		"#06b6d4"
	];
	const parts = Array.from({ length: 64 }, () => ({
		x: window.innerWidth / 2,
		y: window.innerHeight * .42,
		vx: (Math.random() - .5) * 13,
		vy: -Math.random() * 11 - 3,
		s: Math.random() * 5 + 3,
		c: colors[Math.floor(Math.random() * colors.length)] ?? "#7eebf5",
		a: 1
	}));
	let frame = 0;
	const tick = () => {
		ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
		for (const part of parts) {
			part.vy += .28;
			part.x += part.vx;
			part.y += part.vy;
			part.a -= .014;
			ctx.globalAlpha = Math.max(0, part.a);
			ctx.fillStyle = part.c;
			ctx.fillRect(part.x, part.y, part.s, part.s * .62);
		}
		frame += 1;
		if (frame < 78) requestAnimationFrame(tick);
		else canvas.remove();
	};
	tick();
}
var ACTIVITIES = [
	{
		id: "gym",
		label: "Зал"
	},
	{
		id: "cardio",
		label: "Кардио"
	},
	{
		id: "home",
		label: "Дома"
	},
	{
		id: "mobility",
		label: "Йога"
	}
];
function DayDialog() {
	const day = useTracker((s) => s.day);
	const workouts = useTracker((s) => s.workouts);
	const closeDay = useTracker((s) => s.closeDay);
	const upsert = useTracker((s) => s.upsertWorkout);
	const remove = useTracker((s) => s.removeWorkout);
	const showToast = useTracker((s) => s.showToast);
	const existing = day ? workouts[day] : void 0;
	const [activity, setActivity] = (0, import_react.useState)(existing?.activity ?? "gym");
	const [note, setNote] = (0, import_react.useState)(existing?.note ?? "");
	(0, import_react.useEffect)(() => {
		if (!day) return;
		const workout = useTracker.getState().workouts[day];
		setActivity(workout?.activity ?? "gym");
		setNote(workout?.note ?? "");
	}, [day]);
	const future = day ? day > todayISO() : false;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: Boolean(day),
		onOpenChange: (open) => !open && closeDay(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "glass sheet p-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 px-3 pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-display text-xl font-semibold",
						children: day ? readableDate(day) : "День"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-sm text-muted",
						children: future ? "План на этот день" : "Тренировка за этот день"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
						className: "press island grid size-11 place-items-center rounded-2xl",
						"aria-label": "Закрыть",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-2 p-3",
					children: ACTIVITIES.map((item) => {
						const Icon = activityIcon[item.id];
						const active = activity === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActivity(item.id),
							className: cn("press flex h-16 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold", active ? "step-open" : "island text-muted"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }), item.label]
						}, item.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-sm font-semibold",
						htmlFor: "day-note",
						children: "Заметка"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "day-note",
						value: note,
						maxLength: 80,
						onChange: (event) => setNote(event.target.value),
						placeholder: "Грудь и трицепс, легко",
						className: "field mt-2"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "press btn-ice h-12 flex-1 rounded-2xl font-semibold",
						onClick: () => {
							if (!day) return;
							upsert(day, {
								activity,
								note: note.trim()
							});
							closeDay();
							showToast(future ? "План сохранён" : "День сохранён");
						},
						children: "Сохранить"
					}), existing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "press island h-12 rounded-2xl px-4 font-semibold",
						onClick: () => {
							if (!day) return;
							remove(day);
							closeDay();
							showToast("Запись удалена");
						},
						children: "Удалить"
					})]
				})
			]
		})] })
	});
}
function ProfileDialog() {
	const open = useTracker((s) => s.profileOpen);
	const setOpen = useTracker((s) => s.setProfileOpen);
	const userName = useTracker((s) => s.userName);
	const startWeight = useTracker((s) => s.startWeight);
	const goalWeight = useTracker((s) => s.goalWeight);
	const heightCm = useTracker((s) => s.heightCm);
	const equipped = useTracker((s) => s.equippedTitleId);
	const workouts = useTracker((s) => s.workouts);
	const bestStreak = useTracker((s) => s.bestStreak);
	const saveProfile = useTracker((s) => s.saveProfile);
	const equipTitle = useTracker((s) => s.equipTitle);
	const resetArmed = useTracker((s) => s.resetArmed);
	const armReset = useTracker((s) => s.armReset);
	const resetAll = useTracker((s) => s.resetAll);
	const [name, setName] = (0, import_react.useState)(userName);
	const [start, setStart] = (0, import_react.useState)(startWeight?.toString() ?? "");
	const [goal, setGoal] = (0, import_react.useState)(goalWeight?.toString() ?? "");
	const [height, setHeight] = (0, import_react.useState)(heightCm?.toString() ?? "");
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const state = useTracker.getState();
		setName(state.userName);
		setStart(state.startWeight?.toString() ?? "");
		setGoal(state.goalWeight?.toString() ?? "");
		setHeight(state.heightCm?.toString() ?? "");
	}, [open]);
	const stats = analyzeWorkouts(workouts, bestStreak);
	const data = useTracker.getState();
	const owned = open ? unlockedTitles(data, stats) : [];
	const titles = allTitles();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "glass sheet p-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 px-3 pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-display text-xl font-semibold",
						children: "Профиль"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-sm text-muted",
						children: "Ник, цель и звание рядом с именем."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
						className: "press island grid size-11 place-items-center rounded-2xl",
						"aria-label": "Закрыть",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "grid gap-3 p-3",
					onSubmit: (event) => {
						event.preventDefault();
						const startValue = Number(start.replace(",", "."));
						const goalValue = Number(goal.replace(",", "."));
						const heightValue = Number(height);
						saveProfile({
							userName: name,
							startWeight: start.trim() && Number.isFinite(startValue) ? startValue : null,
							goalWeight: goal.trim() && Number.isFinite(goalValue) ? goalValue : null,
							heightCm: height.trim() && Number.isFinite(heightValue) ? heightValue : null
						});
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm font-semibold",
							children: ["Имя", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: name,
								onChange: (event) => setName(event.target.value),
								maxLength: 24,
								className: "field font-normal"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-1 text-xs font-semibold text-muted",
									children: ["Старт, кг", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: start,
										inputMode: "decimal",
										onChange: (event) => setStart(event.target.value),
										className: "field font-display tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-1 text-xs font-semibold text-muted",
									children: ["Цель, кг", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: goal,
										inputMode: "decimal",
										onChange: (event) => setGoal(event.target.value),
										className: "field font-display tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-1 text-xs font-semibold text-muted",
									children: ["Рост, см", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: height,
										inputMode: "numeric",
										onChange: (event) => setHeight(event.target.value),
										className: "field font-display tabular-nums"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "press btn-ice h-12 rounded-2xl font-semibold",
							children: "Сохранить"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-3 pb-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mb-2 text-sm font-semibold",
							children: "Звание у ника"
						}),
						owned.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Пока нет. Открой рекорд в достижениях — звания приходят каждые 10 кг."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => equipTitle(null),
								className: cn("press island h-10 rounded-xl px-3 text-sm font-semibold", !equipped && "step-open"),
								children: "Без звания"
							}), owned.map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => equipTitle(title.id),
								className: cn("press h-10 rounded-xl px-3 text-sm font-semibold", equipped === title.id ? "btn-gold" : "island"),
								children: [title.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1 font-normal opacity-70",
									children: title.short
								})]
							}, title.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs text-muted",
							children: [
								"Всего званий в игре: ",
								titles.length,
								". Надевается одно."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => resetArmed ? resetAll() : armReset(),
							className: "press mt-4 h-11 w-full rounded-2xl text-sm font-semibold text-muted",
							children: resetArmed ? "Нажми ещё раз — сотрётся всё" : "Сбросить прогресс"
						})
					]
				})
			]
		})] })
	});
}
function RecordView({ category }) {
	const ladder = ladderById(category);
	const Icon = categoryIcon[category];
	const data = useTracker((s) => s);
	const setView = useTracker((s) => s.setView);
	const setRecord = useTracker((s) => s.setRecord);
	const clearRecord = useTracker((s) => s.clearRecord);
	const equipTitle = useTracker((s) => s.equipTitle);
	const stats = analyzeWorkouts(data.workouts, data.bestStreak);
	const record = data.records[category];
	const bands = bandsFor(ladder);
	const dense = ladder.unit === "kg" && ladder.steps.length > 8;
	const when = data.recordDates[category];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "glass rounded-3xl p-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 px-2 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setView({ screen: "achievements" }),
					className: "press island grid size-11 place-items-center rounded-2xl",
					"aria-label": "К списку достижений",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold tracking-tight",
						children: ladder.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: ladder.lead
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "island mt-2 flex items-center gap-3 rounded-2xl p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: ladder.kind === "auto" ? "icon-tile icon-tile-gold" : "icon-tile",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-semibold tracking-wide text-muted uppercase",
						children: ladder.kind === "auto" ? "Лучшая серия" : "Твой рекорд"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-4xl font-semibold tabular-nums",
						children: ladder.kind === "auto" ? stats.best : record == null ? "—" : ladder.unit === "kg" ? formatKg(record) : ladder.steps.find((step) => step.value === record)?.label ?? "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm text-muted",
						children: ladder.kind === "auto" ? `Сейчас ${stats.current} дн. · тренировок ${stats.total}` : record == null ? "Выбери уровень ниже" : when ? `Отмечен ${shortDate(when)}` : "Открыто всё, что не выше"
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-4 px-1 pb-2",
				children: bands.map((band) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [band.rank && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-2 flex items-baseline justify-between px-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-semibold",
						children: [band.rank.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-2 font-normal text-muted",
							children: ladder.unit === "kg" ? `от ${formatKg(band.rank.value)} кг` : ""
						})]
					})
				}), dense ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-2 sm:grid-cols-6",
					children: band.steps.map((step) => {
						const open = stepMet(step, ladder, data, stats);
						const pr = record != null && Math.abs(record - step.value) < .001;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": pr,
							onClick: () => setRecord(category, step.value),
							className: cn("press island h-12 rounded-xl font-display text-sm font-semibold tabular-nums", pr ? "step-pr" : open ? "step-open" : "step-locked"),
							children: step.label
						}, step.value);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2",
					children: band.steps.map((step) => {
						const open = stepMet(step, ladder, data, stats);
						const pr = ladder.kind === "record" && record != null && Math.abs(record - step.value) < .001;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: ladder.kind === "auto",
							"aria-pressed": pr,
							onClick: () => {
								if (ladder.kind === "record") setRecord(category, step.value);
							},
							className: cn("island flex min-h-14 items-center justify-between gap-3 rounded-2xl px-4 text-left", ladder.kind === "record" && "press", pr ? "step-pr" : open ? "step-open" : "step-locked"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold",
								children: step.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm text-muted",
								children: step.detail
							})] }), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-ice" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" })]
						}, `${step.metric}-${step.value}`);
					})
				})] }, band.rank ? band.rank.value : "start"))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 px-2 pb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-2 font-display text-lg font-semibold",
						children: "Звания к нику"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2",
						children: ladder.ranks.map((rank) => {
							const id = titleId(category, rank.value);
							const open = rankMet(ladder, rank.value, data, stats);
							const worn = data.equippedTitleId === id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("island flex items-center justify-between gap-3 rounded-2xl px-4 py-3", !open && "opacity-70"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: cn("font-semibold", open && "text-gold"),
									children: rank.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted",
									children: ladder.kind === "auto" ? `серия ${rank.value} дн.` : ladder.unit === "kg" ? `${formatKg(rank.value)} кг` : ladder.steps.find((step) => step.value === rank.value)?.label ?? ""
								})] }), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => equipTitle(worn ? null : id),
									className: cn("press h-10 rounded-xl px-3 text-sm font-semibold", worn ? "btn-gold" : "island"),
									children: worn ? "На нике" : "К нику"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4 text-faint" })]
							}, id);
						})
					}),
					ladder.kind === "record" && record != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => clearRecord(category),
						className: "press mt-3 h-11 w-full rounded-2xl text-sm font-semibold text-muted",
						children: "Сбросить рекорд"
					})
				]
			})
		]
	});
}
function WeightView() {
	const weights = useTracker((s) => s.weights);
	const startWeight = useTracker((s) => s.startWeight);
	const goalWeight = useTracker((s) => s.goalWeight);
	const heightCm = useTracker((s) => s.heightCm);
	const addWeight = useTracker((s) => s.addWeight);
	const removeWeight = useTracker((s) => s.removeWeight);
	const setProfileOpen = useTracker((s) => s.setProfileOpen);
	const current = weights.length ? weights[weights.length - 1].weight : null;
	const start = startWeight ?? weights[0]?.weight ?? null;
	const diff = start != null && current != null ? +(current - start).toFixed(1) : null;
	const index = current != null && heightCm ? bmi(current, heightCm) : null;
	const progress = start != null && current != null && goalWeight != null ? goalProgress(start, current, goalWeight) : null;
	const points = weights.slice(-14).map((item) => ({
		label: shortDate(item.date),
		weight: item.weight
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "glass rounded-3xl p-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3 px-3 pt-3 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-semibold tracking-tight",
					children: "Вес"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Замер на сегодня. Повторная запись заменит день."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex w-full gap-2 sm:w-auto",
					onSubmit: (event) => {
						event.preventDefault();
						const data = new FormData(event.currentTarget);
						const value = Number(String(data.get("weight")).replace(",", "."));
						if (!Number.isFinite(value) || value < 30 || value > 300) return;
						addWeight(value);
						event.currentTarget.reset();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "relative min-w-0 flex-1 sm:w-36 sm:flex-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Вес в килограммах"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "weight",
								inputMode: "decimal",
								required: true,
								placeholder: "82.5",
								className: "field pr-10 font-display tabular-nums"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted",
								children: "кг"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "press btn-ice h-12 rounded-2xl px-4 font-semibold",
						children: "Записать"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 sm:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Старт",
						value: start != null ? `${start.toFixed(1)} кг` : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Сейчас",
						value: current != null ? `${current.toFixed(1)} кг` : "—",
						accent: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Разница",
						value: diff == null ? "—" : `${diff > 0 ? "+" : ""}${diff.toFixed(1)} кг`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Цель",
						value: goalWeight != null ? `${goalWeight.toFixed(1)} кг` : "—",
						action: "изменить",
						onAction: () => setProfileOpen(true)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "island col-span-2 rounded-2xl px-3 py-3 sm:col-span-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted",
								children: "ИМТ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-lg font-semibold tabular-nums",
								children: index != null ? index.toFixed(1) : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted",
								children: index != null ? bmiLabel(index) : heightCm ? "" : "нужен рост"
							})
						]
					})
				]
			}),
			progress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "island mt-2 rounded-2xl p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-center justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: "До цели"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display font-semibold text-ice tabular-nums",
						children: [
							progress.pct,
							"% · ещё ",
							progress.left.toFixed(1),
							" кг"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bar",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${progress.pct}%` } })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 grid gap-2 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "island rounded-2xl p-3 lg:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm text-muted",
						children: "Последние замеры"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-56",
						children: points.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-full place-items-center text-sm text-muted",
							children: "График появится после первого взвешивания"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
								data: points,
								margin: {
									top: 16,
									right: 8,
									left: 0,
									bottom: 0
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "weight-fill",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "var(--color-ice)",
											stopOpacity: .35
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "var(--color-ice)",
											stopOpacity: 0
										})]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "label",
										tick: {
											fill: "var(--color-muted)",
											fontSize: 12
										},
										axisLine: false,
										tickLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										domain: ["dataMin - 1", "dataMax + 1"],
										tick: {
											fill: "var(--color-muted)",
											fontSize: 12
										},
										axisLine: false,
										tickLine: false,
										width: 36
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeightTip, {}) }),
									goalWeight != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceLine, {
										y: goalWeight,
										stroke: "var(--color-gold)",
										strokeDasharray: "4 4",
										label: {
											value: "цель",
											fill: "var(--color-gold)",
											fontSize: 12,
											position: "insideTopRight"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
										type: "monotone",
										dataKey: "weight",
										stroke: "var(--color-ice-strong)",
										strokeWidth: 2.5,
										fill: "url(#weight-fill)",
										dot: {
											r: 3,
											fill: "var(--color-ink)",
											stroke: "var(--color-ice)",
											strokeWidth: 2
										}
									})
								]
							})
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "island max-h-72 overflow-auto rounded-2xl p-3 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-sm text-muted",
						children: "История"
					}), weights.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-8 text-center text-sm text-muted",
						children: "Нет замеров"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid gap-2",
						children: [...weights].reverse().map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-2 rounded-xl px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: shortDate(item.date)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-display font-semibold tabular-nums",
									children: [item.weight.toFixed(1), " кг"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Удалить замер ${shortDate(item.date)}`,
									onClick: () => removeWeight(item.date),
									className: "press grid size-11 place-items-center text-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
								})]
							})]
						}, item.date))
					})]
				})]
			})
		]
	});
}
function Metric({ label, value, accent = false, action, onAction }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "island rounded-2xl px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between text-xs text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), action && onAction ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onAction,
				className: "font-semibold text-ice",
				children: action
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `font-display text-lg font-semibold tabular-nums ${accent ? "text-ice" : ""}`,
			children: value
		})]
	});
}
function WeightTip({ active, payload }) {
	if (!active || !payload?.length) return null;
	const point = payload[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl px-3 py-2 text-sm shadow-none",
		style: {
			background: "var(--tip-bg)",
			color: "var(--color-fg)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-muted",
			children: point?.payload?.label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "font-display font-semibold tabular-nums",
			children: [Number(point?.value ?? 0).toFixed(1), " кг"]
		})]
	});
}
var TABS = [
	{
		id: "home",
		label: "Сегодня",
		icon: Dumbbell
	},
	{
		id: "weight",
		label: "Вес",
		icon: Scale
	},
	{
		id: "achievements",
		label: "Достижения",
		icon: Trophy
	},
	{
		id: "calendar",
		label: "Календарь",
		icon: CalendarDays
	}
];
function TrackerApp() {
	const hydrate = useTracker((s) => s.hydrate);
	const theme = useTracker((s) => s.theme);
	const hydrated = useTracker((s) => s.hydrated);
	const view = useTracker((s) => s.view);
	const setView = useTracker((s) => s.setView);
	const userName = useTracker((s) => s.userName);
	const equippedTitleId = useTracker((s) => s.equippedTitleId);
	const toast = useTracker((s) => s.toast);
	const showToast = useTracker((s) => s.showToast);
	const setProfileOpen = useTracker((s) => s.setProfileOpen);
	const flipTheme = useTracker((s) => s.toggleTheme);
	(0, import_react.useLayoutEffect)(() => {
		hydrate();
		const next = useTracker.getState().theme;
		document.documentElement.dataset.theme = next;
		const meta = document.querySelector("meta[name='theme-color']");
		if (meta) meta.setAttribute("content", next === "frost" ? "#e4edf7" : "#070a10");
	}, [hydrate]);
	(0, import_react.useLayoutEffect)(() => {
		if (!hydrated) return;
		document.documentElement.dataset.theme = theme;
	}, [hydrated, theme]);
	const title = titleById(equippedTitleId);
	const active = view.screen === "record" ? "achievements" : view.screen;
	async function share() {
		const state = useTracker.getState();
		const text = shareReport(state, analyzeWorkouts(state.workouts, state.bestStreak));
		if (navigator.share) try {
			await navigator.share({
				title: "GetBigger",
				text
			});
			return;
		} catch (error) {
			if (error instanceof DOMException && error.name === "AbortError") return;
		}
		try {
			await navigator.clipboard.writeText(text);
			showToast("Текст прогресса скопирован");
		} catch {
			showToast("Не удалось поделиться");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page mx-auto w-full max-w-5xl px-4 pt-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "glass mb-4 flex items-center justify-between gap-3 rounded-3xl px-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "icon-tile",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dumbbell, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-xl font-semibold tracking-tight",
							children: ["Get", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-ice",
								children: "Bigger"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: userName
							}), title && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-gold",
								children: [" · ", title.name]
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void share(),
							className: "press island grid size-11 place-items-center rounded-2xl",
							"aria-label": "Поделиться",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: flipTheme,
							className: "press island grid size-11 place-items-center rounded-2xl",
							"aria-label": "Сменить тему",
							children: theme === "frost" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4 text-gold" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setProfileOpen(true),
							className: "press island grid size-11 place-items-center rounded-2xl",
							"aria-label": "Профиль",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-4" })
						})
					]
				})]
			}),
			view.screen === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeView, {}),
			view.screen === "weight" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeightView, {}),
			view.screen === "achievements" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AchievementsView, {}),
			view.screen === "record" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordView, { category: view.category }),
			view.screen === "calendar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarView, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "dock-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "glass mx-auto grid max-w-md grid-cols-4 gap-1 rounded-full p-1.5",
					"aria-label": "Разделы",
					children: TABS.map((tab) => {
						const Icon = tab.icon;
						const on = active === tab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-current": on ? "page" : void 0,
							onClick: () => setView({ screen: tab.id }),
							className: `press flex h-14 flex-col items-center justify-center gap-0.5 rounded-full text-xs font-semibold ${on ? "step-open" : "text-muted"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4",
								strokeWidth: on ? 2.25 : 1.75
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "dock-label",
								children: tab.label
							})]
						}, tab.id);
					})
				})
			}),
			toast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "toast",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "glass rounded-2xl px-4 py-3 text-sm font-medium",
					children: toast
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayDialog, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileDialog, {})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackerApp, {});
}
export { Home as component };
