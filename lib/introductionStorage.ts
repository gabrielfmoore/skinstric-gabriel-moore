const NAME_KEY = "skinstric_name";
const LOCATION_KEY = "skinstric_location";

export const isValidField = (value: string): boolean => {
  const trimmed = value.trim();
  return trimmed.length > 0 && !/\d/.test(trimmed);
};

export const saveName = (name: string): void => {
  localStorage.setItem(NAME_KEY, name.trim());
};

export const saveLocation = (location: string): void => {
  localStorage.setItem(LOCATION_KEY, location.trim());
};

export const loadName = (): string => {
  return localStorage.getItem(NAME_KEY) ?? "";
};

export const loadLocation = (): string => {
  return localStorage.getItem(LOCATION_KEY) ?? "";
};

export const clearIntroduction = () => {
  localStorage.removeItem(NAME_KEY);
  localStorage.removeItem(LOCATION_KEY);
};