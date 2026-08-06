"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { HomeNavLink } from "@/components/HomeNavLink";
import { LocationNavLink } from "@/components/LocationNavLink";
import styles from "./Nav.module.css";

export const Nav = () => {
  const pathname = usePathname();
  const start = pathname === "/introduction" || pathname === "/upload";
  const analysisHub = pathname === "/analysis-hub";
  const analysis = analysisHub || pathname === "/demographics";
  const demographics = pathname === "/demographics";

  const wasShowing = useRef(false);
  const revealSubheading = start && !wasShowing.current;

  useLayoutEffect(() => {
    wasShowing.current = start;
  }, [start]);

  return (
    <>
      <nav className={styles.nav} aria-label="Main">
        <div className={styles.left}>
          <HomeNavLink />
          <LocationNavLink href={analysis ? "/analysis-hub" : "/introduction"}>
            {analysis ? "Analysis" : "Intro"}
          </LocationNavLink>
        </div>

        {pathname === "/" && (
          <button type="button" data-entrance="nav-enter-code" className={styles.enterCode}>
            Enter Code
          </button>
        )}
      </nav>
      <div className={styles.navSpacer} aria-hidden="true" />

      {start && (
        <p
          className={styles.subheading}
          data-entrance="intro-subheading"
          data-reveal={revealSubheading ? "" : undefined}
        >
          To start analysis
        </p>
      )}

      {analysisHub && (
        <div className={styles.analysisHeader}>
          <p className={styles.analysisTitle}>A. I. Analysis</p>
          <p className={styles.analysisHint}>
            A. I. has estimated the following.
            <br />
            Fix estimated information if needed.
          </p>
        </div>
      )}
      {demographics && (
        <div className={styles.demographicsHeader}>
          <p className={styles.demographicsTitle}>A.I. Analysis</p>
          <p className={styles.demographicsSubtitle}>Demographics</p>
          <p className={styles.demographicsHint}>
            Predicted race & age
          </p>
        </div>
      )}
    </>
  );
};
