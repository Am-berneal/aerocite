"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/Icon";

const MODES = ["Fuselage Inspection", "Turbine Borescope", "Landing Gear Strut"];

export default function ScanCapture() {
  const [mode, setMode] = useState(MODES[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [flash, setFlash] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col">
      {/* simulated viewfinder */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#1a2a3a_0%,#05070a_75%)]" />
      <div className="absolute inset-0 bg-black/20" />

      <header className="relative z-20 bg-black/70 border-b border-white/10 px-4 py-3 flex items-center justify-between gap-3">
        <Link
          href="/home"
          aria-label="Close"
          className="w-9 h-9 flex items-center justify-center border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
        >
          <Icon name="arrow_back" size={20} />
        </Link>

        <div className="relative flex-1 flex justify-center max-w-xs mx-auto">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/70 border border-white/30 rounded-full text-sm hover:border-secondary transition-colors"
          >
            Scanning Mode: <strong className="font-medium">{mode}</strong>
            <Icon name="expand_more" size={18} />
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute top-full mt-1 w-64 bg-black border border-white/20 shadow-lg z-30 rounded-lg overflow-hidden divide-y divide-white/10"
              >
                {MODES.map((m) => (
                  <li key={m}>
                    <button
                      onClick={() => {
                        setMode(m);
                        setMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-primary transition-colors"
                    >
                      {m}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <span className="font-mono text-xs text-white/70 shrink-0">RAW</span>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        <motion.div
          className="relative w-72 h-56 border border-secondary bg-secondary/5 flex items-center justify-center"
          animate={{ scale: [1, 1.015, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {["-top-0.5 -left-0.5 border-t-2 border-l-2", "-top-0.5 -right-0.5 border-t-2 border-r-2", "-bottom-0.5 -left-0.5 border-b-2 border-l-2", "-bottom-0.5 -right-0.5 border-b-2 border-r-2"].map(
            (cls, i) => (
              <span key={i} className={`absolute w-4 h-4 border-secondary ${cls}`} />
            )
          )}
          <div className="w-5 h-5 relative opacity-80">
            <span className="absolute w-full h-px bg-secondary top-1/2" />
            <span className="absolute h-full w-px bg-secondary left-1/2" />
          </div>
          <span className="absolute top-2 left-2 bg-black/80 px-1.5 py-0.5 font-mono text-xs">
            ROI · ATA 53
          </span>
          <span className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 font-mono text-xs">
            38cm · 420 LUX
          </span>
        </motion.div>
      </main>

      <footer className="relative z-20 flex flex-col">
        <div className="bg-warning text-on-warning px-4 py-1.5 flex items-center justify-center gap-1.5">
          <Icon name="light_mode" size={16} />
          <span className="font-mono text-xs">
            Hold steady — analyzing lighting conditions...
          </span>
        </div>

        <div className="bg-black/90 px-10 py-6 flex items-center justify-between gap-6">
          <button
            onClick={() => setFlash((v) => !v)}
            className={`w-12 h-12 flex flex-col items-center justify-center gap-0.5 border rounded-lg transition-colors ${
              flash ? "border-secondary text-secondary" : "border-white/30 text-white"
            }`}
          >
            <Icon name={flash ? "flash_on" : "flash_off"} size={22} />
            <span className="font-mono text-[10px]">{flash ? "ON" : "OFF"}</span>
          </button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => router.push("/scan/result")}
            aria-label="Capture inspection frame"
            className="w-20 h-20 rounded-full bg-white border-4 border-secondary flex items-center justify-center pulse-ring"
          >
            <span className="w-14 h-14 rounded-full border border-white/40 bg-white" />
          </motion.button>

          <button className="w-12 h-12 flex flex-col items-center justify-center gap-0.5 border border-white/30 rounded-lg text-white">
            <Icon name="photo_library" size={22} />
            <span className="font-mono text-[10px]">FILE</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
