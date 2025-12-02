"use client";

import { motion } from "framer-motion";
import { Download as DownloadIcon, Apple, Monitor } from "lucide-react";

export function Download() {
  return (
    <section id="download" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent-purple mb-8">
            <DownloadIcon className="w-10 h-10 text-white" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to take control?
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-10">
            Download OMNIA now and transform how you manage your gaming library.
            Free forever, no credit card required.
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent-purple text-white font-medium transition-shadow hover:shadow-lg hover:shadow-primary/25"
            >
              <Monitor className="w-5 h-5" />
              <div className="text-left">
                <div className="text-xs text-white/70">Download for</div>
                <div className="text-sm font-semibold">Windows 10/11</div>
              </div>
            </motion.a>

            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium transition-all hover:bg-white/10"
            >
              <Apple className="w-5 h-5" />
              <div className="text-left">
                <div className="text-xs text-white/70">Coming Soon</div>
                <div className="text-sm font-semibold">macOS</div>
              </div>
            </motion.a>
          </div>

          {/* Version Info */}
          <p className="text-white/30 text-sm">
            v1.0.0 • 48MB • Requires Windows 10 (64-bit) or later
          </p>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-16 border-t border-white/5"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-white">50K+</div>
            <div className="text-white/50 text-sm">Downloads</div>
          </div>
          <div className="w-px h-10 bg-white/10 hidden sm:block" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">4.9★</div>
            <div className="text-white/50 text-sm">User Rating</div>
          </div>
          <div className="w-px h-10 bg-white/10 hidden sm:block" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">99.9%</div>
            <div className="text-white/50 text-sm">Uptime</div>
          </div>
          <div className="w-px h-10 bg-white/10 hidden sm:block" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">24/7</div>
            <div className="text-white/50 text-sm">Support</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
