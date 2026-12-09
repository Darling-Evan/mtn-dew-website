import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Pitch Black" };

export default function PitchBlackLayout({ children }: { children: ReactNode }) {
  return children;
}
