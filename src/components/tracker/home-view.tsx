import { useState } from "react";
import { Check, PenLine } from "lucide-react";
import { cn } from "@/lib/cn";
import { addDays, formatISODate, parseISODate, shortDate, todayISO, WEEKDAYS } from "@/lib/fitness/dates";
import { analyzeWorkouts, type ActivityId } from "@/lib/fitness/logic";
import { tap } from "@/lib/fitness/feel";
import { useTracker } from "@/lib/fitness/store";
import { activityIcon } from "./icons";

const ACTIVITIES: { id: ActivityId; label: string }[] = [
  { id: "gym", label: "Зал" },
  { id: "cardio", label: "Кардио" },
  { id: "home", label: "Дома" },
  { id: "mobility", label: "Йога" },
];

export function HomeView() {
  const hydrated = useTracker((s) => s.hydrated);
  return <Checkin key={hydrated ? "ready" : "boot"} />;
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

  const [activity, setActivity] = useState<ActivityId>(existing?.activity ?? "gym");
  const [note, setNote] = useState(existing?.note ?? "");
  const dirty = Boolean(
    existing && (existing.activity !== activity || existing.note !== note.trim()),
  );

  const monday = (() => {
    const now = parseISODate(today);
    const diff = now.getDay() === 0 ? -6 : 1 - now.getDay();
    now.setDate(now.getDate() + diff);
    return formatISODate(now);
  })();

  function commit(nextNote = note) {
    tap();
    upsert(today, { activity, note: nextNote.trim() });
    burst();
    showToast(existing ? "Отметка обновлена" : `Засчитано: ${ACTIVITIES.find((item) => item.id === activity)?.label}`);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="glass rounded-3xl p-2">
        <div className="flex items-center justify-between px-3 pt-3 pb-2">
          <p className="text-sm font-semibold text-ice">Сегодня</p>
          <p className="text-sm text-muted">{shortDate(today)}</p>
        </div>
        <div className="island rounded-2xl p-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Отметь тренировку</h2>
          <p className="mt-1 text-sm text-muted">
            {existing && !dirty
              ? "День закрыт. Завтра серия не должна оборваться."
              : stats.current === 0
                ? "Один заход — и серия началась."
                : `Серия ${stats.current} дн. Закрой и этот.`}
          </p>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {ACTIVITIES.map((item) => {
              const Icon = activityIcon[item.id];
              const active = activity === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActivity(item.id)}
                  className={cn(
                    "press flex h-16 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold",
                    active ? "step-open" : "island text-muted",
                  )}
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <label className="mt-3 block">
            <span className="sr-only">Заметка</span>
            <span className="relative block">
              <PenLine className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" />
              <input
                value={note}
                maxLength={80}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Жим 100, спина, 5 км…"
                className="field field-note"
              />
            </span>
          </label>

          <div className="mt-3 grid gap-2">
            {!existing || dirty ? (
              <button type="button" onClick={() => commit()} className="press btn-ice h-14 rounded-2xl text-base font-semibold">
                {existing ? "Обновить отметку" : "Я потренировался"}
              </button>
            ) : (
              <div className="island flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                <span className="flex items-center gap-2 font-semibold">
                  <Check className="size-5 text-ice" />
                  Закрыто
                </span>
                <button
                  type="button"
                  onClick={() => {
                    remove(today);
                    showToast("Отметка снята");
                  }}
                  className="press text-sm font-semibold text-muted"
                >
                  Снять
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="glass grid gap-2 rounded-3xl p-2">
        <div className="grid grid-cols-3 gap-2">
          <Stat value={stats.current} label="Стрик" hint="дней подряд" hot />
          <Stat value={stats.best} label="Рекорд" hint="лучшая серия" />
          <Stat value={stats.total} label="Всего" hint="тренировок" />
        </div>
        <div className="island rounded-2xl p-3">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold">Эта неделя</p>
            <p className="text-xs text-muted">нажми день</p>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {WEEKDAYS.map((name, index) => {
              const date = addDays(monday, index);
              const workout = workouts[date];
              const Icon = workout ? activityIcon[workout.activity] : null;
              const isToday = date === today;
              const future = date > today;
              return (
                <button
                  key={date}
                  type="button"
                  onClick={() => openDay(date)}
                  className={cn(
                    "press flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border border-transparent px-0.5 py-1.5",
                    workout && !future && "step-open",
                    workout && future && "island text-ice",
                    !workout && "island text-muted",
                    isToday && "ring-2 ring-ice",
                  )}
                >
                  <span className="text-xs font-medium">{name}</span>
                  <span className="font-display text-sm font-semibold tabular-nums">{parseISODate(date).getDate()}</span>
                  {Icon ? <Icon className="size-3.5" strokeWidth={2} /> : <span className="size-3.5" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label, hint, hot = false }: { value: number; label: string; hint: string; hot?: boolean }) {
  return (
    <div className="island rounded-2xl px-2 py-3 text-center">
      <div className={cn("font-display text-3xl font-semibold tabular-nums", hot ? "text-ice" : "text-fg")}>{value}</div>
      <div className="text-sm font-semibold">{label}</div>
      <div className="text-xs text-muted">{hint}</div>
    </div>
  );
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
  const colors = ["#7eebf5", "#e8b86d", "#f4f7fb", "#06b6d4"];
  const parts = Array.from({ length: 64 }, () => ({
    x: window.innerWidth / 2,
    y: window.innerHeight * 0.42,
    vx: (Math.random() - 0.5) * 13,
    vy: -Math.random() * 11 - 3,
    s: Math.random() * 5 + 3,
    c: colors[Math.floor(Math.random() * colors.length)] ?? "#7eebf5",
    a: 1,
  }));
  let frame = 0;
  const tick = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const part of parts) {
      part.vy += 0.28;
      part.x += part.vx;
      part.y += part.vy;
      part.a -= 0.014;
      ctx.globalAlpha = Math.max(0, part.a);
      ctx.fillStyle = part.c;
      ctx.fillRect(part.x, part.y, part.s, part.s * 0.62);
    }
    frame += 1;
    if (frame < 78) requestAnimationFrame(tick);
    else canvas.remove();
  };
  tick();
}
