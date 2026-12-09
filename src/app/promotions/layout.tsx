import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Promotions",
  description: "Mountain Dew promotions this fan site was tracking.",
};

export default function PromotionsLayout({ children }: { children: ReactNode }) {
  return children;
}
