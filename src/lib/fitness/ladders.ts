export type CategoryId =
  | "bench"
  | "squat"
  | "deadlift"
  | "bicep"
  | "pullups"
  | "dips"
  | "ohp"
  | "tonnage"
  | "streak";

export type StepMetric = "record" | "streak" | "workouts";

export type Step = {
  value: number;
  label: string;
  detail: string;
  metric: StepMetric;
};

export type Rank = {
  value: number;
  name: string;
};

export type Ladder = {
  id: CategoryId;
  name: string;
  short: string;
  kind: "record" | "auto";
  unit: "kg" | "label";
  lead: string;
  steps: Step[];
  ranks: Rank[];
};

function kgSteps(start: number, end: number, step = 2.5): Step[] {
  const count = Math.round((end - start) / step);
  const steps: Step[] = [];
  for (let i = 0; i <= count; i += 1) {
    const value = +(start + i * step).toFixed(1);
    const label = Number.isInteger(value) ? String(value) : value.toFixed(1);
    steps.push({ value, label, detail: `${label} кг`, metric: "record" });
  }
  return steps;
}

function decadeRanks(start: number, end: number, names: string[]): Rank[] {
  const first = Math.ceil(start / 10) * 10;
  const values: number[] = [];
  for (let value = first; value <= end; value += 10) values.push(value);
  if (values.length !== names.length) {
    throw new Error(`Rank count mismatch: ${values.length} vs ${names.length}`);
  }
  return values.map((value, index) => ({ value, name: names[index]! }));
}

const benchRanks = decadeRanks(40, 120, [
  "Новичок",
  "Жимовик",
  "Грудник",
  "Плиточник",
  "Силач",
  "Тяжёлый",
  "Сотка",
  "Монстр",
  "Король жима",
]);

const squatRanks = decadeRanks(50, 150, [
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
  "Король приседа",
]);

const deadRanks = decadeRanks(60, 180, [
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
  "Король тяги",
]);

