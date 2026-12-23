import { create } from "zustand";
import { todayISO } from "./dates";
import { type CategoryId, ladderById } from "./ladders";
import {
  type ActivityId,
  type Persisted,
  type Workout,
  analyzeWorkouts,
  defaultPersisted,
  highestNewTitle,
  isTitleUnlocked,
  readPersisted,
  writePersisted,
} from "./logic";

export type Screen = "home" | "weight" | "achievements" | "calendar";

export type View = { screen: Screen } | { screen: "record"; category: CategoryId };

type TrackerState = Persisted & {
  hydrated: boolean;
  view: View;
  toast: string | null;
  day: string | null;
  profileOpen: boolean;
  resetArmed: boolean;
  hydrate: () => void;
  setView: (view: View) => void;
  showToast: (text: string) => void;
  setTheme: (theme: Persisted["theme"]) => void;
  toggleTheme: () => void;
  openDay: (date: string) => void;
  closeDay: () => void;
  setProfileOpen: (open: boolean) => void;
  saveProfile: (patch: Pick<Persisted, "userName" | "startWeight" | "goalWeight" | "heightCm">) => void;
  setAvatar: (avatar: string | null) => void;
  equipTitle: (id: string | null) => void;
  upsertWorkout: (date: string, workout: Workout) => void;
  removeWorkout: (date: string) => void;
  addWeight: (weight: number) => void;
  removeWeight: (date: string) => void;
  setRecord: (category: CategoryId, value: number) => string | null;
  clearRecord: (category: CategoryId) => void;
  armReset: () => void;
  resetAll: () => void;
};

let toastTimer = 0;
let resetTimer = 0;

function persistedSlice(state: TrackerState): Persisted {
  return {
    theme: state.theme,
    userName: state.userName,
    equippedTitleId: state.equippedTitleId,
    avatar: state.avatar,
    startWeight: state.startWeight,
    goalWeight: state.goalWeight,
    heightCm: state.heightCm,
    workouts: state.workouts,
    weights: state.weights,
    bestStreak: state.bestStreak,
    records: state.records,
    recordDates: state.recordDates,
  };
}

export const useTracker = create<TrackerState>((set, get) => ({
  ...defaultPersisted(),
  hydrated: false,
  view: { screen: "home" },
  toast: null,
  day: null,
  profileOpen: false,
  resetArmed: false,

  hydrate: () => {
    const data = readPersisted();
    set({ ...data, hydrated: true });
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

  openDay: (date) => set({ day: date, profileOpen: false }),
  closeDay: () => set({ day: null }),
  setProfileOpen: (open) => set({ profileOpen: open, day: open ? null : get().day, resetArmed: false }),

  saveProfile: (patch) => {
    const userName = patch.userName.trim() || "Атлет";
    set({
      userName,
      startWeight: patch.startWeight,
      goalWeight: patch.goalWeight,
      heightCm: patch.heightCm,
      profileOpen: false,
    });
    writePersisted(persistedSlice(get()));
    get().showToast("Профиль сохранён");
  },

  setAvatar: (avatar) => {
    set({ avatar });
    writePersisted(persistedSlice(get()));
    get().showToast(avatar ? "Аватар обновлён" : "Аватар убран");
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
    const workouts = { ...get().workouts, [date]: workout };
    const bestStreak = analyzeWorkouts(workouts, get().bestStreak).best;
    set({ workouts, bestStreak });
    writePersisted(persistedSlice(get()));
  },

  removeWorkout: (date) => {
    const workouts = { ...get().workouts };
    delete workouts[date];
    const bestStreak = analyzeWorkouts(workouts, get().bestStreak).best;
    set({ workouts, bestStreak });
    writePersisted(persistedSlice(get()));
  },

  addWeight: (weight) => {
    const date = todayISO();
    const weights = get().weights.filter((item) => item.date !== date);
    weights.push({ date, weight });
    weights.sort((a, b) => a.date.localeCompare(b.date));
    const startWeight = get().startWeight ?? weights[0]?.weight ?? null;
    set({ weights, startWeight });
    writePersisted(persistedSlice(get()));
    get().showToast(`Вес ${weight.toFixed(1)} кг записан`);
  },

  removeWeight: (date) => {
    set({ weights: get().weights.filter((item) => item.date !== date) });
    writePersisted(persistedSlice(get()));
  },

  setRecord: (category, value) => {
    const previous = get().records[category];
    if (previous != null && Math.abs(previous - value) < 0.001) return null;
    const rising = previous == null || value > previous;
    const title = rising ? highestNewTitle(category, previous, value) : undefined;
    const equipped = get().equippedTitleId;
    let equippedTitleId = equipped;
    if (equipped?.startsWith(`${category}:`)) {
      const equippedValue = Number(equipped.split(":")[1]);
      if (value + 0.001 < equippedValue) equippedTitleId = null;
    }
    set({
      records: { ...get().records, [category]: value },
      recordDates: { ...get().recordDates, [category]: todayISO() },
      equippedTitleId,
    });
    writePersisted(persistedSlice(get()));
    const ladder = ladderById(category);
    const step = ladder.steps.find((item) => item.value === value);
    const label = ladder.unit === "kg" ? `${Number.isInteger(value) ? value : value.toFixed(1)} кг` : (step?.label ?? String(value));
    get().showToast(
      rising
        ? title
          ? `Открыто до ${label}. Звание «${title.name}» можно надеть`
          : `Рекорд ${label}. Всё легче уже открыто`
        : `Рекорд снижен до ${label}`,
    );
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
      equippedTitleId: equipped?.startsWith(`${category}:`) ? null : equipped,
    });
    writePersisted(persistedSlice(get()));
    get().showToast("Рекорд снят");
  },

  armReset: () => {
    window.clearTimeout(resetTimer);
    set({ resetArmed: true });
    resetTimer = window.setTimeout(() => set({ resetArmed: false }), 4000);
  },

  resetAll: () => {
    const theme = get().theme;
    const data = { ...defaultPersisted(), theme };
    set({
      ...data,
      hydrated: true,
      view: { screen: "home" },
      profileOpen: false,
      day: null,
      resetArmed: false,
    });
    writePersisted(data);
    get().showToast("Прогресс сброшен");
  },
}));

export type { ActivityId, Workout };
