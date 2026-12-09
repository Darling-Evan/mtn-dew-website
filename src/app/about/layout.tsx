import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "About",
  description: "How this fan-made Mountain Dew site was built.",
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
