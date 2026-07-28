import { HomeNavLink } from "@/components/HomeNavLink";
import { LocationNavLink } from "@/components/LocationNavLink";

export const Nav = () => {
  return (
    <nav className="relative z-20 flex h-16 items-center bg-white" aria-label="Main">
      <div className="flex items-center gap-4 pl-8">
        <HomeNavLink />
        <LocationNavLink href="/introduction">Intro</LocationNavLink>
      </div>

      <button
        type="button"
        data-entrance="nav-enter-code"
        className="ml-auto mr-8 inline-flex h-8 w-[92px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap bg-black font-roobert text-[10px] font-semibold leading-4 tracking-[-0.02em] uppercase text-white transition-opacity hover:opacity-90"
      >
        Enter Code
      </button>
    </nav>
  );
};
