"use client";

import * as React from "react";
import HalftoneWordmarkFooter, {
  type FooterColumn,
} from "@/components/ui/halftone-wordmark-footer";
import { FOOTER_COLUMNS, SITE_INFO } from "@/lib/constants";
import { useMotionState } from "@/components/system/motion-context";
import { usePageTransition } from "@/components/system/transition-context";

const COLUMNS: FooterColumn[] = [
  {
    title: "Navigate",
    links: FOOTER_COLUMNS.navigate.map((item) => ({
      label: item.label,
      href: item.href,
      external: false,
    })),
  },
  {
    title: "Work",
    links: FOOTER_COLUMNS.work.map((item) => ({
      label: item.label,
      href: item.href,
      external: true,
    })),
  },
  {
    title: "Connect",
    links: FOOTER_COLUMNS.connect.map((item) => ({
      label: item.label,
      href: item.href,
      external: item.external,
    })),
  },
];

export function Footer() {
  const { scrollTo } = useMotionState();
  const { navigate } = usePageTransition();
  const [karachiTime, setKarachiTime] = React.useState("00:00:00");

  React.useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const update = () => {
      setKarachiTime(formatter.format(new Date()));
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleLinkClick = React.useCallback(
    (href: string, event: React.MouseEvent<HTMLAnchorElement>) => {
      if (
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      navigate(href, href === "/motion" ? "Motionverse" : "Home");
    },
    [navigate]
  );

  return (
    <HalftoneWordmarkFooter
      wordmark="FAIZ"
      label={SITE_INFO.name}
      meta={`Karachi PKT ${karachiTime}`}
      columns={COLUMNS}
      backToTop
      onBackToTop={() => scrollTo(0, { duration: 1.6 })}
      onLinkClick={handleLinkClick}
      preset="night"
      palette={{
        background: "#0D0F0E",
        ink: "#F3F0EB",
        warm: "#A68A73",
      }}
      dotGap={4.5}
      radius={120}
      crop={0}
      grain={0.25}
      fontFamily="var(--font-bodoni-moda), Georgia, serif"
      fontWeight={800}
      monoFamily="var(--font-ibm-plex-mono), monospace"
      height="620px"
    />
  );
}
