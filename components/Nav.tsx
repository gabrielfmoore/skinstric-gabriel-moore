import Link from "next/link";
import { LocationNavLink } from "@/components/LocationNavLink";
import { navLabelClassName } from "@/lib/navStyles";

export const Nav = () => {
  return (
    <nav className="flex h-16 items-center bg-white" aria-label="Main">
      <div className="flex items-center gap-4 pl-8">
        <Link href="/" className={`${navLabelClassName} text-black`}>
          Skinstric
        </Link>
        <LocationNavLink href="/introduction">Intro</LocationNavLink>
      </div>

      <button
        type="button"
        className="ml-auto mr-8 inline-flex h-8 w-[92px] shrink-0 items-center justify-center whitespace-nowrap bg-black font-roobert text-[10px] font-semibold leading-4 tracking-[-0.02em] uppercase text-white transition-opacity hover:opacity-90"
      >
        Enter Code
      </button>
    </nav>
  );
};
