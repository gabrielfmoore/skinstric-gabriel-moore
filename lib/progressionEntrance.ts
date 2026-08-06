let armed = false;
let renderGate: boolean | null = null;

const LOAD_KEY = "skinstric_prog_load";

export const armProgressionEntrance = () => {
  armed = true;
};

/** True for refresh/direct load, or when armed before navigation. Shared across sibling buttons in one render. */
export const takeProgressionEntrance = (): boolean => {
  if (typeof window === "undefined") return false;
  if (renderGate !== null) return renderGate;

  const token = String(performance.timeOrigin);
  const markSeen = () => {
    // Defer so React Strict Mode remount still sees a fresh load
    requestAnimationFrame(() => {
      sessionStorage.setItem(LOAD_KEY, token);
    });
  };

  if (armed) {
    armed = false;
    renderGate = true;
    markSeen();
  } else {
    const seen = sessionStorage.getItem(LOAD_KEY);
    renderGate = seen !== token;
    if (renderGate) markSeen();
  }

  queueMicrotask(() => {
    renderGate = null;
  });

  return renderGate;
};
