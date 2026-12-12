"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Container, PageHeader, StatRing } from "@/components/ui";

const CASES = [
  { q: "What is the torque value for panel bolt 53-10-04?", expected: "p. 142", actual: "p. 98", pass: false, note: "FAIL — expected page 142, got page 98 — flagged for review" },
  { q: "Nacelle latch fastener dry torque spec (AMM 71-11-04)", expected: "p. 88", actual: "p. 88", pass: true },
  { q: "Fuselage skin corrosion blend-out depth limit (SRM 53-20-01)", expected: "p. 214", actual: "p. 214", pass: true },
  { q: "Pitot static drain valve O-ring replacement interval (AMM 34-11-00)", expected: "p. 19", actual: "p. 19", pass: true },
  { q: "Datum reference frame precedence for flange bore (ASME Y14.5 §7.4)", expected: "p. 112", actual: "p. 112", pass: true },
  { q: "Main landing gear strut nitrogen servicing pressure (AMM 12-12-01)", expected: "p. 304", actual: "p. 304", pass: true },
];

const SPARK = [28, 26, 30, 24, 28, 82, 34, 28, 24, 26, 28, 30, 24, 92, 36, 28, 26, 28, 24, 28, 30, 26, 32];

export default function TestDashboard() {
  const points = SPARK.map((y, i) => `${i * 30},${y}`).join(" ");

  return (
    <div>
      <PageHeader
        title="Citation Accuracy — Live Test Results"
        eyebrow="SUITE: AMM-SRM-EVAL · RUN #409"
        right={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-secondary text-on-secondary rounded-full text-xs tabular-nums">
            <Icon name="autorenew" size={14} />
            LIVE VERIFICATION
          </span>
        }
      />
      <Container className="max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <motion.article
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="block-glow lg:col-span-4 bg-surface border border-outline-variant rounded-xl p-6 flex flex-col items-center gap-4"
          >
            <div className="w-full flex items-center justify-between border-b border-outline-variant pb-2 font-mono text-xs">
              <span className="text-on-surface-variant">PASS RATE</span>
              <span className="text-primary tabular-nums">94.0%</span>
            </div>
            <StatRing value={47} total={50} label="Passed" />
            <div className="w-full grid grid-cols-3 border-t border-outline-variant pt-3 text-center">
              <div className="flex flex-col">
                <span className="font-mono text-success tabular-nums text-lg">47</span>
                <span className="font-mono text-xs text-on-surface-variant">PASS</span>
              </div>
              <div className="flex flex-col border-x border-outline-variant">
                <span className="font-mono text-error tabular-nums text-lg">3</span>
                <span className="font-mono text-xs text-on-surface-variant">FAIL</span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono tabular-nums text-lg">1.4s</span>
                <span className="font-mono text-xs text-on-surface-variant">AVG LAT</span>
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="block-glow lg:col-span-8 bg-surface border border-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-3">
              <div>
                <h2 className="font-headline text-lg">Pass / Fail Distribution Over Time</h2>
                <span className="font-mono text-xs text-on-surface-variant">
                  LAST 24 CONTINUOUS EVALUATION RUNS · THRESHOLD ≥ 90%
                </span>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-primary">
                  <span className="w-3 h-0.5 bg-primary inline-block" /> Accuracy
                </span>
                <span className="inline-flex items-center gap-1.5 text-on-warning-container">
                  <span className="w-2.5 h-2.5 bg-warning inline-block rounded-full" /> Amber Dip (&lt;92%)
                </span>
              </div>
            </div>

            <svg viewBox="0 0 720 140" className="w-full h-36 overflow-visible">
              <line x1="0" y1="20" x2="720" y2="20" strokeWidth="1" className="stroke-outline-variant" strokeDasharray="4 4" />
              <line x1="0" y1="70" x2="720" y2="70" strokeWidth="1" className="stroke-outline-variant" strokeDasharray="4 4" />
              <line x1="0" y1="120" x2="720" y2="120" strokeWidth="1" className="stroke-outline-variant" />
              <text x="4" y="16" className="fill-on-surface-variant text-[11px]">100%</text>
              <text x="4" y="66" className="fill-on-surface-variant text-[11px]">90%</text>
              <text x="4" y="116" className="fill-on-surface-variant text-[11px]">80%</text>
              <motion.polyline
                fill="none"
                strokeWidth="2"
                className="stroke-primary"
                points={points}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
              <circle cx="165" cy="82" r="5" className="fill-warning" />
              <circle cx="405" cy="92" r="5" className="fill-warning" />
              <circle cx="660" cy="32" r="4.5" className="fill-primary stroke-surface" strokeWidth="1.5" />
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant pt-3 font-mono text-xs text-on-surface-variant tabular-nums">
              <span>T-24H (08:00 UTC)</span>
              <span>DIP #1: REV 46 DRIFT (86%)</span>
              <span>DIP #2: OCR NOISE (84%)</span>
              <span>NOW (94%)</span>
            </div>
          </motion.article>
        </div>

        <div className="block-glow bg-surface border border-outline-variant rounded-xl mt-5 overflow-hidden">
          <header className="px-6 py-4 border-b border-outline-variant bg-surface-container-low flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-lg">Test Case Execution Log</h2>
              <span className="font-mono text-xs bg-surface border border-outline-variant px-2 py-0.5 rounded tabular-nums">
                {CASES.length} CASES
              </span>
            </div>
            <span className="font-mono text-xs text-on-surface-variant">
              SORTED BY: FAILURES FIRST
            </span>
          </header>

          <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-6 py-2 border-b border-outline-variant bg-surface-container text-on-surface-variant font-mono text-xs">
            <span className="col-span-6">TEST QUESTION / ASSERTION</span>
            <span className="col-span-2 text-right">EXPECTED</span>
            <span className="col-span-2 text-right">ACTUAL</span>
            <span className="col-span-2 text-right">STATUS</span>
          </div>

          <ul className="divide-y divide-outline-variant max-h-[28rem] overflow-y-auto">
            {CASES.map((c, i) => (
              <motion.li
                key={c.q}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center ${
                  !c.pass ? "bg-error-container/40" : ""
                }`}
              >
                <div className="lg:col-span-6 flex items-start gap-2">
                  <Icon
                    name={c.pass ? "check_circle" : "cancel"}
                    size={20}
                    className={c.pass ? "text-success shrink-0 mt-0.5" : "text-error shrink-0 mt-0.5"}
                  />
                  <div>
                    <span className="font-medium text-sm block">{c.q}</span>
                    {c.note && (
                      <span className="font-mono text-xs text-on-error-container tabular-nums">
                        {c.note}
                      </span>
                    )}
                  </div>
                </div>
                <div className="lg:col-span-2 lg:text-right font-mono text-sm tabular-nums">
                  {c.expected}
                </div>
                <div
                  className={`lg:col-span-2 lg:text-right font-mono text-sm tabular-nums ${
                    !c.pass ? "text-error" : "text-on-surface-variant"
                  }`}
                >
                  {c.actual}
                </div>
                <div className="lg:col-span-2 flex lg:justify-end">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono ${
                      c.pass
                        ? "bg-success-container text-on-success-container border border-success"
                        : "bg-error text-on-error"
                    }`}
                  >
                    {c.pass ? "PASS" : "FAIL"}
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}
