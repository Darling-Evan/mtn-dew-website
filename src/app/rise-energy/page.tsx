import type { Metadata } from "next";
import CatalogPage from "@/components/CatalogPage";
import { riseEnergies } from "@/data/rise-energy";

export const metadata: Metadata = {
  title: "Rise Energy",
  description: "Mountain Dew Rise Energy flavors.",
};

export default function RiseEnergyPage() {
  return (
    <CatalogPage
      items={riseEnergies}
      title="Mountain Dew Rise Energy"
      titleClassName="text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.8)] drop-shadow-[0_0_30px_rgba(192,132,252,0.6)]"
      logoSrc="/mtndewriselogo.png"
      logoAlt="Rise Energy Logo"
      logoClassName="relative w-96 h-48"
      borderColor="border-purple-400/20"
      footerHint="mountain dew rise energy - more flavors to come!"
      footerClassName="text-purple-400/70"
    />
  );
}
