"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/Icon";

export default function DocumentViewer() {
  const [zoom, setZoom] = useState(100);
  const [flagged, setFlagged] = useState(false);

  return (
    <div className="min-h-screen bg-surface-container-high flex flex-col">
      <div className="sticky top-3 z-30 flex justify-center px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary text-on-primary shadow-md"
        >
          <Icon name="verified" size={16} />
          <span className="text-xs tabular-nums">Cited by AI — Confidence 94%</span>
        </motion.div>
      </div>

      <main className="flex-1 p-4 pb-28 flex justify-center">
        <motion.article
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: zoom / 100 }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
          style={{ transformOrigin: "top center" }}
          className="block-glow w-full max-w-2xl bg-surface border border-outline-variant shadow-lg p-6 flex flex-col gap-5"
        >
          <header className="border-b border-on-surface pb-2 flex items-center justify-between font-mono text-xs">
            <span>B737-800 SRM · FUSELAGE</span>
            <span className="tabular-nums">53-10-04 · REV 47</span>
          </header>

          <div className="grid grid-cols-12 gap-3 items-start">
            <div className="col-span-7 flex flex-col gap-1">
              <h1 className="font-mono font-bold text-primary text-sm">
                53-10-04.1 PANEL FASTENER INSTALLATION
              </h1>
              <p className="text-sm">
                Inspect countersunk skin bore and faying surface sealant prior to
                fastener seating. Verify thread pitch and grip length per Table
                104-B.
              </p>
            </div>
            <figure className="col-span-5 bg-surface-container-low border border-outline p-2 flex flex-col items-center gap-1">
              <svg viewBox="0 0 100 72" className="w-full h-16">
                <rect x="6" y="6" width="88" height="60" fill="none" strokeWidth="1" className="stroke-outline" />
                {[[28, 22], [72, 22], [28, 50], [72, 50]].map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="5" fill="none" strokeWidth="1.5" className="stroke-primary" />
                ))}
                <line x1="28" y1="22" x2="72" y2="50" strokeWidth="1" strokeDasharray="3 2" className="stroke-secondary" />
                <line x1="72" y1="22" x2="28" y2="50" strokeWidth="1" strokeDasharray="3 2" className="stroke-secondary" />
              </svg>
              <figcaption className="font-mono text-xs text-on-surface-variant">
                FIG. 142-A
              </figcaption>
            </figure>
          </div>

          <section className="flex flex-col gap-1">
            <h2 className="font-mono font-bold text-primary text-sm">
              53-10-04.2 TORQUE SPECIFICATION
            </h2>
            <p className="text-sm leading-relaxed">
              Clean mating collars with solvent wipe and allow 15 minutes flash-off.{" "}
              <mark className="bg-secondary/20 border-b-2 border-secondary px-0.5">
                Tighten panel bolt 53-10-04 (NAS1352-4H12) to 55–65 in-lb (6.2–7.3
                N·m) dry torque in a star sequence, then apply torque-stripe.
              </mark>{" "}
              Do not lubricate cadmium-plated threads unless explicitly authorized
              under EO-53-19.
            </p>
          </section>

          <section className="flex flex-col gap-1">
            <h2 className="font-mono font-bold text-primary text-sm">
              53-10-04.3 POST-TORQUE INSPECTION
            </h2>
            <p className="text-sm text-on-surface-variant">
              Confirm flushness within ±0.005 in. across the lap joint boundary.
              Any gap exceeding 0.003 in. requires shim installation per SRM
              53-10-08 before pressurization check.
            </p>
          </section>

          <footer className="border-t border-outline-variant pt-3 flex items-center justify-between font-mono text-xs text-on-surface-variant">
            <span>EFFECTIVITY: ALL</span>
            <span className="font-bold text-on-surface">142</span>
            <span>BOEING PROPRIETARY</span>
          </footer>
        </motion.article>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 lg:left-[264px] z-30 bg-surface border-t border-outline-variant px-4 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link
          href="/ask"
          className="inline-flex items-center gap-1 px-3 py-1.5 border border-outline-variant rounded-lg text-primary hover:bg-surface-container text-sm"
        >
          <Icon name="arrow_back" size={18} />
          Back to answer
        </Link>

        <div className="flex items-center border border-outline-variant rounded-lg bg-surface-container-low">
          <button
            onClick={() => setZoom((z) => Math.max(80, z - 10))}
            className="w-9 h-9 flex items-center justify-center hover:bg-surface-container"
          >
            <Icon name="zoom_out" size={18} />
          </button>
          <span className="px-2 font-mono text-xs border-x border-outline-variant tabular-nums w-14 text-center">
            {zoom}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(120, z + 10))}
            className="w-9 h-9 flex items-center justify-center hover:bg-surface-container"
          >
            <Icon name="zoom_in" size={18} />
          </button>
        </div>

        <Link
          href="/manuals/document/compare"
          onClick={() => setFlagged(true)}
          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
            flagged
              ? "bg-warning text-on-warning"
              : "border border-warning bg-warning-container text-on-warning-container hover:opacity-90"
          }`}
        >
          <Icon name="flag" size={18} />
          {flagged ? "Flagged" : "Flag this citation"}
        </Link>
      </nav>
    </div>
  );
}
