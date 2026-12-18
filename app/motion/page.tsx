import type { Metadata } from "next";
import { Albert_Sans, Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import { MotionLabView } from "@/components/motion/motion-lab-view";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
  weight: ["400", "500", "600"],
  display: "swap",
});

const albertSans = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-albert-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Motionverse by Faiz Khan",
  description:
    "Interactive AI animation showcase Motionverse featuring halftone typography and 3D hero orbits and scroll scrubbed cinema by Faiz Khan.",
};

export default function MotionPage() {
  return (
    <div
      className={`${hankenGrotesk.variable} ${albertSans.variable} ${instrumentSerif.variable}`}
    >
      <MotionLabView />
    </div>
  );
}
