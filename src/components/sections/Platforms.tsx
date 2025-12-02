"use client";

import { motion } from "framer-motion";

const platforms = [
  { name: "Steam", color: "#1b2838" },
  { name: "Epic Games", color: "#313131" },
  { name: "GOG Galaxy", color: "#86328a" },
  { name: "Xbox", color: "#107c10" },
  { name: "EA App", color: "#ff4747" },
  { name: "Ubisoft", color: "#0070ff" },
  { name: "Battle.net", color: "#00ceff" },
  { name: "Rockstar", color: "#fcaf17" },
  { name: "Amazon Games", color: "#ff9900" },
  { name: "itch.io", color: "#fa5c5c" },
  { name: "Legacy Games", color: "#8b5cf6" },
  { name: "Riot Games", color: "#d32936" },
  { name: "PlayStation", color: "#003791" },
];

export function Platforms() {
  return (
    <section id="platforms" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-surface" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Integrations
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">13+ Platforms.</span>
            <br />
            One Command Center.
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Connect all your gaming accounts and access your entire library from
            a single, beautiful interface.
          </p>
        </motion.div>

        {/* Platform Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative"
            >
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"
                style={{ backgroundColor: platform.color }}
              />
              <div className="relative flex items-center justify-center gap-3 p-4 rounded-xl bg-background border border-white/5 hover:border-white/10 transition-all duration-300">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: platform.color }}
                />
                <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                  {platform.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Coming Soon */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-white/40 text-sm mt-8"
        >
          + more platforms coming soon
        </motion.p>
      </div>
    </section>
  );
}
