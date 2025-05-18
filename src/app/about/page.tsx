"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import StaticMountainBackground from "@/components/StaticMountainBackground";

export default function AboutPage() {
  return (
    <div className="min-h-screen relative">
      <StaticMountainBackground />
      <div className="relative pt-16 sm:pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Website Creation Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 sm:mb-16 bg-black/60 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 text-center">
              <span className="text-[#56BC47] drop-shadow-[0_0_15px_rgba(86,188,71,0.8)] drop-shadow-[0_0_30px_rgba(86,188,71,0.6)]">
                The Story Behind This Website
              </span>
            </h1>

            <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-gray-300">
              <p>
                This Mountain Dew flavors website was created entirely through a
                collaboration between human creativity and artificial
                intelligence. Using advanced AI tools like Cursor IDE and GPT-4,
                I&apos;ve built a modern, responsive website that showcases the
                iconic beverage in a new light.
              </p>

              <p>
                The development process was unique - instead of traditional
                coding, I used natural language conversations to describe what I
                wanted to build. The AI helped translate these ideas into actual
                code, suggesting modern web technologies like Next.js and
                Tailwind CSS to create a sleek, professional design.
              </p>

              <p>Key features of the website include:</p>

              <ul className="list-disc list-inside space-y-2 ml-2 sm:ml-4">
                <li>A responsive navigation system</li>
                <li>Animated hero section with glowing text effects</li>
                <li>Interactive flavor showcase with smooth transitions</li>
                <li>Mobile-first design that works on all devices</li>
                <li>Modern gradient backgrounds and visual effects</li>
              </ul>

              <p>
                This project demonstrates how AI can be a powerful tool in web
                development, helping to bridge the gap between creative vision
                and technical implementation.
              </p>

              <p>
                Oh yeah btw, this entire website was basically created by AI. I
                barely did a thing lol. Other than upload pictures and whatnot
                and make it look a bit nicer than what AI gave me. But yea.
                Wild.
              </p>
            </div>
          </motion.div>

          {/* About Me Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-black/60 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl border border-[#56BC47]/20"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-[#56BC47]">
              About the Creator
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-gray-300">
              <p>
                As a passionate developer and Mountain Dew enthusiast, I wanted
                to create something unique that combines my love for the
                beverage with modern web technology. This project represents my
                journey in exploring the possibilities of AI-assisted
                development.
              </p>

              <p>
                I believe in the power of technology to create engaging digital
                experiences, and this website is a testament to that belief. By
                leveraging AI tools, we can push the boundaries of what&apos;s
                possible in web development while maintaining a focus on user
                experience and design.
              </p>

              <div className="mt-6 sm:mt-8">
                <Link
                  href="/contact"
                  className="inline-block bg-[#56BC47] text-black font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-full 
                           hover:bg-[#56BC47]/90 transition-all duration-300 
                           shadow-lg shadow-[#56BC47]/20
                           hover:scale-105 transform text-sm sm:text-base"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
