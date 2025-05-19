"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle the form submission
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", message: "" });
    alert("Thank you for your message! I&apos;ll get back to you soon.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black to-[#56BC47] pt-16 sm:pt-24 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 text-center">
            <span className="text-[#56BC47] drop-shadow-[0_0_15px_rgba(86,188,71,0.8)] drop-shadow-[0_0_30px_rgba(86,188,71,0.6)]">
              Get in Touch (COMING SOON)
            </span>
          </h1>

          <div className="space-y-6 sm:space-y-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl border border-[#56BC47]/20"
            >
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#56BC47]">
                Send a Message
              </h2>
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
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6 sm:space-y-8"
            >
              <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl border border-[#56BC47]/20">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#56BC47]">
                  Connect With Me
                </h2>
                <div className="space-y-4 sm:space-y-6">
                  <p className="text-gray-300 text-sm sm:text-base">
                    I&apos;m always excited to connect with fellow developers,
                    Mountain Dew enthusiasts, and anyone interested in
                    AI-assisted development. Feel free to reach out through the
                    contact form or connect with me on social media.
                  </p>
                  <div>
                    <h3 className="text-base sm:text-lg font-medium text-[#56BC47]">
                      Email
                    </h3>
                    <a
                      href="mailto:snaggysum1@gmail.com"
                      className="mt-1 sm:mt-2 text-gray-300 hover:text-[#56BC47] transition-colors text-sm sm:text-base"
                    >
                      snaggysum1@gmail.com
                    </a>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-medium text-[#56BC47]">
                      Location
                    </h3>
                    <p className="mt-1 sm:mt-2 text-gray-300 text-sm sm:text-base">
                      Minnesota, USA
                    </p>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-medium text-[#56BC47]">
                      Social Media
                    </h3>
                    <div className="mt-1 sm:mt-2 space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <a
                          href="https://www.instagram.com/evan_darling77/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-[#56BC47] transition-colors text-sm sm:text-base"
                        >
                          @evan_darling77
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <a
                          href="https://www.linkedin.com/in/evan-darling-b2a704266/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-[#56BC47] transition-colors text-sm sm:text-base"
                        >
                          Evan Darling
                        </a>
                      </div>
                    </div>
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
