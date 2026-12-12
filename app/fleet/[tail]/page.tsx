"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/Icon";
import { Container, PageHeader } from "@/components/ui";

const TIMELINE = ["Aug 14", "Sep 29", "Nov 08", "Dec 11"];

const FINDINGS = [
  { title: "Skin Delamination", severity: "critical", ata: "ATA 53-10", date: "2026-12-11" },
  { title: "Lap Joint Corrosion", severity: "critical", ata: "ATA 53-20", date: "2026-12-11" },
  { title: "Fastener Pitting", severity: "moderate", ata: "ATA 32-11", date: "2026-11-08" },
  { title: "Sealant Degradation", severity: "minor", ata: "ATA 71-11", date: "2026-09-29" },
];

const SEVERITY_DOT: Record<string, string> = {
  critical: "bg-error",
  moderate: "bg-warning",
  minor: "bg-outline",
};
const SEVERITY_TEXT: Record<string, string> = {
  critical: "text-error",
  moderate: "text-on-warning-container",
  minor: "text-on-surface-variant",
};

const TABS = [
  { id: "findings", label: "Findings" },
  { id: "history", label: "Inspection History" },
  { id: "documents", label: "Documents" },
];

export default function AircraftDetail() {
  const params = useParams<{ tail: string }>();
  const tail = decodeURIComponent(params.tail);
  const [tab, setTab] = useState("findings");

  return (
    <div>
      <PageHeader
        title={tail}
        eyebrow="Boeing 737-800 · MSN 41208"
        backHref="/fleet"
        right={
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-error text-on-error text-xs tabular-nums">
            <Icon name="error" size={14} />2 Critical Findings
          </span>
        }
      />

      <div className="bg-surface border-b border-outline-variant px-4 lg:px-8 py-3">
        <div className="max-w-4xl mx-auto flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-on-surface-variant">INSPECTION TIMELINE</span>
            <span className="font-mono text-xs text-primary tabular-nums">LATEST: DEC 11</span>
          </div>
          <div className="relative flex items-center justify-between pt-2 pb-1 px-2">
            <div className="absolute left-4 right-4 top-3.5 h-px bg-outline-variant" />
            {TIMELINE.map((d, i) => {
              const latest = i === TIMELINE.length - 1;
              return (
                <div key={d} className="relative z-10 flex flex-col items-center gap-1">
                  <span
                    className={
                      latest
                        ? "w-3 h-3 rounded-full bg-secondary ring-4 ring-secondary/20"
                        : "w-2.5 h-2.5 rounded-full bg-outline"
                    }
                  />
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      latest ? "text-primary font-medium" : "text-on-surface-variant"
                    }`}
                  >
                    {d}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-surface border-b border-outline-variant">
        <div className="max-w-4xl mx-auto grid grid-cols-3">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative py-3 text-sm font-label text-center transition-colors ${
                  active ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {t.label}
                {active && (
                  <motion.span
                    layoutId="detail-tab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <Container className="max-w-4xl">
        <AnimatePresence mode="wait">
          {tab === "findings" && (
            <motion.div
              key="findings"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-3"
            >
              {FINDINGS.map((f, i) => (
                <motion.article
                  key={f.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`bg-surface border border-outline-variant rounded-lg p-3 flex items-center gap-4 ${
                    f.severity === "critical" ? "block-glow" : ""
                  }`}
                >
                  <div className="w-16 h-16 shrink-0 bg-surface-container-low border border-outline-variant rounded flex items-center justify-center">
                    <Icon name="photo_camera" size={24} className="text-secondary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${SEVERITY_DOT[f.severity]}`} />
                        <h2 className="font-medium text-sm truncate">{f.title}</h2>
                      </div>
                      <span className={`font-mono text-xs uppercase shrink-0 ${SEVERITY_TEXT[f.severity]}`}>
                        {f.severity}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-on-surface-variant tabular-nums mt-1">
                      <span>{f.ata}</span>
                      <span>{f.date}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}

          {tab === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-surface border border-outline-variant rounded-xl divide-y divide-outline-variant"
            >
              <div className="p-4 flex items-center justify-between">
                <div>
                  <span className="font-medium text-sm block">C-Check Structural Scan</span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    TECH-04 · 2 CRITICAL, 1 MODERATE
                  </span>
                </div>
                <span className="font-mono text-xs text-primary tabular-nums">2026-12-11</span>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <span className="font-medium text-sm block">Landing Gear Bay NDT</span>
                  <span className="font-mono text-xs text-on-surface-variant">TECH-02 · 1 MODERATE</span>
                </div>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">2026-11-08</span>
              </div>
            </motion.div>
          )}

          {tab === "documents" && (
            <motion.div
              key="documents"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-surface border border-outline-variant rounded-xl divide-y divide-outline-variant"
            >
              <Link href="/manuals/document" className="p-4 flex items-center justify-between hover:bg-surface-container-low">
                <div>
                  <span className="font-medium text-sm block">B737-800 SRM 53-10-04</span>
                  <span className="font-mono text-xs text-on-surface-variant">Rev 47 · Page 142 Cited</span>
                </div>
                <Icon name="chevron_right" size={18} className="text-secondary" />
              </Link>
              <Link href="/manuals" className="p-4 flex items-center justify-between hover:bg-surface-container-low">
                <div>
                  <span className="font-medium text-sm block">CFM56-7B Line Maintenance</span>
                  <span className="font-mono text-xs text-on-surface-variant">Rev 31 · ATA 71–80</span>
                </div>
                <Icon name="chevron_right" size={18} className="text-secondary" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </div>
  );
}
