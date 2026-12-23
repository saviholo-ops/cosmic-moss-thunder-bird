import { Trash2 } from "lucide-react";
import { Area, AreaChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { shortDate } from "@/lib/fitness/dates";
import { bmi, bmiLabel, goalProgress } from "@/lib/fitness/logic";
import { useTracker } from "@/lib/fitness/store";

export function WeightView() {
  const weights = useTracker((s) => s.weights);
  const startWeight = useTracker((s) => s.startWeight);
  const goalWeight = useTracker((s) => s.goalWeight);
  const heightCm = useTracker((s) => s.heightCm);
  const addWeight = useTracker((s) => s.addWeight);
  const removeWeight = useTracker((s) => s.removeWeight);
  const setProfileOpen = useTracker((s) => s.setProfileOpen);

  const current = weights.length ? weights[weights.length - 1]!.weight : null;
  const start = startWeight ?? (weights[0]?.weight ?? null);
  const diff = start != null && current != null ? +(current - start).toFixed(1) : null;
  const index = current != null && heightCm ? bmi(current, heightCm) : null;
  const progress = start != null && current != null && goalWeight != null ? goalProgress(start, current, goalWeight) : null;
  const points = weights.slice(-14).map((item) => ({
    label: shortDate(item.date),
    weight: item.weight,
  }));

  return (
    <section className="glass rounded-3xl p-2">
      <div className="flex flex-wrap items-end justify-between gap-3 px-3 pt-3 pb-2">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight">Вес</h2>
          <p className="text-sm text-muted">Замер на сегодня. Повторная запись заменит день.</p>
        </div>
        <form
          className="flex w-full gap-2 sm:w-auto"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const value = Number(String(data.get("weight")).replace(",", "."));
            if (!Number.isFinite(value) || value < 30 || value > 300) return;
            addWeight(value);
            event.currentTarget.reset();
          }}
        >
          <label className="relative min-w-0 flex-1 sm:w-36 sm:flex-none">
            <span className="sr-only">Вес в килограммах</span>
            <input
              name="weight"
              inputMode="decimal"
              required
              placeholder="82.5"
              className="field pr-10 font-display tabular-nums"
            />
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted">кг</span>
          </label>
          <button type="submit" className="press btn-ice h-12 rounded-2xl px-4 font-semibold">
            Записать
          </button>
        </form>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        <Metric label="Старт" value={start != null ? `${start.toFixed(1)} кг` : "—"} />
        <Metric label="Сейчас" value={current != null ? `${current.toFixed(1)} кг` : "—"} accent />
        <Metric
          label="Разница"
          value={diff == null ? "—" : `${diff > 0 ? "+" : ""}${diff.toFixed(1)} кг`}
        />
        <Metric
          label="Цель"
          value={goalWeight != null ? `${goalWeight.toFixed(1)} кг` : "—"}
          action="изменить"
          onAction={() => setProfileOpen(true)}
        />
        <div className="island col-span-2 rounded-2xl px-3 py-3 sm:col-span-1">
          <div className="text-xs text-muted">ИМТ</div>
          <div className="font-display text-lg font-semibold tabular-nums">{index != null ? index.toFixed(1) : "—"}</div>
          <div className="text-xs text-muted">{index != null ? bmiLabel(index) : heightCm ? "" : "нужен рост"}</div>
        </div>
      </div>

      {progress && (
        <div className="island mt-2 rounded-2xl p-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted">До цели</span>
            <span className="font-display font-semibold text-ice tabular-nums">
              {progress.pct}% · ещё {progress.left.toFixed(1)} кг
            </span>
          </div>
          <div className="bar">
            <span style={{ width: `${progress.pct}%` }} />
          </div>
        </div>
      )}

      <div className="mt-2 grid gap-2 lg:grid-cols-5">
        <div className="island rounded-2xl p-3 lg:col-span-3">
          <p className="mb-2 text-sm text-muted">Последние замеры</p>
          <div className="h-56">
            {points.length === 0 ? (
              <div className="grid h-full place-items-center text-sm text-muted">График появится после первого взвешивания</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={points} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="weight-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-ice)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--color-ice)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="label" tick={{ fill: "var(--color-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis
                    domain={["dataMin - 1", "dataMax + 1"]}
                    tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={36}
                  />
                  <Tooltip content={<WeightTip />} />
                  {goalWeight != null && (
                    <ReferenceLine
                      y={goalWeight}
                      stroke="var(--color-gold)"
                      strokeDasharray="4 4"
                      label={{ value: "цель", fill: "var(--color-gold)", fontSize: 12, position: "insideTopRight" }}
                    />
                  )}
                  <Area
                    type="monotone"
                    dataKey="weight"
                    stroke="var(--color-ice-strong)"
                    strokeWidth={2.5}
                    fill="url(#weight-fill)"
                    dot={{ r: 3, fill: "var(--color-ink)", stroke: "var(--color-ice)", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
        <div className="island max-h-72 overflow-auto rounded-2xl p-3 lg:col-span-2">
          <p className="mb-2 text-sm text-muted">История</p>
          {weights.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">Нет замеров</p>
          ) : (
            <ul className="grid gap-2">
              {[...weights].reverse().map((item) => (
                <li key={item.date} className="flex items-center justify-between gap-2 rounded-xl px-1">
                  <span className="text-sm text-muted">{shortDate(item.date)}</span>
                  <span className="flex items-center gap-2">
                    <span className="font-display font-semibold tabular-nums">{item.weight.toFixed(1)} кг</span>
                    <button
                      type="button"
                      aria-label={`Удалить замер ${shortDate(item.date)}`}
                      onClick={() => removeWeight(item.date)}
                      className="press grid size-11 place-items-center text-muted"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
  accent = false,
  action,
  onAction,
}: {
  label: string;
  value: string;
  accent?: boolean;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="island rounded-2xl px-3 py-3">
      <div className="flex items-center justify-between text-xs text-muted">
        <span>{label}</span>
        {action && onAction ? (
          <button type="button" onClick={onAction} className="font-semibold text-ice">
            {action}
          </button>
        ) : null}
      </div>
      <div className={`font-display text-lg font-semibold tabular-nums ${accent ? "text-ice" : ""}`}>{value}</div>
    </div>
  );
}

function WeightTip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { value?: number; payload?: { label?: string } }[];
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0];
  return (
    <div className="rounded-xl px-3 py-2 text-sm shadow-none" style={{ background: "var(--tip-bg)", color: "var(--color-fg)" }}>
      <div className="text-muted">{point?.payload?.label}</div>
      <div className="font-display font-semibold tabular-nums">{Number(point?.value ?? 0).toFixed(1)} кг</div>
    </div>
  );
}
