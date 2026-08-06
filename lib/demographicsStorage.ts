import type { PhaseTwoData } from "./skinstricApi";

const KEY = "skinstric_demographics";

export type DemographicCategory = "race" | "age" | "gender";

export type SelectedDemographics = {
  race: string;
  age: string;
  gender: string;
};

export type StoredDemographics = {
  data: PhaseTwoData;
  selected: SelectedDemographics;
};

export const topLabel = (scores: Record<string, number>): string => {
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
};

export const saveDemographics = (data: PhaseTwoData): void => {
  const stored: StoredDemographics = {
    data,
    selected: {
      race: topLabel(data.race),
      age: topLabel(data.age),
      gender: topLabel(data.gender),
    },
  };
  localStorage.setItem(KEY, JSON.stringify(stored));
};

export const loadDemographics = (): StoredDemographics | null => {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  return JSON.parse(raw) as StoredDemographics;
};

export const updateSelected = (
  category: DemographicCategory,
  label: string,
): void => {
  const current = loadDemographics();
  if (!current) return;
  current.selected[category] = label;
  localStorage.setItem(KEY, JSON.stringify(current));
};

export const sortedScores = (scores: Record<string, number>) => {
  return Object.entries(scores)
    .map(([label, value]) => ({
      label,
      percent: Math.round(value * 100),
    }))
    .sort((a, b) => b.percent - a.percent);
};
