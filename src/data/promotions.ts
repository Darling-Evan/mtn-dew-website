export type Promotion = {
  id: number;
  title: string;
  description: string;
  image: string;
  validUntil?: string;
  externalUrl: string;
};

export const currentPromotions: Promotion[] = [
  {
    id: 1,
    title: "Did You Catch Kiss From A Lime on Game Day?",
    description: " ",
    image: "/mtn-dew-2025-superbowl-hero-news-hero.png",
    validUntil: "Superbowl",
    externalUrl:
      "https://www.mountaindew.com/news/did-you-catch-kiss-lime-game-day",
  },
  {
    id: 2,
    title: "New Flavor Alert",
    description: "Try the newest flavor: Mountain Dew Cabo Citrus",
    image: "/cabo_citrus.png",
    validUntil: "Summer 2025",
    externalUrl: "https://www.google.com/search?q=mountain+dew+cabo+citrus",
  },
  {
    id: 3,
    title: "Return of Summer Freeze Flavor",
    description: "Blast of Summer is back!",
    image: "/summer_freeze.png",
    validUntil: "Summer 2025",
    externalUrl: "https://www.google.com/search?q=summer+freeze",
  },
];
