export const TIMINGS = {
  intro: {
    fieldExit: 850,
    diamondExit: 800,
    get homeExit() {
      return this.fieldExit + this.diamondExit;
    },
  },
  home: {
    loader: 4000,
    entrance: {
      logo: 600,
      headline: 700,
      nav: 700,
      stagger: 100,
    },
  },
  upload: {
    annotationFade: 200,
    navFade: 300,
    expand: 800,
    textFade: 400,
    tipsMove: 400,
    loader: 4000,
  },
} as const;

export const checkReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
