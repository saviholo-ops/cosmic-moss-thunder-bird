import { ChevronRight } from "lucide-react";
import { LADDERS, formatKg, type CategoryId } from "@/lib/fitness/ladders";
import { analyzeWorkouts, ladderProgress, overallProgress } from "@/lib/fitness/logic";
import { useTracker } from "@/lib/fitness/store";
import { tap } from "@/lib/fitness/feel";
import { categoryIcon } from "./icons";

export function AchievementsView() {
  const workouts = useTracker((s) => s.workouts);
  const bestStreak = useTracker((s) => s.bestStreak);
  const records = useTracker((s) => s.records);
  const setView = useTracker((s) => s.setView);
  const data = useTracker((s) => s);
  const stats = analyzeWorkouts(workouts, bestStreak);
  const total = overallProgress(data, stats);

  return (
    <section className="glass rounded-3xl p-2">
      <div className="px-3 pt-3 pb-2">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Достижения</h2>
        <p className="text-sm text-muted">
          Выбери упражнение и отметь свой рекорд. Открыто {total.done} из {total.total}.
        </p>
      </div>
      <div className="grid gap-2">
        {LADDERS.map((ladder) => {
          const Icon = categoryIcon[ladder.id];
          const progress = ladderProgress(ladder, data, stats);
          const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
          const record = records[ladder.id];
          const subtitle =
            ladder.kind === "auto"
              ? `Серия ${stats.current} · рекорд ${stats.best}`
              : record == null
                ? "Рекорд не выбран"
                : ladder.unit === "kg"
                  ? `Рекорд ${formatKg(record)} кг`
                  : `Уровень: ${ladder.steps.find((step) => step.value === record)?.label ?? formatKg(record)}`;
          return (
            <button
              key={ladder.id}
              type="button"
              onClick={() => {
                tap();
                setView({ screen: "record", category: ladder.id as CategoryId });
              }}
              className="press island flex w-full items-center gap-3 rounded-2xl p-3 text-left"
            >
              <span className={ladder.kind === "auto" ? "icon-tile icon-tile-gold" : "icon-tile"}>
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold">{ladder.name}</span>
                  <span className="font-display text-sm font-semibold text-ice tabular-nums">
                    {progress.done}/{progress.total}
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-sm text-muted">{subtitle}</span>
                <span className="bar mt-2 block">
                  <span style={{ width: `${pct}%` }} />
                </span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-faint" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
