import { useLayoutEffect } from "react";

type AnimationStage = "loading" | "ready" | "return";
type PageType = "home" | "intro";

export const usePageAnimation = (page: PageType, stage: AnimationStage) => {
  useLayoutEffect(() => {
    const attr = page === "home" ? "data-home" : "data-intro";
    document.body.setAttribute(attr, stage);

    return () => {
      document.body.removeAttribute(attr);
    };
  }, [page, stage]);
};
