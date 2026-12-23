import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { WEEKDAYS, calendarYears, formatISODate, monthTitle, todayISO } from "@/lib/fitness/dates";
import { useTracker } from "@/lib/fitness/store";
import { activityIcon } from "./icons";

export function CalendarView() {
  const today = todayISO();
  const currentYear = Number(today.slice(0, 4));
  const currentMonth = Number(today.slice(5, 7)) - 1;
  const years = calendarYears(new Date(currentYear, currentMonth, 1));
  const [year, setYear] = useState(currentYear);
  const workouts = useTracker((s) => s.workouts);
  const openDay = useTracker((s) => s.openDay);
  const scrolled = useRef(false);

  useEffect(() => {
    if (scrolled.current || year !== currentYear) return;
    scrolled.current = true;
    document.getElementById("month-now")?.scrollIntoView({ block: "center" });
  }, [currentYear, year]);

  return (
    <section className="glass rounded-3xl p-2">
      <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-3 pb-2">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight">Календарь</h2>
          <p className="text-sm text-muted">Планы и тренировки до 2030. Нажми день.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setYear(currentYear);
            requestAnimationFrame(() => document.getElementById("month-now")?.scrollIntoView({ block: "center", behavior: "smooth" }));
          }}
          className="press island h-11 rounded-2xl px-4 text-sm font-semibold"
        >
          Сегодня
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto px-2 pb-2">
        {years.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setYear(item)}
            className={cn(
              "press h-10 shrink-0 rounded-xl px-4 font-display text-sm font-semibold tabular-nums",
              item === year ? "step-open" : "island text-muted",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 12 }, (_, month) => {
          const current = year === currentYear && month === currentMonth;
          const first = new Date(year, month, 1);
          const lead = (first.getDay() + 6) % 7;
          const days = new Date(year, month + 1, 0).getDate();
          const cells: ({ iso: string; day: number } | null)[] = [
            ...Array.from({ length: lead }, () => null),
            ...Array.from({ length: days }, (_, index) => {
              const day = index + 1;
              return { day, iso: formatISODate(new Date(year, month, day)) };
            }),
          ];
          return (
            <article
              key={month}
              id={current ? "month-now" : undefined}
              className={cn("island rounded-2xl p-3", current && "ring-2 ring-ice")}
            >
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold capitalize">{monthTitle(year, month)}</h3>
                {current && <span className="text-xs font-semibold text-ice">сейчас</span>}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs text-faint">
                {WEEKDAYS.map((day) => (
                  <div key={day}>{day}</div>
                ))}
              </div>
              <div className="mt-1 grid grid-cols-7 gap-1">
                {cells.map((cell, index) => {
                  if (!cell) return <div key={`e-${index}`} />;
                  const workout = workouts[cell.iso];
                  const Icon = workout ? activityIcon[workout.activity] : null;
                  const future = cell.iso > today;
                  const isToday = cell.iso === today;
                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      onClick={() => openDay(cell.iso)}
                      className={cn(
                        "press relative flex aspect-square flex-col items-center justify-center rounded-lg text-xs font-semibold tabular-nums",
                        workout && !future && "step-open",
                        workout && future && "island text-ice",
                        !workout && future && "text-faint",
                        !workout && !future && "text-muted",
                        isToday && "ring-2 ring-gold",
                      )}
                    >
                      {cell.day}
                      {Icon ? <Icon className="size-3" /> : <span className="size-3" />}
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
