"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Button, Container, PageHeader, Reveal } from "@/components/ui";

export default function ExportReport() {
  const [sections, setSections] = useState({ flagged: true, audit: true, confidence: true });
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        title="Export Report"
        backHref="/settings"
        right={<span className="font-mono text-xs">COMPLIANCE</span>}
      />
      <Container className="max-w-2xl pb-10">
        <div className="flex flex-col gap-4">
          <Reveal>
          <section className="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex flex-col gap-2">
            <span className="font-mono text-xs text-primary">REPORTING PERIOD</span>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs text-on-surface-variant">From</span>
                <input
                  type="date"
                  defaultValue="2026-12-01"
                  className="w-full rounded-lg bg-surface border border-outline-variant px-2.5 py-2 font-mono text-sm tabular-nums focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs text-on-surface-variant">To</span>
                <input
                  type="date"
                  defaultValue="2026-12-12"
                  className="w-full rounded-lg bg-surface border border-outline-variant px-2.5 py-2 font-mono text-sm tabular-nums focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
                />
              </label>
            </div>
          </section>
          </Reveal>

          <Reveal delay={0.08}>
          <section className="bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden">
            <header className="px-4 py-2">
              <span className="font-mono text-xs text-primary">INCLUDED SECTIONS</span>
            </header>
            <div className="divide-y divide-outline-variant">
              {(
                [
                  ["flagged", "Include flagged items"],
                  ["audit", "Include audit trail"],
                  ["confidence", "Include citation confidence scores"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="px-4 py-3 bg-surface flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-sm">{label}</span>
                  <input
                    type="checkbox"
                    checked={sections[key]}
                    onChange={() => setSections((s) => ({ ...s, [key]: !s[key] }))}
                    className="h-4 w-4 accent-[#003C71] cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </section>
          </Reveal>

          <Reveal delay={0.16}>
          <section className="block-glow bg-surface border border-outline-variant border-l-4 border-l-secondary rounded-xl p-4 flex flex-col gap-3">
            <header className="flex items-center justify-between border-b border-outline-variant pb-2">
              <span className="font-mono text-sm text-primary">REPORT PREVIEW</span>
              <span className="font-mono text-xs text-on-success-container bg-success-container border border-success px-2 py-0.5 rounded">
                READY
              </span>
            </header>
            <p className="text-sm tabular-nums">
              142 queries, 138 verified citations, 4 flagged for review, Rev 47 current
            </p>
            <dl className="grid grid-cols-2 gap-3 bg-surface-container-low border border-outline-variant rounded-lg p-3">
              {[
                ["QUERIES", "142", "text-primary"],
                ["VERIFIED", "138", "text-success"],
                ["FLAGGED", "4", "text-on-warning-container"],
                ["MANUAL REV", "Rev 47", "text-on-surface"],
              ].map(([k, v, c]) => (
                <div key={k} className="flex flex-col">
                  <dt className="font-mono text-xs text-on-surface-variant">{k}</dt>
                  <dd className={`font-mono text-lg tabular-nums ${c}`}>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          </Reveal>

          <AnimatePresence>
            {status && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-3 bg-success-container border border-success text-on-success-container font-mono text-sm text-center rounded-lg"
              >
                {status}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col gap-2 pt-2">
            <Button
              variant="primary"
              className="w-full py-3.5"
              onClick={() => setStatus("PDF compliance report prepared (142 queries, Rev 47).")}
            >
              <Icon name="picture_as_pdf" size={18} />
              Export as PDF
            </Button>
            <Button
              variant="outline"
              className="w-full py-3 border-2 border-secondary text-secondary"
              onClick={() => setStatus("CSV compliance report prepared (142 queries, Rev 47).")}
            >
              <Icon name="table_view" size={18} />
              Export as CSV
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
