import { formatISODate, parseISODate, todayISO } from "./dates";
import {
  type CategoryId,
  type Ladder,
  type Step,
  type Title,
  allTitles,
  ladderById,
  titleId,
} from "./ladders";

export type ActivityId = "gym" | "cardio" | "home" | "mobility";

export type Workout = {
  activity: ActivityId;
  note: string;
};

export type WeightEntry = {
  date: string;
  weight: number;
};

export type Records = Partial<Record<CategoryId, number>>;

export type Persisted = {
  theme: "ink" | "frost";
  userName: string;
  equippedTitleId: string | null;
  avatar: string | null;
  startWeight: number | null;
  goalWeight: number | null;
  heightCm: number | null;
  workouts: Record<string, Workout>;
  weights: WeightEntry[];
  bestStreak: number;
  records: Records;
  recordDates: Partial<Record<CategoryId, string>>;
};

export const defaultPersisted = (): Persisted => ({
  theme: "ink",
  userName: "Атлет",
  equippedTitleId: null,
  avatar: null,
  startWeight: null,
  goalWeight: null,
  heightCm: null,
  workouts: {},
  weights: [],
  bestStreak: 0,
  records: {},
  recordDates: {},
});

export type StreakStats = {
  current: number;
  best: number;
  total: number;
  today: string;
};

export function analyzeWorkouts(
  workouts: Record<string, Workout>,
  storedBest: number,
  now = new Date(),
): StreakStats {
  const today = todayISO(now);
  const dates = Object.keys(workouts)
    .filter((date) => date <= today)
    .sort();

  let maxStreak = dates.length > 0 ? 1 : 0;
  let run = dates.length > 0 ? 1 : 0;
  for (let i = 1; i < dates.length; i += 1) {
    const prev = parseISODate(dates[i - 1]!);
    const curr = parseISODate(dates[i]!);
    const diff = Math.round((curr.getTime() - prev.getTime()) / 86_400_000);
    if (diff === 1) {
      run += 1;
      if (run > maxStreak) maxStreak = run;
    } else if (diff > 1) {
      run = 1;
    }
  }

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayISO = formatISODate(yesterday);

  let current = 0;
  const cursor = workouts[today]
    ? parseISODate(today)
    : workouts[yesterdayISO]
      ? parseISODate(yesterdayISO)
      : null;

  while (cursor) {
    const key = formatISODate(cursor);
    if (!workouts[key]) break;
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    current,
    best: Math.max(storedBest || 0, maxStreak, current),
    total: dates.length,
    today,
  };
}

export function stepMet(step: Step, ladder: Ladder, data: Persisted, stats: StreakStats): boolean {
  if (step.metric === "streak") return stats.best >= step.value;
  if (step.metric === "workouts") return stats.total >= step.value;
  const record = data.records[ladder.id];
  return record != null && record + 0.001 >= step.value;
}

export function ladderProgress(ladder: Ladder, data: Persisted, stats: StreakStats) {
  const done = ladder.steps.filter((step) => stepMet(step, ladder, data, stats)).length;
  return { done, total: ladder.steps.length };
}

export function overallProgress(data: Persisted, stats: StreakStats) {
  let done = 0;
  let total = 0;
  for (const ladder of ["bench", "squat", "deadlift", "bicep", "pullups", "dips", "ohp", "tonnage", "streak"] as const) {
    const progress = ladderProgress(ladderById(ladder), data, stats);
    done += progress.done;
    total += progress.total;
  }
  return { done, total };
}

export function rankMet(ladder: Ladder, rankValue: number, data: Persisted, stats: StreakStats): boolean {
  if (ladder.kind === "auto") return stats.best >= rankValue;
  const record = data.records[ladder.id];
  return record != null && record + 0.001 >= rankValue;
}

export function unlockedTitles(data: Persisted, stats: StreakStats): Title[] {
  return allTitles().filter((title) => rankMet(ladderById(title.category), title.value, data, stats));
}

export function isTitleUnlocked(id: string, data: Persisted, stats: StreakStats): boolean {
  return unlockedTitles(data, stats).some((title) => title.id === id);
}

export function highestNewTitle(
  category: CategoryId,
  previous: number | undefined,
  next: number,
): Title | undefined {
  const ladder = ladderById(category);
  const gained = ladder.ranks.filter(
    (rank) => next + 0.001 >= rank.value && (previous == null || previous + 0.001 < rank.value),
  );
  const top = gained[gained.length - 1];
  if (!top) return undefined;
  return allTitles().find((title) => title.id === titleId(category, top.value));
}

export function bmi(weight: number, heightCm: number): number {
  const meters = heightCm / 100;
  return weight / (meters * meters);
}

export function bmiLabel(value: number): string {
  if (value < 18.5) return "ниже ориентира";
  if (value < 25) return "в ориентире";
  if (value < 30) return "выше ориентира";
  return "высокий";
}

