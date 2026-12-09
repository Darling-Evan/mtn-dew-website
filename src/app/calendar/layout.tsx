import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Calendar",
  description: "A snapshot of Mountain Dew's 2025 limited releases.",
};

export default function CalendarLayout({ children }: { children: ReactNode }) {
  return children;
}
