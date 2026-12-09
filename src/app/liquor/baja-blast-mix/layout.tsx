import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Baja Blast Mix" };

export default function BajaBlastMixLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
