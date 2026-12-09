import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Dew USA" };

export default function DewUsaLayout({ children }: { children: ReactNode }) {
  return children;
}
