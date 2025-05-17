"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useMemo } from "react";
import MountainBackground from "@/components/MountainBackground";
import Link from "next/link";

const flavors = [
  {
    name: "Original Flavor",
    description:
      "The classic citrus-flavored carbonated soft drink that started it all. Experience the electrifying taste that's been quenching thirsts since 1940. (the best)",
    image: "/images/flavors/mountain-dew-bottle.png",
    color: "from-lime-400 to-lime-600",
    textColor: "text-lime-400",
    didYouKnow:
      "Mountain Dew was first created in 1940 by Barney and Ally Hartman in Tennessee. The name 'Mountain Dew' was originally a slang term for moonshine! It was actually intended to be a mixer for moonshine as well, but it was so good that it became a popular drink on its own.",
  },
  {
    name: "Original - Diet",
    description: "The zero-calorie diet alternative to the original. (mid)",
    image: "/images/flavors/mtndew-original-diet.png",
    color: "from-lime-400 to-lime-600",
    textColor: "text-lime-400",
    didYouKnow:
      "Diet Mountain Dew was introduced in 1984 as a zero-calorie alternative to the original. It maintains the same bold citrus flavor but uses aspartame and acesulfame potassium as sweeteners instead of high fructose corn syrup. It quickly became one of the most popular diet sodas on the market!",
  },
  {
    name: "Original - Zero Sugar",
    description: "The zero sugar original flavor. (actually pretty good)",
    image: "/images/flavors/mtndew-original-zero-sugar.png",
    color: "from-lime-400 to-lime-600",
    textColor: "text-lime-400",
    didYouKnow:
      "Zero Sugar Mountain Dew was introduced in 2020 as a zero-calorie alternative to the original. It still features the same bold citrus flavor but without the sugar, instead using aspartame and sucralose as sweeteners.",
  },
  {
    name: "Baja Blast",
    description:
      "The tropical citrus-flavored soda. (You know, the one we all love.)",
    image: "/images/flavors/FullSize_Baja.png",
    textColor: "text-teal-400",
    didYouKnow:
      "Baja Blast was first introduced in 2004 as a tropical citrus-flavored soda through a Taco Bell promotion. It features a unique blend of citrus flavors, including lime, orange, and tangerine, and is known for its refreshing and invigorating taste. Also known as <strong>'The Best Flavor of All Time'</strong>.",
  },
  {
    name: "Baja Blast - Zero Sugar",
    description:
      "The zero sugar Baja Blast. (not as good but still pretty decent)",
    image: "/images/flavors/FullSize_Baja_Zero.png",
    textColor: "text-teal-400",
    didYouKnow:
      "Baja Blast Zero Sugar was introduced in 2019 as a zero-calorie alternative to the original Baja Blast. It still features the same bold flavor but without the sugar, instead using aspartame and sucralose as sweeteners. Still fire lit no cap.",
  },
  {
    name: "Voltage",
    description:
      "The blue raspberry/citrus ginseng soda with a kick. (heavenly)",
    image: "/images/flavors/mtndew-voltage.png",
    textColor: "text-blue-400",
    didYouKnow:
      "Mountain Dew Voltage, a blue raspberry/citrus flavor with ginseng, was introduced as a permanent flavor in December 2008. It was the winner of Mountain Dew's 'DEWmocracy' voting promotion in 2008, which allowed fans to choose a new flavor to be added to the Mountain Dew lineup.",
  },
  {
    name: "Code Red",
    description:
      "Mountain Dew Code Red, the cherry-flavored variant. (decent choice)",
    image: "/images/flavors/mtndew-code-red.png",
    textColor: "text-red-400",
    didYouKnow:
      "Mountain Dew Code Red, the cherry-flavored variant, was officially introduced in May 2001. It was the first major flavor extension of the original citrus-flavored Mountain Dew. PepsiCo had filed a trademark name for 'MTN DEW CODE RED' in September 2000. A promotional online game on Mountain Dew's website in March 2001, 'Mission: Code Red,' further teased the upcoming release. The introduction of Code Red boosted Mountain Dew's overall sales by 6% in its first year.",
  },
  {
    name: "Code Red - Zero Sugar",
    description:
      "The zero sugar Code Red flavor. (one of da best zero sugar flavors ever)",
    image: "/images/flavors/MtDew_CodeRedZero.png",
    textColor: "text-red-400",
    didYouKnow:
      "Code Red Zero Sugar was introduced in 2022 as a zero-sugar alternative to the original Code Red. It still features the same bold flavor but without the sugar, instead using aspartame and sucralose as sweeteners. Still fire lit no cap.",
  },
  {
    name: "Livewire",
    description:
      "The Orange flavored Mountain Dew. Can also glow in the dark with how much orange dye is in it. (rare)",
    image: "/images/flavors/mtndew-livewire.png",
    textColor: "text-orange-400",
    didYouKnow:
      "2003 Mountain Dew LiveWire was first introduced as a limited-edition flavor for the summer of 2003. Broadly targeted to teenagers and young adults, it was available in the United States from Memorial Day to Labor Day. According to PepsiCo, LiveWire boosted overall sales of Mountain Dew by 10 percent in 2003. It became a permanent flavor in 2005.",
  },
  {
    name: "Pitch Black",
    description:
      "The Dark Citrus Punch Mountain Dew flavor (grape). (heavenly - best flavor of all time)",
    image: "/images/flavors/mtndew_pitch_black.png",
    textColor: "text-purple-400",
    didYouKnow:
      "Mountain Dew Pitch Black, a fan-favorite flavor, has been released and re-released several times. Its initial release was in October 2004, around Halloween, as a limited-edition offering. It then returned in the summer of 2011 as part of a 'Back by Popular Demand' program. In 2016, it became available exclusively via fountain at 7-Eleven-owned Speedway convenience stores. Recently, it made a brief return for a limited-time release in January 2023. Currently, since October 2024, Pitch Black is a Franchise Exclusive flavor, only available at 7-Eleven, Speedway, and Stripes gas stations. It has stopped production, and is no longer available. Sadge.",
  },
  {
    name: "Purple Thunder",
    description: "The Berry Plum flavored Mountain Dew. (good)",
    image: "/images/flavors/mtndew_purple_thunder.png",
    textColor: "text-fuchsia-400",
    didYouKnow:
      "Mountain Dew Purple Thunder was first released at Circle K/Holiday gas stations in the United States on May 2nd, 2022. It was made available in 20-ounce bottles, their Polar Pop soda fountain format, and as a limited-time Froster Freeze format for the summers of 2023 and 2024. It was later released in 2024 as a permanent flavor, with a zero sugar variant.",
  },
  {
    name: "Purple Thunder - Zero Sugar",
    description: "The zero sugar Purple Thunder variant. (good)",
    image: "/images/flavors/mtndew_purple_thunder_zero.png",
    textColor: "text-fuchsia-400",
    didYouKnow:
      "Mountain Dew Purple Thunder Zero Sugar was released on April 22, 2024, for a limited time. It was available in 20-ounce bottles and 12-pack cans at U.S. Circle K/Holiday gas stations and the Kroger Family Of stores. The initial leak from Team Supernova suggested a May release, but the actual date was later confirmed as April 22nd. It was later released in 2024 as a permanent flavor, with a zero sugar variant.",
  },
  {
    name: "Overdrive",
    description:
      "The citrus punch flavor has hints of mango, raspberry, and lime. Found at any Casey's gas station. Goes good with Pizza lowkey. (ok)",
    image: "/images/flavors/overdrive.png",
    textColor: "text-orange-400",
    didYouKnow:
      "Mtn Dew Overdrive, an exclusive flavor available at Casey's convenience stores, was released on June 14, 2022. It's a long-term addition to the Mtn Dew lineup, not a limited-time flavor. The citrus punch flavor has hints of mango, raspberry, and lime.",
  },
  {
    name: "Maui Burst",
    description:
      "The Hawaiian Pineapple flavored Mountain Dew. (good, can be hard to find doe)",
    image: "/images/flavors/mtndew_maui_burst.png",
    textColor: "text-yellow-400",
    didYouKnow:
      "Mountain Dew Maui Burst was first released as a limited-time flavor at Dollar General stores in the US on October 16, 2019. Due to popular demand, it was made a permanent offering by Dollar General on February 1, 2020.",
  },
  {
    name: "Summer Freeze & Summer Freeze Zero Sugar",
    description:
      "The Bomb Pop flavored Mountain Dew. Really great for a summer beverage. (pretty good)",
    image: "/images/flavors/mtndew_summer_freeze_2.png",
    textColor: "text-sky-400",
    didYouKnow:
      "Mountain Dew's Summer Freeze flavor, including the zero sugar version, is scheduled to return to shelves in June 2025. This marks a return after its previous release in the United States in 2023. It was a limited time release date for the summer of 2023, and is best when near frozen. Tastes like a bomb pop.",
  },
  {
    name: "Dew USA",
    description:
      "The Dew USA flavor. Voltage, Code Red, and White Out combined! (heavenly)",
    image: "/images/flavors/mtndew_dew_usa.png",
    textColor:
      "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-400 hover:from-red-500 hover:via-white hover:to-blue-500 transition-all duration-500",
    didYouKnow:
      "The Mtn Dew flavor 'DEW-S-A' was released in the U.S. for a limited time in 2021, specifically from April 19th to June 14th. It was available in 12-packs, 16.9-ounce, and 20-ounce bottles. In 2025, the Summer Freeze flavor, with its Zero Sugar variant, will return in June, taking the place of 'DEW-S-A'. I hope one day this flavor returns...",
  },
  {
    name: "White Out",
    description:
      "The White Out flavored Mountain Dew, described as a Smooth Citrus Flavor. (ok)",
    image: "/images/flavors/mtndew_white_out.png",
    textColor: "text-white-400",
    didYouKnow:
      "Mountain Dew White Out was first released as a finalist in the DEWmocracy II promotion in 2010. It was officially re-released in stores on October 4, 2010. A limited production White Out Slurpee (Mtn Dew White Out Freeze) was also available at 7-Eleven stores beginning in January 2011. This flavor is still somehow out there, but incredibly rare to find. Will prob never return.",
  },
  {
    name: "Real Sugar / Throwback",
    description: "The Real Sugar flavored Mountain Dew. Sad it is gone. (good)",
    image: "/images/flavors/mtndew_throwback.png",
    textColor: "text-emerald-400",
    didYouKnow:
      "Mountain Dew Real Sugar, previously known as Mountain Dew Throwback, was initially released in mid-2009 as a limited-time flavor. It was produced using natural sugar instead of high-fructose corn syrup. The flavor has had several limited-time re-releases and eventually became a permanent addition to the Mountain Dew lineup, but was discontinued in 2023. It was also known as Real Sugar.",
  },
  {
    name: "Spark & Spark - Zero Sugar",
    description: "The Raspberry Lemonade flavored Mountain Dew. (was ok)",
    image: "/images/flavors/spark.png",
    textColor: "text-pink-400",
    didYouKnow:
      "Due to high demand from its second limited-time release, Spark, alongside a new Zero Sugar variant, was released as a permanent nonexclusive flavor nationwide in January 2022 in the United States. It was available in various sizes, such as 20-ounce bottles, 16-ounce/16.9-ounce 6-packs, and fountain form. It has been discontinued in 2025. Sadge.",
  },
  {
    name: "Major Melon & Major Melon - Zero Sugar",
    description: "The Watermelon flavored Mountain Dew. (good)",
    image: "/images/flavors/mtndew_major_melon.png",
    textColor: "text-pink-400",
    didYouKnow:
      "Major Melon (also known in Honduras as 'Pink Drip') was a Mountain Dew flavor released as a permanent flavor in the United States on January 4th, 2021. In February 2024, Major Melon and Spark, with their Zero Sugar variants, became regional permanent flavors until January 2025, when it went out of market and was discontinued. It is still available as a permanent flavor internationally.",
  },
  {
    name: "Frostbite",
    description:
      "The Cool Melon flavored Mountain Dew. (ok like a light blue gatorade)",
    image: "/images/flavors/frostbite.png",
    textColor: "text-sky-400",
    didYouKnow:
      "Frost Bite was a Franchise Exclusive Mountain Dew flavor available from March 2020 to May 2025 only at Walmart stores. Frost Bite was described as 'a burst of icy refreshment and cool melon' flavor of Mountain Dew. It was cobalt blue in color, with a flavor profile comparable to the Fall 2017 flavor Game Fuel (Arctic Burst).",
  },
  {
    name: "Infinite Swirl",
    description: "The Pineapple Strawberry flavored Mountain Dew. (good)",
    image: "/images/flavors/infiniteswirl.png",
    textColor: "text-sky-400",
    didYouKnow:
      "Infinite Swirl is a Pineapple Berry (Pineapple Strawberry) flavor of Mountain Dew. It is blue in color, with a flavor profile comparable to the pinkish-orange Strawberry Pineapple flavored Typhoon. It was released in 2024 as a limited-time flavor, and is still available as a permanent flavor at Speedway and 7/11 Gas Stations. Fire.",
  },
  {
    name: "Typhoon",
    description: "The Tropical Punch flavored Mountain Dew. (pretty good)",
    image: "/images/flavors/typhoon.png",
    textColor: "text-purple-400",
    didYouKnow:
      "Typhoon was a Tropical Punch (Strawberry Pineapple) flavor of Mountain Dew. It was pinkish-orange in color, with a flavor profile comparable to the blue-colored 7-Eleven/Speedway/Stripes exclusive Pineapple Strawberry flavored Infinite Swirl. It is currently unavailable. Sadge.",
  },
];

