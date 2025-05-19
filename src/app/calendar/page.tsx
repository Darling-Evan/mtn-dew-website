"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Month =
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

interface Release {
  name: string;
  date: string;
  image?: string;
  link?: string;
}

interface Releases {
  [key: string]: Release[];
}

const CalendarPage = () => {
  const months: Month[] = [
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

  const releases: Releases = {
    April: [
      {
        name: "Baja Cabo Citrus & Baja Cabo Citrus Zero Sugar",
        date: "April 21st",
        image: "./cabocitrus.png",
        link: "https://www.mountaindew.com/news/introducing-mountain-dew-baja-cabo-citrus",
      },
    ],
    May: [
      {
        name: "Mango Rush - Little Ceasers Exclusive",
        date: "May 5th",
        image: "./mangorush.png",
        link: "https://www.foodandwine.com/mountain-dew-little-caesars-mango-rush-flavor-11717938",
      },
    ],
    June: [
      {
        name: "Summer Freeze & Summer Freeze Zero Sugar",
        date: "June 2025",
        image: "./mtndew_summer_freeze_2.png",
        link: "https://mountaindew.fandom.com/wiki/Summer_Freeze#:~:text=2025%20Limited%2DTime%20store%20release,-On%20October%2019th&text=Instead%2C%20Summer%20Freeze%2C%20with%20its,variant%20called%20%22Summer%20Sparkler.%22",
      },
      {
        name: "Dragon Fruit",
        date: "June 2025",
        image: "./dragonfruit.png",
        link: "https://www.reddit.com/r/mountaindew/comments/1i9sqe9/dragonfruit_is_launching_in_walmart_in_june/",
      },
    ],
    July: [
      {
        name: "HoneyDEW - available at Maverik and some other chains TBD",
        date: "July 2025",
        image: "./honeydew.png",
        link: "https://mountaindew.fandom.com/wiki/HoneyDEW",
      },
    ],
    September: [
      {
        name: "Trolli Cherry Lemon - Replacing VooDew",
        date: "September-November 2025",
        image: "./trollicherrylemon.png",
        link: "https://mountaindew.fandom.com/wiki/Trolli_(Cherry-Lemon)",
      },
      {
        name: "Citrus Cherry & Citrus Cherry (Zero Sugar)",
        date: "September-November 2025",
        image: "./citruscherryreturns.png",
        link: "https://www.reddit.com/r/mountaindew/comments/1er7k58/citrus_cherry_returns_in_2025_with_zero_sugar/",
      },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const monthVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const releaseVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#56BC47" }}>
      <div className="pt-20 sm:pt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl font-bold mb-8 text-center text-white"
          >
            Mountain Dew Release Calendar 2025
          </motion.h1>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {months.map((month) => (
              <motion.div
                key={month}
                variants={monthVariants}
                className="bg-[#27632a] rounded-lg p-4 sm:p-6 shadow-lg hover:bg-[#19401a] transition-colors"
              >
                <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
                  {month}
                </h2>
                {releases[month] ? (
                  <ul className="space-y-4">
                    {releases[month].map((release: Release, index: number) => (
                      <motion.li
                        key={index}
                        variants={releaseVariants}
                        className="bg-green-700/50 rounded-lg overflow-hidden hover:bg-green-700/80 transition-colors"
                      >
                        <Link
                          href={release.link || "#"}
                          target={release.link ? "_blank" : undefined}
                          rel={release.link ? "noopener noreferrer" : undefined}
                          className="block"
                        >
                          <div className="relative h-48 w-full">
                            {release.image && (
                              <Image
                                src={release.image}
                                alt={release.name}
                                fill
                                className="object-contain p-4"
                              />
                            )}
                          </div>
                          <div className="p-4">
                            <h3 className="text-lg font-semibold text-lime-400">
                              {release.name}
                            </h3>
                            <p className="text-green-200">{release.date}</p>
                          </div>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                ) : (
                  <motion.p
                    variants={releaseVariants}
                    className="text-green-300/70"
                  >
                    No releases scheduled
                  </motion.p>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
