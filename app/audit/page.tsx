"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import Icon from "@/components/Icon";
import { Container, PageHeader, Reveal } from "@/components/ui";

type Entry = {
  time: string;
  status: "verified" | "flagged" | "routine";
  icon: string;
  text: string;
  categories: string[];
};

const ENTRIES: Entry[] = [
  { time: "14:21:44 UTC", status: "verified", icon: "description", text: "Citation returned: Page 142, Rev 47, Confidence 94%", categories: ["verified"] },
  { time: "14:21:08 UTC", status: "flagged", icon: "search", text: "Abstained on HL18PB-6-4 splice: Conf. 52% (pp. 98, 142, 156)", categories: ["flagged"] },
  { time: "14:16:32 UTC", status: "flagged", icon: "photo_camera", text: "Defect detected: Corrosion (Moderate), ATA 53, Conf. 87%", categories: ["flagged", "detections"] },
  { time: "14:12:05 UTC", status: "routine", icon: "search", text: "Index sync completed: AMM Rev 24.3, SRM Rev 47", categories: ["routine"] },
  { time: "13:58:19 UTC", status: "verified", icon: "description", text: "Citation returned: AMM 71-11-04, Page 88, Confidence 96%", categories: ["verified"] },
  { time: "13:41:02 UTC", status: "verified", icon: "photo_camera", text: "Scan cleared: N809DL Pitot Drain Seal, Conf. 98%", categories: ["verified", "detections"] },
];

const FILTERS = ["all", "verified", "flagged", "detections"];
const STATUS_COLOR: Record<Entry["status"], string> = {
  verified: "bg-success",
  flagged: "bg-warning",
  routine: "bg-outline",
};
const STATUS_TEXT: Record<Entry["status"], string> = {
  verified: "text-on-success-container",
  flagged: "text-on-warning-container",
  routine: "text-on-surface-variant",
};

export default function AuditLog() {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () => (filter === "all" ? ENTRIES : ENTRIES.filter((e) => e.categories.includes(filter))),
    [filter]
  );

  return (
    <div>
      <PageHeader
        title="Audit Log"
        right={<span className="font-mono text-xs tabular-nums">REC-ID: AC-738 · UTC</span>}
      />

      <div className="sticky top-16 z-10 bg-surface border-b border-outline-variant px-4 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
        <LayoutGroup>
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative shrink-0 px-3.5 py-1.5 rounded-full text-sm font-label capitalize transition-colors ${
                  active ? "text-on-primary" : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="audit-filter"
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                {f}
              </button>
            );
          })}
        </LayoutGroup>
      </div>

      <Container className="max-w-4xl">
        <Reveal className="flex items-center justify-between px-1 pb-2 font-mono text-xs text-on-surface-variant">
          <span>2026-12-12 · SHIFT LOG</span>
          <span className="tabular-nums">
            {visible.length} {visible.length === 1 ? "EVENT" : "EVENTS"}
          </span>
        </Reveal>

        <div className="block-glow bg-surface border border-outline-variant rounded-xl overflow-hidden divide-y divide-outline-variant">
          <AnimatePresence initial={false}>
            {visible.map((e) => (
              <motion.div
                key={e.time}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="px-5 py-4 flex items-start gap-3"
              >
                <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${STATUS_COLOR[e.status]}`} />
                <Icon name={e.icon} size={18} className="text-secondary shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                      {e.time}
                    </span>
                    <span className={`font-mono text-xs uppercase ${STATUS_TEXT[e.status]}`}>
                      {e.status}
                    </span>
                  </div>
                  <p className="text-sm mt-1">{e.text}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Container>
    </div>
  );
}