export default function FlavorsPage() {
  const [flippedStates, setFlippedStates] = useState<Record<string, boolean>>(
    {}
  );

  const toggleFlip = useMemo(
    () => (flavorName: string) => {
      setFlippedStates((prev) => ({
        ...prev,
        [flavorName]: !prev[flavorName],
      }));
    },
    []
  );

  return (
    <div className="min-h-screen relative">
      <MountainBackground />
      <div className="relative pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
            <span className="text-lime-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)] drop-shadow-[0_0_30px_rgba(34,197,94,0.6)]">
              The flavors of Mountain Dew
            </span>
          </h1>

          <div className="grid grid-cols-1 gap-12">
            {flavors.map((flavor, index) => (
              <motion.div
                key={flavor.name}
                initial={
                  index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                whileInView={index === 0 ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.3,
                  delay: index === 0 ? 0 : index * 0.05,
                }}
                className="bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-lime-400/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                  {/* Image Section */}
                  <div className="relative">
                    <div
                      className="relative h-[400px] w-full cursor-pointer perspective-1000"
                      onClick={() => toggleFlip(flavor.name)}
                    >
                      <motion.div
                        animate={{
                          rotateY: flippedStates[flavor.name] ? 180 : 0,
                        }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="relative w-full h-full preserve-3d"
                      >
                        {/* Front of card */}
                        <motion.div
                          className="absolute w-full h-full backface-hidden"
                          style={{ backfaceVisibility: "hidden" }}
                        >
                          <Image
                            src={flavor.image}
                            alt={flavor.name}
                            fill
                            className="object-contain"
                            priority={index < 2}
                            loading={index < 2 ? "eager" : "lazy"}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            quality={75}
                          />
                        </motion.div>

                        {/* Back of card */}
                        <motion.div
                          className="absolute w-full h-full backface-hidden bg-gradient-to-b from-lime-800 via-emerald-800 to-cyan-800 rounded-xl p-6 flex items-center justify-center"
                          style={{
                            backfaceVisibility: "hidden",
                            transform: "rotateY(180deg)",
                          }}
                        >
                          <div className="text-center text-white">
                            <h3 className="text-2xl font-bold mb-4 text-lime-400">
                              Did You Know?
                            </h3>
                            <p
                              className="text-lg text-white"
                              dangerouslySetInnerHTML={{
                                __html: flavor.didYouKnow,
                              }}
                            />
                          </div>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="flex flex-col justify-center">
                    <h2
                      className={`text-3xl font-bold mb-4 ${flavor.textColor}`}
                    >
                      {flavor.name === "Pitch Black" ? (
                        <Link
                          href="/flavors/pitch-black"
                          className="hover:text-fuchsia-400 transition-colors duration-300"
                        >
                          {flavor.name}
                        </Link>
                      ) : flavor.name === "Baja Blast" ? (
                        <Link
                          href="/flavors/baja-blast"
                          className="hover:text-cyan-400 transition-colors duration-300"
                        >
                          {flavor.name}
                        </Link>
                      ) : flavor.name === "Dew USA" ? (
                        <Link
                          href="/flavors/dew-usa"
                          className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-400 hover:from-red-500 hover:via-white hover:to-blue-500 transition-all duration-500"
                        >
                          {flavor.name}
                        </Link>
                      ) : (
                        flavor.name
                      )}
                    </h2>
                    <p className="text-gray-300 text-lg">
                      {flavor.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom spacing and hint */}
          <div className="h-[50vh] flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lime-400/70 text-center"
            >
              mountain dew - more flavors to come!
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
