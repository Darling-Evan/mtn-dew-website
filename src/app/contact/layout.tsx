import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a note about the Mountain Dew fan site.",
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
