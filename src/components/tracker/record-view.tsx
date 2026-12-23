import { Check, ChevronLeft, Lock } from "lucide-react";
import { cn } from "@/lib/cn";
import { shortDate } from "@/lib/fitness/dates";
import {
  bandsFor,
  formatKg,
  ladderById,
  titleId,
  type CategoryId,
} from "@/lib/fitness/ladders";
import { analyzeWorkouts, rankMet, stepMet } from "@/lib/fitness/logic";
import { useTracker } from "@/lib/fitness/store";
import { tap } from "@/lib/fitness/feel";
import { categoryIcon } from "./icons";

export function RecordView({ category }: { category: CategoryId }) {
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

  return (
    <section className="glass rounded-3xl p-2">
      <div className="flex items-center gap-2 px-2 pt-2">
        <button
          type="button"
          onClick={() => setView({ screen: "achievements" })}
          className="press island grid size-11 place-items-center rounded-2xl"
          aria-label="К списку достижений"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-semibold tracking-tight">{ladder.name}</h2>
          <p className="text-sm text-muted">{ladder.lead}</p>
        </div>
      </div>

      <div className="island mt-2 flex items-center gap-3 rounded-2xl p-4">
        <span className={ladder.kind === "auto" ? "icon-tile icon-tile-gold" : "icon-tile"}>
          <Icon className="size-5" />
        </span>
        <div>
          <div className="text-xs font-semibold tracking-wide text-muted uppercase">
            {ladder.kind === "auto" ? "Лучшая серия" : "Твой рекорд"}
          </div>
          <div className="font-display text-4xl font-semibold tabular-nums">
            {ladder.kind === "auto"
              ? stats.best
              : record == null
                ? "—"
                : ladder.unit === "kg"
                  ? formatKg(record)
                  : (ladder.steps.find((step) => step.value === record)?.label ?? "—")}
          </div>
          <div className="text-sm text-muted">
            {ladder.kind === "auto"
              ? `Сейчас ${stats.current} дн. · тренировок ${stats.total}`
              : record == null
                ? "Выбери уровень ниже"
                : when
                  ? `Отмечен ${shortDate(when)}`
                  : "Открыто всё, что не выше"}
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-4 px-1 pb-2">
        {bands.map((band) => (
          <div key={band.rank ? band.rank.value : "start"}>
            {band.rank && (
              <div className="mb-2 flex items-baseline justify-between px-2">
                <p className="text-sm font-semibold">
                  {band.rank.name}
                  <span className="ml-2 font-normal text-muted">
                    {ladder.unit === "kg" ? `от ${formatKg(band.rank.value)} кг` : ""}
                  </span>
                </p>
              </div>
            )}
            {dense ? (
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {band.steps.map((step) => {
                  const open = stepMet(step, ladder, data, stats);
                  const pr = record != null && Math.abs(record - step.value) < 0.001;
                  return (
                    <button
                      key={step.value}
                      type="button"
                      aria-pressed={pr}
                      onClick={() => {
                        tap();
                        setRecord(category, step.value);
                      }}
                      className={cn(
                        "press island h-12 rounded-xl font-display text-sm font-semibold tabular-nums",
                        pr ? "step-pr" : open ? "step-open" : "step-locked",
                      )}
                    >
                      {step.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="grid gap-2">
                {band.steps.map((step) => {
                  const open = stepMet(step, ladder, data, stats);
                  const pr = ladder.kind === "record" && record != null && Math.abs(record - step.value) < 0.001;
                  return (
                    <button
                      key={`${step.metric}-${step.value}`}
                      type="button"
                      disabled={ladder.kind === "auto"}
                      aria-pressed={pr}
                      onClick={() => {
                        if (ladder.kind !== "record") return;
                        tap();
                        setRecord(category, step.value);
                      }}
                      className={cn(
                        "island flex min-h-14 items-center justify-between gap-3 rounded-2xl px-4 text-left",
                        ladder.kind === "record" && "press",
                        pr ? "step-pr" : open ? "step-open" : "step-locked",
                      )}
                    >
                      <span>
                        <span className="block font-semibold">{step.label}</span>
                        <span className="block text-sm text-muted">{step.detail}</span>
                      </span>
                      {open ? <Check className="size-4 text-ice" /> : <Lock className="size-4" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-1 px-2 pb-2">
        <h3 className="mb-2 font-display text-lg font-semibold">Звания к нику</h3>
        <div className="grid gap-2">
          {ladder.ranks.map((rank) => {
            const id = titleId(category, rank.value);
            const open = rankMet(ladder, rank.value, data, stats);
            const worn = data.equippedTitleId === id;
            return (
              <div key={id} className={cn("island flex items-center justify-between gap-3 rounded-2xl px-4 py-3", !open && "opacity-70")}>
                <div>
                  <div className={cn("font-semibold", open && "text-gold")}>{rank.name}</div>
                  <div className="text-sm text-muted">
                    {ladder.kind === "auto"
                      ? `серия ${rank.value} дн.`
                      : ladder.unit === "kg"
                        ? `${formatKg(rank.value)} кг`
                        : (ladder.steps.find((step) => step.value === rank.value)?.label ?? "")}
                  </div>
                </div>
                {open ? (
                  <button
                    type="button"
                    onClick={() => {
                      tap();
                      equipTitle(worn ? null : id);
                    }}
                    className={cn("press h-10 rounded-xl px-3 text-sm font-semibold", worn ? "btn-gold" : "island")}
                  >
                    {worn ? "На нике" : "К нику"}
                  </button>
                ) : (
                  <Lock className="size-4 text-faint" />
                )}
              </div>
            );
          })}
        </div>
        {ladder.kind === "record" && record != null && (
          <button
            type="button"
            onClick={() => clearRecord(category)}
            className="press mt-3 h-11 w-full rounded-2xl text-sm font-semibold text-muted"
          >
            Сбросить рекорд
          </button>
        )}
      </div>
    </section>
  );
}
