import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Liquor",
  description: "Hard Mountain Dew flavors. 21 and over.",
};

export default function LiquorLayout({ children }: { children: ReactNode }) {
  return children;
}
