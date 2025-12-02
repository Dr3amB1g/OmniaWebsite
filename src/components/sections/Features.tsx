"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Cpu,
  Zap,
  Settings,
  Shield,
  Cloud,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Unified Library",
    description:
      "Access all your games from Steam, Epic, GOG, Xbox, and 10+ more platforms in one seamless interface.",
    gradient: "from-primary to-accent-purple",
  },
  {
    icon: Cpu,
    title: "Hardware Monitor",
    description:
      "Real-time CPU, GPU, RAM, and temperature monitoring with beautiful visualizations and alerts.",
    gradient: "from-accent-purple to-accent-pink",
  },
  {
    icon: Zap,
    title: "Performance Optimizer",
    description:
      "One-click optimization profiles that boost FPS, reduce latency, and maximize your hardware potential.",
    gradient: "from-accent-pink to-accent-cyan",
  },
  {
    icon: Settings,
    title: "Custom Profiles",
    description:
      "Create per-game profiles with custom settings, launch options, and performance tweaks.",
    gradient: "from-accent-cyan to-primary",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "Your data stays on your machine. No telemetry, no tracking, no compromises on your privacy.",
    gradient: "from-primary to-accent-pink",
  },
  {
    icon: Cloud,
    title: "Cloud Sync",
    description:
      "Optional cloud sync for your settings and profiles across all your devices.",
    gradient: "from-accent-purple to-accent-cyan",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function Features() {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-[128px]" />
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
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything you need.
            <br />
            <span className="gradient-text">Nothing you don&apos;t.</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Built from the ground up for gamers who want control, performance,
            and a beautiful experience.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group relative p-6 rounded-2xl bg-surface border border-white/5 hover:border-white/10 transition-all duration-300"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 from-primary to-accent-purple" />

              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} p-[1px] mb-4`}
              >
                <div className="w-full h-full rounded-xl bg-surface flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-white/50">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
