"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import MountainBackground from "@/components/MountainBackground";

const flavors = [
  {
    name: "Original Flavor",
    description:
      "The classic citrus-flavored carbonated soft drink that started it all. Experience the electrifying taste that's been quenching thirsts since 1940. (the best)",
    image: "/mountain-dew-bottle.png",
    color: "from-green-400 to-green-600",
    textColor: "text-green-400",
    didYouKnow:
      "Mountain Dew was first created in 1940 by Barney and Ally Hartman in Tennessee. The name 'Mountain Dew' was originally a slang term for moonshine! It was actually intended to be a mixer for moonshine as well, but it was so good that it became a popular drink on its own.",
  },
  {
    name: "Original - Diet",
    description: "The zero-calorie diet alternative to the original. (mid)",
    image: "/mtndew-original-diet.png",
    color: "from-green-400 to-green-600",
    textColor: "text-green-400",
    didYouKnow:
      "Diet Mountain Dew was introduced in 1984 as a zero-calorie alternative to the original. It maintains the same bold citrus flavor but uses aspartame and acesulfame potassium as sweeteners instead of high fructose corn syrup. It quickly became one of the most popular diet sodas on the market!",
  },
  {
    name: "Original - Zero Sugar",
    description: "The zero sugar original flavor. (actually pretty good)",
    image: "/mtndew-original-zero-sugar.png",
    color: "from-green-400 to-green-600",
    textColor: "text-green-400",
    didYouKnow:
      "Zero Sugar Mountain Dew was introduced in 2020 as a zero-calorie alternative to the original. It still features the same bold citrus flavor but without the sugar, instead using aspartame and sucralose as sweeteners.",
  },
  {
    name: "Baja Blast",
    description:
      "The tropical citrus-flavored soda. (You know, the one we all love.)",
    image: "/FullSize_Baja.png",
    textColor: "text-green-400",
    didYouKnow:
      "Baja Blast was first introduced in 2004 as a tropical citrus-flavored soda through a Taco Bell promotion. It features a unique blend of citrus flavors, including lime, orange, and tangerine, and is known for its refreshing and invigorating taste. Also known as <strong>'The Best Flavor of All Time'</strong>.",
  },
  {
    name: "Baja Blast - Zero Sugar",
    description:
      "The zero sugar Baja Blast. (not as good but still pretty decent)",
    image: "/FullSize_Baja_Zero.png",
    textColor: "text-green-400",
    didYouKnow:
      "Baja Blast Zero Sugar was introduced in 2019 as a zero-calorie alternative to the original Baja Blast. It still features the same bold flavor but without the sugar, instead using aspartame and sucralose as sweeteners. Still fire lit no cap.",
  },
  {
    name: "Voltage",
    description:
      "The blue raspberry/citrus ginseng soda with a kick. (heavenly)",
    image: "/mtndew-voltage.png",
    textColor: "text-green-400",
    didYouKnow:
      "Mountain Dew Voltage, a blue raspberry/citrus flavor with ginseng, was introduced as a permanent flavor in December 2008. It was the winner of Mountain Dew's 'DEWmocracy' voting promotion in 2008, which allowed fans to choose a new flavor to be added to the Mountain Dew lineup.",
  },
  {
    name: "Code Red",
    description:
      "Mountain Dew Code Red, the cherry-flavored variant. (decent choice)",
    image: "/mtndew-code-red.png",
    textColor: "text-green-400",
    didYouKnow:
      "Mountain Dew Code Red, the cherry-flavored variant, was officially introduced in May 2001. It was the first major flavor extension of the original citrus-flavored Mountain Dew. PepsiCo had filed a trademark name for 'MTN DEW CODE RED' in September 2000. A promotional online game on Mountain Dew's website in March 2001, 'Mission: Code Red,' further teased the upcoming release. The introduction of Code Red boosted Mountain Dew's overall sales by 6% in its first year.",
  },
  {
    name: "Livewire",
    description:
      "The Orange flavored Mountain Dew. Can also glow in the dark with how much orange dye is in it. (rare)",
    image: "/mtndew-livewire.png",
    textColor: "text-green-400",
    didYouKnow:
      "2003 Mountain Dew LiveWire was first introduced as a limited-edition flavor for the summer of 2003. Broadly targeted to teenagers and young adults, it was available in the United States from Memorial Day to Labor Day. According to PepsiCo, LiveWire boosted overall sales of Mountain Dew by 10 percent in 2003. It became a permanent flavor in 2005.",
  },
];

export default function FlavorsPage() {
  const [flippedStates, setFlippedStates] = useState<Record<string, boolean>>(
    {}
  );

  const toggleFlip = (flavorName: string) => {
    setFlippedStates((prev) => ({
      ...prev,
      [flavorName]: !prev[flavorName],
    }));
  };

  return (
    <div className="min-h-screen relative">
      <MountainBackground />
      <div className="relative pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
            <span className="text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)] drop-shadow-[0_0_30px_rgba(34,197,94,0.6)]">
              The flavors of Mountain Dew
            </span>
          </h1>

          <div className="grid grid-cols-1 gap-12">
            {flavors.map((flavor, index) => (
              <motion.div
                key={flavor.name}
                initial={
                  flavor.name === "Original Flavor"
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={
                  flavor.name === "Original Flavor"
                    ? undefined
                    : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, margin: "-200px" }}
                transition={{
                  duration: 0.3,
                  delay: flavor.name === "Original Flavor" ? 0 : index * 0.05,
                }}
                className="bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-green-400/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                  {/* Image Section */}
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
                          priority={index < 3}
                          loading={index < 3 ? "eager" : "lazy"}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          quality={85}
                        />
                      </motion.div>

                      {/* Back of card */}
                      <motion.div
                        className="absolute w-full h-full backface-hidden bg-gradient-to-b from-green-900 to-cyan-900 rounded-xl p-6 flex items-center justify-center"
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                      >
                        <div className="text-center text-white">
                          <h3 className="text-2xl font-bold mb-4 text-green-400">
                            Did You Know?
                          </h3>
                          <p
                            className="text-lg"
                            dangerouslySetInnerHTML={{
                              __html: flavor.didYouKnow,
                            }}
                          />
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div className="flex flex-col justify-center">
                    <h2
                      className={`text-3xl font-bold mb-4 ${flavor.textColor}`}
                    >
                      {flavor.name}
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
              className="text-green-400/70 text-center"
            >
              mountain dew - more flavors to come!
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
