import type { Metadata } from "next";
import CatalogPage from "@/components/CatalogPage";
import { kickstarts } from "@/data/kickstart";

export const metadata: Metadata = {
  title: "Kickstart",
  description: "Mountain Dew Kickstart flavors.",
};

export default function KickstartPage() {
  return (
    <CatalogPage
      items={kickstarts}
      title="Mountain Dew Kickstart"
      titleClassName="text-orange-400 drop-shadow-[0_0_15px_rgba(251,146,60,0.8)] drop-shadow-[0_0_30px_rgba(251,146,60,0.6)]"
      logoSrc="/kickstartlogo.png"
      logoAlt="Kickstart Logo"
      logoClassName="relative w-96 h-48"
      borderColor="border-orange-400/20"
      footerHint="mountain dew kickstart - more flavors to come!"
      footerClassName="text-orange-400/70"
    />
  );
}