export function goalProgress(start: number, current: number, goal: number) {
  if (start === goal) return null;
  const toward = (goal > start && current >= start) || (goal < start && current <= start);
  const total = Math.abs(goal - start);
  const achieved = Math.abs(current - start);
  const pct = toward ? Math.max(0, Math.min(100, Math.round((achieved / total) * 100))) : 0;
  return { pct, left: Math.abs(current - goal) };
}

function asNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function migrateLegacy(raw: unknown): Persisted | null {
  if (!raw || typeof raw !== "object") return null;
  const old = raw as Record<string, unknown>;
  const base = defaultPersisted();
  base.theme = old.theme === "frost" ? "frost" : "ink";
  base.userName = typeof old.userName === "string" && old.userName.trim() ? old.userName.trim() : "Атлет";
  base.startWeight = asNumber(old.startWeight);
  base.goalWeight = asNumber(old.goalWeight);
  base.heightCm = asNumber(old.heightCm);
  base.bestStreak = asNumber(old.bestStreak) ?? 0;

  if (old.workouts && typeof old.workouts === "object") {
    for (const [date, value] of Object.entries(old.workouts as Record<string, unknown>)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !value || typeof value !== "object") continue;
      const workout = value as { type?: string; emoji?: string; note?: string };
      const blob = `${workout.type ?? ""} ${workout.emoji ?? ""}`;
      const activity: ActivityId = blob.includes("Кардио") || blob.includes("🏃")
        ? "cardio"
        : blob.includes("Домаш") || blob.includes("💪")
          ? "home"
          : blob.includes("Йога") || blob.includes("Растяж") || blob.includes("🧘")
            ? "mobility"
            : "gym";
      base.workouts[date] = { activity, note: typeof workout.note === "string" ? workout.note : "" };
    }
  }

  if (Array.isArray(old.weights)) {
    base.weights = old.weights
      .map((item) => {
        if (!item || typeof item !== "object") return null;
        const entry = item as { date?: string; weight?: number };
        if (!entry.date || typeof entry.weight !== "number") return null;
        return { date: entry.date, weight: entry.weight };
      })
      .filter((item): item is WeightEntry => item != null)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  const manual =
    old.manualAchievements && typeof old.manualAchievements === "object"
      ? (old.manualAchievements as Record<string, unknown>)
      : {};

  const maxPrefixed = (prefix: string) => {
    let max = -1;
    for (const key of Object.keys(manual)) {
      if (!key.startsWith(prefix)) continue;
      const value = Number(key.slice(prefix.length).replace("_", "."));
      if (!Number.isNaN(value) && value > max) max = value;
    }
    return max >= 0 ? max : undefined;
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

  const stats = analyzeWorkouts(base.workouts, base.bestStreak);
  base.bestStreak = stats.best;
  return base;
}

function sanitize(raw: unknown): Persisted | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Partial<Persisted>;
  if (!data.workouts || typeof data.workouts !== "object" || !data.records) return null;
  const base = defaultPersisted();
  return {
    ...base,
    ...data,
    theme: data.theme === "frost" ? "frost" : "ink",
    userName: typeof data.userName === "string" && data.userName.trim() ? data.userName.trim() : "Атлет",
    equippedTitleId: typeof data.equippedTitleId === "string" ? data.equippedTitleId : null,
    avatar:
      typeof data.avatar === "string" && data.avatar.startsWith("data:image/") && data.avatar.length < 180_000
        ? data.avatar
        : null,
    workouts: data.workouts ?? {},
    weights: Array.isArray(data.weights) ? data.weights : [],
    records: data.records ?? {},
    recordDates: data.recordDates ?? {},
    bestStreak: typeof data.bestStreak === "number" ? data.bestStreak : 0,
  };
}

export const STORAGE_KEY = "getbigger-v1";
const LEGACY_KEY = "getbigger_glass_v1";

export function readPersisted(): Persisted {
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
  } catch {
    /* keep going to legacy */
  }
  try {
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const migrated = migrateLegacy(JSON.parse(legacy));
      if (migrated) return migrated;
    }
  } catch {
    /* empty state */
  }
  return defaultPersisted();
}

export function writePersisted(data: Persisted) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function shareReport(data: Persisted, stats: StreakStats): string {
  const title = allTitles().find((item) => item.id === data.equippedTitleId);
  const who = title ? `${data.userName} · ${title.name}` : data.userName;
  const lines = [
    `${who} — GetBigger`,
    `Стрик: ${stats.current} дн. · Рекорд серии: ${stats.best} · Тренировок: ${stats.total}`,
  ];
  const prs = (["bench", "squat", "deadlift", "bicep"] as const)
    .map((id) => {
      const value = data.records[id];
      if (value == null) return null;
      return `${ladderById(id).short} ${Number.isInteger(value) ? value : value.toFixed(1)}`;
    })
    .filter((item): item is string => Boolean(item));
  if (prs.length) lines.push(prs.join(" · "));
  const latest = data.weights[data.weights.length - 1];
  if (latest) lines.push(`Вес: ${latest.weight.toFixed(1)} кг`);
  return lines.join("\n");
}
