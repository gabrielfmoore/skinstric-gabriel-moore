"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { DiamondField } from "@/components/DiamondField";
import { HeroHeadline } from "@/components/HeroHeadline";
import { HomeTagline, TAGLINE_COPY } from "@/components/HomeTagline";
import { IconButton } from "@/components/IconButton";
import { LoadingDiamondField } from "@/components/LoadingDiamondField";
import { SideHoverCTA } from "@/components/SideHoverCTA";
import { homeLoaded, markHomeLoaded } from "@/lib/homeLoading";
import { armProgressionEntrance } from "@/lib/progressionEntrance";
import styles from "./page.module.css";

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
        <div className={styles.diamonds}>
          <DiamondField dark />
        </div>

        <div className={styles.hero}>
          <HeroHeadline hoveredSide={hoveredSide} />

          <div className={styles.compact} data-entrance="hero-compact">
            <p className={styles.subtext}>{TAGLINE_COPY}</p>
            <IconButton
              direction="right"
              label="Enter Experience"
              href="/introduction"
              onClick={() => armProgressionEntrance()}
            />
          </div>
        </div>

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
          armEntrance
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
