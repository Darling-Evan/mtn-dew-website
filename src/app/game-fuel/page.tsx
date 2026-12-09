import type { Metadata } from "next";
import CatalogPage from "@/components/CatalogPage";
import { gameFuels } from "@/data/game-fuel";

export const metadata: Metadata = {
  title: "Game Fuel",
  description: "Mountain Dew Game Fuel flavors.",
};

export default function GameFuelPage() {
  return (
    <CatalogPage
      items={gameFuels}
      title="Mountain Dew Game Fuel"
      titleClassName="text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.8)] drop-shadow-[0_0_30px_rgba(248,113,113,0.6)]"
      logoSrc="/gamefuellogo.png"
      logoAlt="Game Fuel Logo"
      logoClassName="relative w-96 h-48"
      borderColor="border-red-400/20"
      footerHint="mountain dew game fuel - more flavors to come!"
      footerClassName="text-red-400/70"
    />
  );
}
