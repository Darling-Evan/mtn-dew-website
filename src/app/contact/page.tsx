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
    alert("Thank you for your message! I'll get back to you soon.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black to-teal-900 pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-center">
            <span className="text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)] drop-shadow-[0_0_30px_rgba(34,197,94,0.6)]">
              Get in Touch
            </span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-green-400/20"
            >
              <h2 className="text-2xl font-bold mb-6 text-green-400">
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-green-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-green-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-green-400 focus:outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-400 text-black font-bold py-3 px-8 rounded-full 
                           hover:bg-green-300 transition-all duration-300 
                           shadow-lg shadow-green-400/20
                           hover:scale-105 transform"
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
              className="space-y-8"
            >
              <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-green-400/20">
                <h2 className="text-2xl font-bold mb-6 text-green-400">
                  Connect With Me
                </h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    I'm always excited to connect with fellow developers,
                    Mountain Dew enthusiasts, and anyone interested in
                    AI-assisted development. Feel free to reach out through the
                    contact form or connect with me on social media.
                  </p>
                  <div className="space-y-2">
                    <p className="flex items-center">
                      <span className="text-green-400 mr-2">Email:</span>
                      snaggysum1@gmail.com
                    </p>
                    <p className="flex items-center">
                      <span className="text-green-400 mr-2">Location:</span>
                      Minnesota, USA
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-green-400/20">
                <h2 className="text-2xl font-bold mb-6 text-green-400">
                  About This Project
                </h2>
                <p className="text-gray-300">
                  This website was created as a demonstration of AI-assisted web
                  development. It showcases how modern tools can help bring
                  creative ideas to life while maintaining professional
                  standards and user experience.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
