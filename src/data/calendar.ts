export type Month =
  | "January"
  | "February"
  | "March"
  | "April"
  | "May"
  | "June"
  | "July"
  | "August"
  | "September"
  | "October"
  | "November"
  | "December";

export type Release = {
  name: string;
  date: string;
  image?: string;
  link?: string;
};

export const months: Month[] = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const releases: Partial<Record<Month, Release[]>> = {
  April: [
    {
      name: "Baja Cabo Citrus & Baja Cabo Citrus Zero Sugar",
      date: "April 21st",
      image: "/cabocitrus.png",
      link: "https://www.mountaindew.com/news/introducing-mountain-dew-baja-cabo-citrus",
    },
  ],
  May: [
    {
      name: "Mango Rush - Little Caesars Exclusive",
      date: "May 5th",
      image: "/mangorush.png",
      link: "https://www.foodandwine.com/mountain-dew-little-caesars-mango-rush-flavor-11717938",
    },
  ],
  June: [
    {
      name: "Summer Freeze & Summer Freeze Zero Sugar",
      date: "June 2025",
      image: "/mtndew_summer_freeze_2.png",
      link: "https://mountaindew.fandom.com/wiki/Summer_Freeze",
    },
    {
      name: "Dragon Fruit",
      date: "June 2025",
      image: "/dragonfruit.png",
      link: "https://www.reddit.com/r/mountaindew/comments/1i9sqe9/dragonfruit_is_launching_in_walmart_in_june/",
    },
  ],
  July: [
    {
      name: "HoneyDEW - available at Maverik and some other chains TBD",
      date: "July 2025",
      image: "/honeydew.png",
      link: "https://mountaindew.fandom.com/wiki/HoneyDEW",
    },
  ],
  September: [
    {
      name: "Trolli Cherry Lemon - Replacing VooDew",
      date: "September-November 2025",
      image: "/trollicherrylemon.png",
      link: "https://mountaindew.fandom.com/wiki/Trolli_(Cherry-Lemon)",
    },
    {
      name: "Citrus Cherry & Citrus Cherry (Zero Sugar)",
      date: "September-November 2025",
      image: "/citruscherryreturns.png",
      link: "https://www.reddit.com/r/mountaindew/comments/1er7k58/citrus_cherry_returns_in_2025_with_zero_sugar/",
    },
  ],
};
