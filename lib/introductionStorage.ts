const NAME_KEY = "skinstric_name";
const LOCATION_KEY = "skinstric_location";

const LETTERS_ONLY_PATTERN = /^[a-zA-Z\s]+$/;

export const hasNonLetterCharacters = (value: string): boolean => {
  return /[^a-zA-Z\s]/.test(value);
};

export const isValidField = (value: string): boolean => {
  const trimmed = value.trim();
  return trimmed.length > 0 && LETTERS_ONLY_PATTERN.test(trimmed);
};

export const INVALID_FIELD_HINT = "Please use only letters";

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