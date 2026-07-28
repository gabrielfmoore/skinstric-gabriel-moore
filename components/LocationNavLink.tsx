"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLabelClassName } from "@/lib/navStyles";
import styles from "./LocationNavLink.module.css";

interface LocationNavLinkProps {
  href: string;
  children: React.ReactNode;
}

export const LocationNavLink = ({ href, children }: LocationNavLinkProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      data-entrance="nav-intro"
      className={`${styles.link} ${navLabelClassName}`}
      aria-current={isActive ? "page" : undefined}
    >
      <span aria-hidden="true" className={`${styles.bracket} ${styles.bracketLeft}`} />
      <span className={styles.label}>{children}</span>
      <span aria-hidden="true" className={`${styles.bracket} ${styles.bracketRight}`} />
    </Link>
  );
};
