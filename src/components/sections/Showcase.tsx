"use client";

import { motion } from "framer-motion";
import { Monitor, BarChart3, Gamepad2, Settings2 } from "lucide-react";
import { useState } from "react";

const tabs = [
  {
    id: "library",
    label: "Game Library",
    icon: Gamepad2,
    description:
      "Your unified game library with beautiful cover art, playtime tracking, and instant launch.",
  },
  {
    id: "monitor",
    label: "Hardware Monitor",
    icon: Monitor,
    description:
      "Real-time hardware metrics with customizable widgets and performance graphs.",
  },
  {
    id: "stats",
    label: "Statistics",
    icon: BarChart3,
    description:
      "Deep insights into your gaming habits, playtime trends, and achievement progress.",
  },
  {
    id: "settings",
    label: "Optimization",
    icon: Settings2,
    description:
      "Fine-tune your system with game-specific profiles and one-click optimization.",
  },
];

export function Showcase() {
  const [activeTab, setActiveTab] = useState("library");
  const activeTabData = tabs.find((t) => t.id === activeTab);

  return (
    <section id="showcase" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-[128px]" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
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
            Showcase
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            See it in action.
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A glimpse into the OMNIA experience. Clean, fast, and powerful.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-primary text-white"
                  : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Showcase Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          {/* Browser Frame */}
          <div className="relative rounded-2xl bg-surface border border-white/10 overflow-hidden">
            {/* Title Bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-md bg-white/5 text-white/40 text-xs">
                  OMNIA
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="aspect-video bg-gradient-to-br from-surface to-background p-8 flex items-center justify-center">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                {activeTabData && (
                  <>
                    <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent-purple p-[1px]">
                      <div className="w-full h-full rounded-2xl bg-surface flex items-center justify-center">
                        <activeTabData.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">
                      {activeTabData.label}
                    </h3>
                    <p className="text-white/50 max-w-md">
                      {activeTabData.description}
                    </p>
                  </>
                )}
              </motion.div>
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary via-accent-purple to-accent-pink opacity-20 blur-xl -z-10" />
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-6 mt-12"
        >
          <div className="text-center p-6">
            <div className="text-3xl font-bold gradient-text mb-2">60 FPS</div>
            <p className="text-white/50 text-sm">Smooth UI at all times</p>
          </div>
          <div className="text-center p-6">
            <div className="text-3xl font-bold gradient-text mb-2">&lt;50MB</div>
            <p className="text-white/50 text-sm">Lightweight footprint</p>
          </div>
          <div className="text-center p-6">
            <div className="text-3xl font-bold gradient-text mb-2">0.1%</div>
            <p className="text-white/50 text-sm">CPU usage while idle</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