export const LADDERS: Ladder[] = [
  {
    id: "bench",
    name: "Жим лёжа",
    short: "Жим",
    kind: "record",
    unit: "kg",
    lead: "Нажми свой максимум. Всё, что легче, откроется само. Каждые 10 кг — звание к нику.",
    steps: kgSteps(40, 120),
    ranks: benchRanks,
  },
  {
    id: "squat",
    name: "Присед",
    short: "Присед",
    kind: "record",
    unit: "kg",
    lead: "Нажми свой максимум. Всё, что легче, откроется само. Каждые 10 кг — звание к нику.",
    steps: kgSteps(50, 150),
    ranks: squatRanks,
  },
  {
    id: "deadlift",
    name: "Становая тяга",
    short: "Тяга",
    kind: "record",
    unit: "kg",
    lead: "Нажми свой максимум. Всё, что легче, откроется само. Каждые 10 кг — звание к нику.",
    steps: kgSteps(60, 180),
    ranks: deadRanks,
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
      { value: 20, name: "Банки" },
      { value: 30, name: "Пик" },
      { value: 40, name: "Пушки" },
      { value: 50, name: "Горы" },
      { value: 60, name: "Король рук" },
      { value: 65, name: "Абсолют" },
    ],
  },
  {
    id: "pullups",
    name: "Подтягивания",
    short: "Турник",
    kind: "record",
    unit: "label",
    lead: "Выбери свой уровень. Всё, что ниже, откроется само.",
    steps: [5, 10, 15, 20].map((value) => ({
      value,
      label: `${value} раз`,
      detail: "Чистые повторения",
      metric: "record" as const,
    })),
    ranks: [
      { value: 5, name: "Хват" },
      { value: 10, name: "Турник" },
      { value: 15, name: "Крылья" },
      { value: 20, name: "Мастер" },
    ],
  },
  {
    id: "dips",
    name: "Брусья",
    short: "Брусья",
    kind: "record",
    unit: "label",
    lead: "Выбери свой уровень. Всё, что ниже, откроется само.",
    steps: [
      { value: 1, label: "15 раз", detail: "Своим весом" },
      { value: 2, label: "+10 кг", detail: "С отягощением" },
      { value: 3, label: "+20 кг", detail: "Тяжёлые брусья" },
      { value: 4, label: "+30 кг", detail: "Мощь трицепса" },
    ].map((step) => ({ ...step, metric: "record" as const })),
    ranks: [
      { value: 1, name: "Брусья" },
      { value: 2, name: "С весом" },
      { value: 3, name: "Тяжёлые" },
      { value: 4, name: "Горилла" },
    ],
  },
  {
    id: "ohp",
    name: "Жим стоя",
    short: "Жим стоя",
    kind: "record",
    unit: "kg",
    lead: "Выбери свой максимум. Всё, что легче, откроется само.",
    steps: [40, 50, 60].map((value) => ({
      value,
      label: `${value}`,
      detail: `${value} кг`,
      metric: "record" as const,
    })),
    ranks: [
      { value: 40, name: "Плечи" },
      { value: 50, name: "Армеец" },
      { value: 60, name: "Пушки плеч" },
    ],
  },
  {
    id: "tonnage",
    name: "Тоннаж",
    short: "Тоннаж",
    kind: "record",
    unit: "label",
    lead: "Отметь лучший тоннаж за одну тренировку. Меньшие пороги откроются тоже.",
    steps: [
      { value: 3, label: "3 тонны", detail: "За тренировку" },
      { value: 5, label: "5 тонн", detail: "За тренировку" },
      { value: 10, label: "10 тонн", detail: "За тренировку" },
    ].map((step) => ({ ...step, metric: "record" as const })),
    ranks: [
      { value: 3, name: "Тонна" },
      { value: 5, name: "Грузовик" },
      { value: 10, name: "Ракета" },
    ],
  },
  {
    id: "streak",
    name: "Стрики",
    short: "Стрик",
    kind: "auto",
    unit: "label",
    lead: "Считаются сами — по серии дней и числу тренировок. Звание можно надеть на ник.",
    steps: [
      { value: 1, label: "Первый подход", detail: "1 тренировка", metric: "workouts" },
      { value: 3, label: "Ритм 3 дня", detail: "Лучшая серия 3 дня", metric: "streak" },
      { value: 7, label: "Неделя железа", detail: "Лучшая серия 7 дней", metric: "streak" },
      { value: 14, label: "Две недели", detail: "Лучшая серия 14 дней", metric: "streak" },
      { value: 30, label: "Месяц силы", detail: "Лучшая серия 30 дней", metric: "streak" },
      { value: 50, label: "50 тренировок", detail: "Всего 50 занятий", metric: "workouts" },
      { value: 60, label: "Машина", detail: "Лучшая серия 60 дней", metric: "streak" },
      { value: 100, label: "Сотня дней", detail: "Лучшая серия 100 дней", metric: "streak" },
      { value: 180, label: "Полгода", detail: "Лучшая серия 180 дней", metric: "streak" },
      { value: 365, label: "Год титана", detail: "Лучшая серия 365 дней", metric: "streak" },
    ],
    ranks: [
      { value: 7, name: "В ритме" },
      { value: 30, name: "Железный" },
      { value: 100, name: "Сотня" },
      { value: 365, name: "Год титана" },
    ],
  },
];

export type Title = {
  id: string;
  category: CategoryId;
  value: number;
  name: string;
  categoryName: string;
  short: string;
};

export function titleId(category: CategoryId, value: number): string {
  return `${category}:${value}`;
}

export function allTitles(): Title[] {
  return LADDERS.flatMap((ladder) =>
    ladder.ranks.map((rank) => ({
      id: titleId(ladder.id, rank.value),
      category: ladder.id,
      value: rank.value,
      name: rank.name,
      categoryName: ladder.name,
      short: ladder.short,
    })),
  );
}

export function ladderById(id: CategoryId): Ladder {
  const ladder = LADDERS.find((item) => item.id === id);
  if (!ladder) throw new Error(`Unknown ladder ${id}`);
  return ladder;
}

export function titleById(id: string | null | undefined): Title | undefined {
  if (!id) return undefined;
  return allTitles().find((title) => title.id === id);
}

export type Band = {
  rank: Rank | null;
  steps: Step[];
};

export function bandsFor(ladder: Ladder): Band[] {
  if (ladder.unit !== "kg" || ladder.steps.length <= 8) {
    return [{ rank: null, steps: ladder.steps }];
  }
  const ranks = [...ladder.ranks].sort((a, b) => a.value - b.value);
  const bands: Band[] = [];
  const first = ranks[0]?.value ?? Infinity;
  const before = ladder.steps.filter((step) => step.value < first);
  if (before.length) bands.push({ rank: null, steps: before });
  ranks.forEach((rank, index) => {
    const next = ranks[index + 1]?.value ?? Infinity;
    const steps = ladder.steps.filter((step) => step.value >= rank.value && step.value < next);
    if (steps.length) bands.push({ rank, steps });
  });
  return bands;
}

export function formatKg(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}
