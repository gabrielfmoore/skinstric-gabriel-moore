"use client";

import Link from "next/link";
import { clearIntroduction } from "@/lib/introductionStorage";
import { navLabelClassName } from "@/lib/navStyles";

export const HomeNavLink = () => {
  return (
    <Link
      href="/"
      className={`${navLabelClassName} text-black`}
      data-entrance="logo"
      onClick={() => clearIntroduction()}
    >
      Skinstric
    </Link>
  );
};
