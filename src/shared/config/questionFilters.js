const difficultyLevels = [
  {
    value: "1-3",
    label: "1-3",
  },
  {
    value: "4-6",
    label: "4-6",
  },
  {
    value: "7-8",
    label: "7-8",
  },
  {
    value: "9-10",
    label: "9-10",
  },
];

const rating = [
  {
    value: "1",
    label: "1",
  },
  {
    value: "2",
    label: "2",
  },
  {
    value: "3",
    label: "3",
  },
  {
    value: "4",
    label: "4",
  },
  {
    value: "5",
    label: "5",
  },
];

const status = [
  {
    value: "Изученные",
    label: "Изученные",
  },
  {
    value: "Не изученные",
    label: "Не изученные",
  },
  {
    value: "Все",
    label: "Все",
  },
];

export const staticQuestionFilterGroups = [
  {
    title: "Уровень сложности",
    filterKey: "complexity",
    items: difficultyLevels,
  },
  {
    title: "Рейтинг",
    filterKey: "rate",
    items: rating,
  },
  {
    title: "Статус",
    filterKey: "status",
    items: status,
  },
];
