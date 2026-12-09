import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Baja Blast" };

export default function BajaBlastLayout({ children }: { children: ReactNode }) {
  return children;
}
