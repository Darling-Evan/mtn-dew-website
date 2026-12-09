import type { Metadata } from "next";
import CatalogPage from "@/components/CatalogPage";
import { amps } from "@/data/amp";

export const metadata: Metadata = {
  title: "AMP",
  description: "Mountain Dew AMP flavors.",
};

export default function AMPPage() {
  return (
    <CatalogPage
      items={amps}
      title="Mountain Dew AMP"
      titleClassName="text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.8)] drop-shadow-[0_0_30px_rgba(96,165,250,0.6)]"
      logoSrc="/amplogo.png"
      logoAlt="AMP Logo"
      logoClassName="relative w-96 h-48"
      borderColor="border-blue-400/20"
      footerHint="mountain dew amp - more flavors to come!"
      footerClassName="text-blue-400/70"
    />
  );
}
