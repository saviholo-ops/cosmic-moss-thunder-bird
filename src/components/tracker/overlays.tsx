import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { readableDate, todayISO } from "@/lib/fitness/dates";
import { fileToAvatar } from "@/lib/fitness/avatar";
import { allTitles } from "@/lib/fitness/ladders";
import { analyzeWorkouts, unlockedTitles, type ActivityId } from "@/lib/fitness/logic";
import { useTracker } from "@/lib/fitness/store";
import { tap } from "@/lib/fitness/feel";
import { activityIcon } from "./icons";

const ACTIVITIES: { id: ActivityId; label: string }[] = [
  { id: "gym", label: "Зал" },
  { id: "cardio", label: "Кардио" },
  { id: "home", label: "Дома" },
  { id: "mobility", label: "Йога" },
];

export function DayDialog() {
  const day = useTracker((s) => s.day);
  const workouts = useTracker((s) => s.workouts);
  const closeDay = useTracker((s) => s.closeDay);
  const upsert = useTracker((s) => s.upsertWorkout);
  const remove = useTracker((s) => s.removeWorkout);
  const showToast = useTracker((s) => s.showToast);
  const existing = day ? workouts[day] : undefined;
  const [activity, setActivity] = useState<ActivityId>(existing?.activity ?? "gym");
  const [note, setNote] = useState(existing?.note ?? "");

  useEffect(() => {
    if (!day) return;
    const workout = useTracker.getState().workouts[day];
    setActivity(workout?.activity ?? "gym");
    setNote(workout?.note ?? "");
  }, [day]);

  const future = day ? day > todayISO() : false;

  return (
    <Dialog.Root open={Boolean(day)} onOpenChange={(open) => !open && closeDay()}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className="glass sheet p-2">
          <div className="flex items-start justify-between gap-3 px-3 pt-3">
            <div>
              <Dialog.Title className="font-display text-xl font-semibold">
                {day ? readableDate(day) : "День"}
              </Dialog.Title>
              <Dialog.Description className="text-sm text-muted">{future ? "План на этот день" : "Тренировка за этот день"}</Dialog.Description>
            </div>
            <Dialog.Close className="press island grid size-11 place-items-center rounded-2xl" aria-label="Закрыть">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <div className="grid grid-cols-4 gap-2 p-3">
            {ACTIVITIES.map((item) => {
              const Icon = activityIcon[item.id];
              const active = activity === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivity(item.id)}
                  className={cn(
                    "press flex h-16 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold",
                    active ? "step-open" : "island text-muted",
                  )}
                >
                  <Icon className="size-5" />
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="px-3">
            <label className="block text-sm font-semibold" htmlFor="day-note">
              Заметка
            </label>
            <input
              id="day-note"
              value={note}
              maxLength={80}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Грудь и трицепс, легко"
              className="field mt-2"
            />
          </div>
          <div className="flex gap-2 p-3">
            <button
              type="button"
              className="press btn-ice h-12 flex-1 rounded-2xl font-semibold"
              onClick={() => {
                if (!day) return;
                tap();
                upsert(day, { activity, note: note.trim() });
                closeDay();
                showToast(future ? "План сохранён" : "День сохранён");
              }}
            >
              Сохранить
            </button>
            {existing && (
              <button
                type="button"
                className="press island h-12 rounded-2xl px-4 font-semibold"
                onClick={() => {
                  if (!day) return;
                  remove(day);
                  closeDay();
                  showToast("Запись удалена");
                }}
              >
                Удалить
              </button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function ProfileDialog() {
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
  const avatar = useTracker((s) => s.avatar);
  const setAvatar = useTracker((s) => s.setAvatar);
  const resetArmed = useTracker((s) => s.resetArmed);
  const armReset = useTracker((s) => s.armReset);
  const resetAll = useTracker((s) => s.resetAll);

  const [name, setName] = useState(userName);
  const [start, setStart] = useState(startWeight?.toString() ?? "");
  const [goal, setGoal] = useState(goalWeight?.toString() ?? "");
  const [height, setHeight] = useState(heightCm?.toString() ?? "");

  useEffect(() => {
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

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className="glass sheet p-2">
          <div className="flex items-start justify-between gap-3 px-3 pt-3">
            <div>
              <Dialog.Title className="font-display text-xl font-semibold">Профиль</Dialog.Title>
              <Dialog.Description className="text-sm text-muted">Ник, цель и звание рядом с именем.</Dialog.Description>
            </div>
            <Dialog.Close className="press island grid size-11 place-items-center rounded-2xl" aria-label="Закрыть">
              <X className="size-5" />
            </Dialog.Close>
          </div>

          <form
            className="grid gap-3 p-3"
            onSubmit={(event) => {
              event.preventDefault();
              const startValue = Number(start.replace(",", "."));
              const goalValue = Number(goal.replace(",", "."));
              const heightValue = Number(height);
              saveProfile({
                userName: name,
                startWeight: start.trim() && Number.isFinite(startValue) ? startValue : null,
                goalWeight: goal.trim() && Number.isFinite(goalValue) ? goalValue : null,
                heightCm: height.trim() && Number.isFinite(heightValue) ? heightValue : null,
              });
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">Аватар</span>
              <span className="flex items-center gap-2">
                <label className="press island flex h-10 cursor-pointer items-center rounded-xl px-3 text-sm font-semibold">
                  {avatar ? "Сменить" : "Загрузить"}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      event.target.value = "";
                      if (!file || !file.type.startsWith("image/")) return;
                      void fileToAvatar(file)
                        .then((url) => setAvatar(url))
                        .catch(() => useTracker.getState().showToast("Не удалось открыть фото"));
                    }}
                  />
                </label>
                {avatar && (
                  <button type="button" className="press text-sm font-semibold text-muted" onClick={() => setAvatar(null)}>
                    Убрать
                  </button>
                )}
              </span>
            </div>
            <label className="grid gap-1 text-sm font-semibold">
              Имя
              <input value={name} onChange={(event) => setName(event.target.value)} maxLength={24} className="field font-normal" />
            </label>
            <div className="grid grid-cols-3 gap-2">
              <label className="grid gap-1 text-xs font-semibold text-muted">
                Старт, кг
                <input value={start} inputMode="decimal" onChange={(event) => setStart(event.target.value)} className="field font-display tabular-nums" />
              </label>
              <label className="grid gap-1 text-xs font-semibold text-muted">
                Цель, кг
                <input value={goal} inputMode="decimal" onChange={(event) => setGoal(event.target.value)} className="field font-display tabular-nums" />
              </label>
              <label className="grid gap-1 text-xs font-semibold text-muted">
                Рост, см
                <input value={height} inputMode="numeric" onChange={(event) => setHeight(event.target.value)} className="field font-display tabular-nums" />
              </label>
            </div>
            <button type="submit" className="press btn-ice h-12 rounded-2xl font-semibold">
              Сохранить
            </button>
          </form>

          <div className="px-3 pb-3">
            <h3 className="mb-2 text-sm font-semibold">Звание у ника</h3>
            {owned.length === 0 ? (
              <p className="text-sm text-muted">Пока нет. Открой рекорд в достижениях — звания приходят каждые 10 кг.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    tap();
                    equipTitle(null);
                  }}
                  className={cn("press island h-10 rounded-xl px-3 text-sm font-semibold", !equipped && "step-open")}
                >
                  Без звания
                </button>
                {owned.map((title) => (
                  <button
                    key={title.id}
                    type="button"
                    onClick={() => {
                      tap();
                      equipTitle(title.id);
                    }}
                    className={cn(
                      "press h-10 rounded-xl px-3 text-sm font-semibold",
                      equipped === title.id ? "btn-gold" : "island",
                    )}
                  >
                    {title.name}
                    <span className="ml-1 font-normal opacity-70">{title.short}</span>
                  </button>
                ))}
              </div>
            )}
            <p className="mt-3 text-xs text-muted">Всего званий в игре: {titles.length}. Надевается одно.</p>
            <button
              type="button"
              onClick={() => (resetArmed ? resetAll() : armReset())}
              className="press mt-4 h-11 w-full rounded-2xl text-sm font-semibold text-muted"
            >
              {resetArmed ? "Нажми ещё раз — сотрётся всё" : "Сбросить прогресс"}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
