import type { Metadata } from "next";
import CatalogPage from "@/components/CatalogPage";
import { flavors } from "@/data/flavors";

export const metadata: Metadata = {
  title: "Flavors",
  description: "A fan archive of Mountain Dew flavors, from Original to the limited drops.",
};

export default function FlavorsPage() {
  return (
    <CatalogPage
      items={flavors}
      title="Mountain Dew Flavors"
      titleClassName="text-[#56BC47] drop-shadow-[0_0_15px_rgba(86,188,71,0.8)] drop-shadow-[0_0_30px_rgba(86,188,71,0.6)]"
      logoSrc="/favicon.ico"
      logoAlt="Mountain Dew"
      borderColor="border-lime-400/20"
      footerHint="mountain dew - more flavors to come!"
      footerClassName="text-lime-400/70"
    />
  );
}
