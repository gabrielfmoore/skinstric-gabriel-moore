"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { HeroHeadline } from "@/components/HeroHeadline";
import { HomeTagline } from "@/components/HomeTagline";
import { LoadingDiamondField } from "@/components/LoadingDiamondField";
import { SideHoverCTA } from "@/components/SideHoverCTA";
import { homeLoaded, markHomeLoaded } from "@/lib/homeLoading";

const Home = () => {
  const [ready, setReady] = useState(false);
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);

  useLayoutEffect(() => {
    const stage = homeLoaded ? "return" : "loading";
    document.body.dataset.home = stage;

    if (homeLoaded) {
      setReady(true);
    }

    return () => {
      delete document.body.dataset.home;
    };
  }, []);

  useLayoutEffect(() => {
    if (ready) {
      document.body.dataset.home = "ready";
    }
  }, [ready]);

  const handleLoadComplete = useCallback(() => {
    markHomeLoaded();
    setReady(true);
  }, []);

  const showLoader = !ready && !homeLoaded;

  return (
    <>
      {showLoader && <LoadingDiamondField onComplete={handleLoadComplete} />}

      <main className={ready ? "relative flex flex-1 flex-col" : "hidden"} aria-hidden={!ready}>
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
