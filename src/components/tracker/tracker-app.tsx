import { useLayoutEffect, useRef } from "react";
import { Dumbbell, Moon, Settings, Share2, Sun } from "lucide-react";
import { titleById } from "@/lib/fitness/ladders";
import { fileToAvatar } from "@/lib/fitness/avatar";
import { analyzeWorkouts, shareReport } from "@/lib/fitness/logic";
import { useTracker, type Screen } from "@/lib/fitness/store";
import { AchievementsView } from "./achievements-view";
import { CalendarView } from "./calendar-view";
import { HomeView } from "./home-view";
import { CalendarDays, Scale, Trophy } from "./icons";
import { DayDialog, ProfileDialog } from "./overlays";
import { RecordView } from "./record-view";
import { WeightView } from "./weight-view";

const TABS: { id: Screen; label: string; icon: typeof Trophy }[] = [
  { id: "home", label: "Сегодня", icon: Dumbbell },
  { id: "weight", label: "Вес", icon: Scale },
  { id: "achievements", label: "Достижения", icon: Trophy },
  { id: "calendar", label: "Календарь", icon: CalendarDays },
];

export function TrackerApp() {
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
  const avatar = useTracker((s) => s.avatar);
  const setAvatar = useTracker((s) => s.setAvatar);
  const fileRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    hydrate();
    const next = useTracker.getState().theme;
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector("meta[name='theme-color']");
    if (meta) meta.setAttribute("content", next === "frost" ? "#e4edf7" : "#070a10");
  }, [hydrate]);

  useLayoutEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.theme = theme;
  }, [hydrated, theme]);

  const title = titleById(equippedTitleId);
  const active: Screen = view.screen === "record" ? "achievements" : view.screen;

  async function share() {
    const state = useTracker.getState();
    const stats = analyzeWorkouts(state.workouts, state.bestStreak);
    const text = shareReport(state, stats);
    if (navigator.share) {
      try {
        await navigator.share({ title: "GetBigger", text });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast("Текст прогресса скопирован");
    } catch {
      showToast("Не удалось поделиться");
    }
  }

  return (
    <div className="page mx-auto w-full max-w-5xl px-4 pt-4">
      <header className="glass mb-4 flex items-center justify-between gap-2 rounded-3xl px-3 py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <button
            type="button"
            className="icon-tile press"
            aria-label={avatar ? "Сменить аватар" : "Добавить аватар"}
            onClick={() => fileRef.current?.click()}
          >
            {avatar ? <img src={avatar} alt="" /> : <Dumbbell className="size-5" />}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file || !file.type.startsWith("image/")) return;
              void fileToAvatar(file)
                .then((url) => setAvatar(url))
                .catch(() => showToast("Не удалось открыть фото"));
            }}
          />
          <div className="min-w-0">
            <h1 className="brand-title font-display text-lg font-semibold tracking-tight sm:text-xl">
              Get<span className="text-ice">Bigger</span>
            </h1>
            <p className="truncate text-sm">
              <span className="font-medium">{userName}</span>
              {title && <span className="text-gold"> · {title.name}</span>}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button type="button" onClick={() => void share()} className="press island grid size-11 place-items-center rounded-2xl" aria-label="Поделиться">
            <Share2 className="size-4" />
          </button>
          <button type="button" onClick={flipTheme} className="press island grid size-11 place-items-center rounded-2xl" aria-label="Сменить тему">
            {theme === "frost" ? <Moon className="size-4" /> : <Sun className="size-4 text-gold" />}
          </button>
          <button type="button" onClick={() => setProfileOpen(true)} className="press island grid size-11 place-items-center rounded-2xl" aria-label="Профиль">
            <Settings className="size-4" />
          </button>
        </div>
      </header>

      {view.screen === "home" && <HomeView />}
      {view.screen === "weight" && <WeightView />}
      {view.screen === "achievements" && <AchievementsView />}
      {view.screen === "record" && <RecordView category={view.category} />}
      {view.screen === "calendar" && <CalendarView />}

      <div className="dock-wrap">
        <nav className="glass mx-auto grid max-w-md grid-cols-4 gap-1 rounded-full p-1.5" aria-label="Разделы">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const on = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => setView({ screen: tab.id })}
                className={`press flex h-14 flex-col items-center justify-center gap-0.5 rounded-full text-xs font-semibold ${on ? "step-open" : "text-muted"}`}
              >
                <Icon className="size-4" strokeWidth={on ? 2.25 : 1.75} />
                <span className="dock-label">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {toast && (
        <div className="toast">
          <div className="glass rounded-2xl px-4 py-3 text-sm font-medium">{toast}</div>
        </div>
      )}

      <DayDialog />
      <ProfileDialog />
    </div>
  );
}
