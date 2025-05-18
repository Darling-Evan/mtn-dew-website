"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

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
        name: "Baja Cabo Citrus",
        date: "April 21st",
        image: "/cabocitrus.png",
        link: "https://www.mountaindew.com/news/introducing-mountain-dew-baja-cabo-citrus",
      },
    ],
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#56BC47" }}>
      <div className="pt-20 sm:pt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
            Mountain Dew Release Calendar 2025
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {months.map((month) => (
              <div
                key={month}
                className="bg-[#27632a] rounded-lg p-4 sm:p-6 shadow-lg hover:bg-[#19401a] transition-colors"
              >
                <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
                  {month}
                </h2>
                {releases[month] ? (
                  <ul className="space-y-4">
                    {releases[month].map((release: Release, index: number) => (
                      <li
                        key={index}
                        className="bg-green-700/50 rounded-lg overflow-hidden hover:bg-green-700/60 transition-colors"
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
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-green-300/70">No releases scheduled</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
