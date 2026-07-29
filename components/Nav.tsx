"use client";

import { usePathname } from "next/navigation";
import { HomeNavLink } from "@/components/HomeNavLink";
import { LocationNavLink } from "@/components/LocationNavLink";
import styles from "./Nav.module.css";

export const Nav = () => {
  const pathname = usePathname();
  const showSubheading = pathname === "/introduction" || pathname === "/upload";

  return (
    <>
      <nav className={styles.nav} aria-label="Main">
        <div className={styles.left}>
          <HomeNavLink />
          <LocationNavLink href="/introduction">Intro</LocationNavLink>
        </div>

        <button type="button" data-entrance="nav-enter-code" className={styles.enterCode}>
          Enter Code
        </button>
      </nav>

      {showSubheading && (
        <p className={styles.subheading} data-entrance="intro-subheading">
          To start analysis
        </p>
      )}
    </>
  );
};
