"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Dew site message from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n— ${formData.name} (${formData.email})`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black to-[#56BC47] pt-20 sm:pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 text-center">
            <span className="text-[#56BC47] drop-shadow-[0_0_15px_rgba(86,188,71,0.8)] drop-shadow-[0_0_30px_rgba(86,188,71,0.6)]">
              Get in Touch
            </span>
          </h1>

          <div className="space-y-6 sm:space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl border border-[#56BC47]/20"
            >
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#56BC47]">
                Send a Message
              </h2>
              {sent ? (
                <p className="text-gray-300">
                  Your email app should be opening. If it doesn&apos;t, write me
                  at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[#56BC47] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-gray-300 mb-1 sm:mb-2 text-sm sm:text-base"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-3 sm:px-4 py-2 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-[#56BC47] focus:outline-none text-sm sm:text-base"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-gray-300 mb-1 sm:mb-2 text-sm sm:text-base"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-3 sm:px-4 py-2 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-[#56BC47] focus:outline-none text-sm sm:text-base"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-gray-300 mb-1 sm:mb-2 text-sm sm:text-base"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      rows={4}
                      className="w-full px-3 sm:px-4 py-2 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-[#56BC47] focus:outline-none text-sm sm:text-base"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#56BC47] text-black font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-full
                             hover:bg-[#56BC47]/90 transition-all duration-300
                             shadow-lg shadow-[#56BC47]/20
                             hover:scale-105 transform text-sm sm:text-base"
                  >
                    Open email
                  </button>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl border border-[#56BC47]/20"
            >
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#56BC47]">
                Connect With Me
              </h2>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-gray-300">
                <p>
                  I&apos;m always excited to connect with fellow developers,
                  Mountain Dew enthusiasts, and anyone interested in
                  AI-assisted development.
                </p>
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-[#56BC47]">
                    Email
                  </h3>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-1 sm:mt-2 inline-block hover:text-[#56BC47] transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-[#56BC47]">
                    Location
                  </h3>
                  <p className="mt-1 sm:mt-2">Minnesota, USA</p>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-[#56BC47]">
                    Social Media
                  </h3>
                  <div className="mt-2 space-y-2">
                    <a
                      href="https://www.instagram.com/evan_darling77/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block hover:text-[#56BC47] transition-colors"
                    >
                      Instagram @evan_darling77
                    </a>
                    <a
                      href="https://www.linkedin.com/in/evan-darling-b2a704266/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block hover:text-[#56BC47] transition-colors"
                    >
                      LinkedIn — Evan Darling
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
