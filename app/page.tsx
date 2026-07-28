"use client";

import { useLayoutEffect, useState } from "react";
import { HeroHeadline } from "@/components/HeroHeadline";
import { HomeTagline } from "@/components/HomeTagline";
import { LoadingDiamondField } from "@/components/LoadingDiamondField";
import { SideHoverCTA } from "@/components/SideHoverCTA";
import { hasHomeLoaded, markHomeLoaded } from "@/lib/homeLoading";

const Home = () => {
  const [isReady, setIsReady] = useState(false);
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);

  useLayoutEffect(() => {
    if (hasHomeLoaded()) {
      setIsReady(true);
      document.body.setAttribute("data-home-return", "");
      return () => {
        document.body.removeAttribute("data-home-ready");
        document.body.removeAttribute("data-home-return");
      };
    }

    document.body.setAttribute("data-home-loading", "");

    return () => {
      document.body.removeAttribute("data-home-loading");
      document.body.removeAttribute("data-home-ready");
    };
  }, []);

  useLayoutEffect(() => {
    if (!isReady) {
      return;
    }

    document.body.removeAttribute("data-home-loading");
    document.body.setAttribute("data-home-ready", "");
  }, [isReady]);

  const handleLoadComplete = () => {
    markHomeLoaded();
    setIsReady(true);
  };

  const showLoader = !isReady && !hasHomeLoaded();

  return (
    <>
      {showLoader ? <LoadingDiamondField onComplete={handleLoadComplete} /> : null}

      <main className={isReady ? "relative flex flex-1 flex-col" : "hidden"} aria-hidden={!isReady}>
        <HeroHeadline hoveredSide={hoveredSide} />
        <SideHoverCTA
          side="left"
          label="Discover A.I."
          href="/"
          isOffScreen={hoveredSide === "right"}
          onHoverStart={() => setHoveredSide("left")}
          onHoverEnd={() => setHoveredSide(null)}
        />
        <SideHoverCTA
          side="right"
          label="Take Test"
          href="/introduction"
          isOffScreen={hoveredSide === "left"}
          onHoverStart={() => setHoveredSide("right")}
          onHoverEnd={() => setHoveredSide(null)}
        />
        <HomeTagline />
      </main>
    </>
  );
};

export default Home;
