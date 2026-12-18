"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { TransitionLink } from "@/components/system/transition-context";
import { Magnetic } from "@/components/system/magnetic";

function FaizTightLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <circle cx="18" cy="18" r="17" fill="#0D0F0E" />
        <path
          d="M12.5 10.5H24.5V14.2H16.6V17.4H22.8V21H16.6V26.5H12.5V10.5Z"
          fill="#F3F0EB"
        />
        <circle cx="24" cy="24.2" r="2.6" fill="#A68A73" />
      </svg>
      <span className="font-serif text-[23px] font-bold tracking-[-0.04em] text-[#0D0F0E]">
        Faiz<span className="text-[#6E503B]">.</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = React.useState<string | null>(null);
  const [activeAnchor, setActiveAnchor] = React.useState<string>("/");
  const menuOpen = openPath === pathname;

  const isLinkActive = (href: string) => {
    if (pathname === "/motion") return href === "/motion";
    return activeAnchor === href;
  };

  return (
    <header
      id="site-navbar"
      className="fixed inset-x-0 top-0 z-40 border-b border-[#DAD6CF] bg-[#F3F0EB] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        <TransitionLink
          href="/"
          pageLabel="Home"
          onClick={() => setActiveAnchor("/")}
          className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E503B]"
        >
          <FaizTightLogo />
        </TransitionLink>

        {/* Reference-inspired pill navigation bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full border border-[#3A281E] bg-[#1F1F1D] p-1 md:flex lg:gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item.href);

            return (
              <TransitionLink
                key={item.label}
                href={item.href}
                pageLabel={item.href === "/motion" ? "Motionverse" : "Home"}
                onClick={() => setActiveAnchor(item.href)}
                className={cn(
                  "whitespace-nowrap rounded-full px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A73] lg:px-4 lg:text-[11px] lg:tracking-[0.15em]",
                  active
                    ? "bg-[#0D0F0E] text-[#F3F0EB]"
                    : "text-[#DAD6CF] hover:bg-[#3A281E]/70 hover:text-[#F3F0EB]"
                )}
              >
                {item.label}
              </TransitionLink>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {/* Reference-inspired pill CTA routed directly to Faiz WhatsApp */}
          <Magnetic className="hidden md:inline-block" strength={0.22}>
            <a
              href={SITE_INFO.whatsappPrefillUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visit"
              aria-label="Message Faiz on WhatsApp"
              className="group inline-flex h-10 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-[#1F1F1D] bg-[#F3F0EB] py-1 pl-4 pr-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#0D0F0E] transition-colors duration-300 hover:border-[#6E503B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E503B] lg:h-11 lg:gap-3 lg:pl-5 lg:pr-1.5 lg:text-[11px] lg:tracking-[0.14em]"
            >
              <span>Message Me</span>
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0D0F0E] text-[#F3F0EB] transition-colors duration-300 group-hover:bg-[#6E503B] lg:h-8 lg:w-8">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </Magnetic>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DAD6CF] bg-[#F3F0EB] text-[#0D0F0E] transition-colors duration-300 hover:border-[#6E503B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E503B] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#DAD6CF] bg-[#F3F0EB] px-6 py-6 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <TransitionLink
                key={item.label}
                href={item.href}
                pageLabel={item.href === "/motion" ? "Motionverse" : "Home"}
                onClick={() => {
                  setActiveAnchor(item.href);
                  setOpenPath(null);
                }}
                className="border-b border-[#DAD6CF] pb-3 font-serif text-2xl text-[#0D0F0E] transition-colors duration-300 hover:text-[#6E503B]"
              >
                {item.label}
              </TransitionLink>
            ))}
            <a
              href={SITE_INFO.whatsappPrefillUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpenPath(null)}
              className="mt-2 inline-flex h-12 items-center justify-between rounded-full border border-[#1F1F1D] bg-[#0D0F0E] px-5 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F0EB]"
            >
              <span>Message Me</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
