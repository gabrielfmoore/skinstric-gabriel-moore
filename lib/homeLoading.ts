const HOME_LOADING_KEY = "home-loading-complete";

export const hasHomeLoaded = (): boolean => {
  if (typeof window === "undefined") {
    return false;
  }

  return sessionStorage.getItem(HOME_LOADING_KEY) === "true";
};

export const markHomeLoaded = (): void => {
  sessionStorage.setItem(HOME_LOADING_KEY, "true");
};
