"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Container, PageHeader, Reveal, Stagger, StaggerItem } from "@/components/ui";

const ATA_BARS = [
  { code: "53", count: 18, h: 56 },
  { code: "32", count: 11, h: 36 },
  { code: "71", count: 8, h: 28 },
  { code: "27", count: 6, h: 20 },
  { code: "57", count: 4, h: 12 },
];

export const FLEET = [
  { tail: "VT-ABC", model: "B737-800 · HANGAR B", last: "2026-12-11", critical: 2, moderate: 5, minor: 12, icon: "flight" },
  { tail: "N738AA", model: "B737-800 · BAY 04", last: "2026-12-12", critical: 1, moderate: 4, minor: 8, icon: "flight" },
  { tail: "N412UA", model: "A320neo · LINE GATE 2", last: "2026-12-10", critical: 0, moderate: 3, minor: 6, icon: "flight" },
  { tail: "VT-KLM", model: "ATR 72-600 · APRON 7", last: "2026-12-09", critical: 0, moderate: 2, minor: 4, icon: "airplanemode_active" },
];

export default function FleetOverview() {
  return (
    <div>
      <PageHeader title="Fleet Overview" right={<span className="font-mono text-xs">OPS-CTRL · LIVE</span>} />
      <Container className="max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <Reveal direction="left" className="lg:col-span-2 block-glow bg-surface border border-outline-variant rounded-xl flex flex-col divide-y divide-outline-variant">
            <div className="grid grid-cols-2 divide-x divide-outline-variant">
              <div className="p-4 flex flex-col gap-1">
                <span className="font-mono text-xs text-on-surface-variant">TOTAL AIRCRAFT</span>
                <span className="font-mono text-3xl font-bold text-primary tabular-nums">12</span>
              </div>
              <div className="p-4 flex flex-col gap-1">
                <span className="font-mono text-xs text-on-surface-variant">OPEN FINDINGS</span>
                <span className="font-mono text-3xl font-bold tabular-nums">47</span>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h2 className="font-mono text-xs text-on-surface-variant">FINDINGS BY ATA CHAPTER</h2>
                <span className="font-mono text-xs text-primary">TOP 5</span>
              </div>
              <div className="grid grid-cols-5 gap-2 items-end h-24 pt-2 border-b border-outline-variant pb-1">
                {ATA_BARS.map((b, i) => (
                  <div key={b.code} className="flex flex-col items-center gap-1 h-full justify-end">
                    <span className="font-mono text-xs tabular-nums">{b.count}</span>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: b.h }}
                      transition={{ delay: i * 0.08, duration: 0.5 }}
                      className={`w-full rounded-t ${i === 0 ? "bg-primary" : "bg-secondary"}`}
                    />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-2 text-center font-mono text-xs text-on-surface-variant tabular-nums">
                {ATA_BARS.map((b) => (
                  <span key={b.code}>{b.code}</span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-sm text-on-surface-variant">ACTIVE FLEET</h2>
              <span className="font-mono text-xs text-on-surface-variant">SORT: CRITICAL DESC</span>
            </div>
            <Stagger className="grid grid-cols-1 gap-3">
              {FLEET.map((a) => (
                <StaggerItem key={a.tail}>
                  <Link href={`/fleet/${a.tail}`}>
                    <motion.article
                      whileHover={{ y: -2 }}
                      className="bg-surface border border-outline-variant rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-surface-container-low border border-outline-variant rounded-lg flex items-center justify-center shrink-0">
                            <Icon name={a.icon} size={22} className="text-secondary" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-mono font-bold text-primary tabular-nums">{a.tail}</span>
                            <span className="font-mono text-xs text-on-surface-variant">{a.model}</span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="font-mono text-xs text-on-surface-variant">LAST INSP</span>
                          <span className="font-mono text-xs tabular-nums">{a.last}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-outline-variant text-xs font-mono tabular-nums text-center">
                        <span className="px-2 py-1 bg-error-container text-on-error-container border border-error rounded">
                          {a.critical} Critical
                        </span>
                        <span className="px-2 py-1 bg-warning-container text-on-warning-container border border-warning rounded">
                          {a.moderate} Moderate
                        </span>
                        <span className="px-2 py-1 bg-surface-container text-on-surface-variant border border-outline-variant rounded">
                          {a.minor} Minor
                        </span>
                      </div>
                    </motion.article>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </div>
  );
}
