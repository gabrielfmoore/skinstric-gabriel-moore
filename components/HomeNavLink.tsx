"use client";

import Link from "next/link";
import { clearIntroduction } from "@/lib/introductionStorage";
import { navLabelClassName } from "@/lib/navStyles";
import styles from "./HomeNavLink.module.css";

export const HomeNavLink = () => {
  return (
    <Link
      href="/"
      className={`${navLabelClassName} ${styles.link}`}
      data-entrance="logo"
      onClick={() => clearIntroduction()}
    >
      Skinstric
    </Link>
  );
};
