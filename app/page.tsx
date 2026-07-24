"use client";

import { useState } from "react";
import { HeroHeadline } from "@/components/HeroHeadline";
import { Nav } from "@/components/Nav";
import { SideHoverCTA } from "@/components/SideHoverCTA";

const Home = () => {
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);

  return (
    <main className="relative flex flex-1 flex-col">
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
    </main>
  );
};

export default Home;
