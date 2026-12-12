"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Container, PageHeader } from "@/components/ui";

type Item = {
  id: string;
  tag: string;
  time: string;
  title: string;
  meta: string;
};

const ITEMS: Item[] = [
  { id: "1042", tag: "QRY #1042", time: "14:21 UTC", title: "Citation confidence 62% — 3 candidate pages", meta: "SRM 53-30 · Hi-Lok HL18PB-6-4 splice" },
  { id: "4092", tag: "SCAN #4092", time: "14:16 UTC", title: "Defect severity uncertain (58%) — ATA 53 panel", meta: "N412UA · Moderate vs. Light corrosion" },
  { id: "4089", tag: "SCAN #4089", time: "13:52 UTC", title: "Filiform vs. pitting boundary (64%) — N738AA", meta: "SRM 53-20-01 · Lap joint fastener line" },
  { id: "1038", tag: "QRY #1038", time: "13:19 UTC", title: "Torque table revision mismatch (55%) — Rev 46/47", meta: "AMM 71-11-04 · Nacelle latch bolt" },
];

export default function ReviewQueue() {
  const [resolved, setResolved] = useState<Record<string, "confirm" | "correct">>({});
  const pending = ITEMS.filter((i) => !resolved[i.id]).length;

  return (
    <div>
      <PageHeader
        title="Flagged for Review"
        right={
          <motion.span
            key={pending}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning text-on-warning text-xs tabular-nums"
          >
            {pending} items pending review
          </motion.span>
        }
      />
      <div className="bg-surface border-b border-outline-variant px-4 lg:px-8 py-2.5 flex items-center justify-between">
        <span className="font-mono text-xs text-primary">TECHNICIAN SIGN-OFF QUEUE</span>
        <span className="font-mono text-xs text-on-surface-variant">PRIORITY: CONFIDENCE ASC</span>
      </div>

      <Container className="max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {ITEMS.map((item, i) => {
            const state = resolved[item.id];
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="block-glow bg-surface border border-outline-variant rounded-xl p-4 flex flex-col gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 shrink-0 bg-surface-container-low border border-outline-variant rounded-lg flex items-center justify-center">
                    <Icon name="description" size={22} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-primary tabular-nums">{item.tag}</span>
                      <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                        {item.time}
                      </span>
                    </div>
                    <p className="font-medium text-sm text-primary mt-1">{item.title}</p>
                    <span className="font-mono text-xs text-on-surface-variant">{item.meta}</span>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {state ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`text-center text-xs font-mono py-1.5 rounded ${
                        state === "confirm"
                          ? "text-success"
                          : "text-on-warning-container"
                      }`}
                    >
                      {state === "confirm" ? "CONFIRMED BY TECHNICIAN" : "QUEUED FOR CORRECTION"}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="actions"
                      exit={{ opacity: 0 }}
                      className="grid grid-cols-2 gap-2 pt-2 border-t border-outline-variant"
                    >
                      <button
                        onClick={() => setResolved((r) => ({ ...r, [item.id]: "confirm" }))}
                        className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-success text-success text-sm font-label hover:bg-success-container transition-colors"
                      >
                        <Icon name="check" size={18} /> Confirm
                      </button>
                      <button
                        onClick={() => setResolved((r) => ({ ...r, [item.id]: "correct" }))}
                        className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-warning text-on-warning-container text-sm font-label hover:bg-warning-container transition-colors"
                      >
                        <Icon name="edit" size={18} /> Correct
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
