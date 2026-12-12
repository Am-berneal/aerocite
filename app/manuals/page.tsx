"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/Icon";
import { Badge, Container, PageHeader } from "@/components/ui";

type Doc = {
  title: string;
  pages: string;
  status: "current" | "superseded" | "reindexing";
  rev: string;
  indexed: string;
  search: string;
};

const DOCS: Doc[] = [
  { title: "B737-800 Structural Repair Manual (SRM)", pages: "1,420 pp", status: "reindexing", rev: "Rev 47 — Current", indexed: "2026-12-12", search: "ata 53" },
  { title: "Aviation Maintenance Technician Handbook — General", pages: "684 pp", status: "current", rev: "Rev 24 — Current", indexed: "2026-12-10", search: "faa-h-8083-30b" },
  { title: "B737-800 Structural Repair Manual (SRM)", pages: "1,398 pp", status: "superseded", rev: "Rev 46 — Superseded", indexed: "2026-09-14", search: "ata 53 superseded" },
  { title: "ASME Y14.5-2018 Dimensioning & Tolerancing", pages: "346 pp", status: "current", rev: "Rev 18 — Current", indexed: "2026-11-28", search: "gdt" },
  { title: "CFM56-7B Line Maintenance Manual (ATA 71–80)", pages: "912 pp", status: "current", rev: "Rev 31 — Current", indexed: "2026-12-05", search: "propulsion" },
];

export default function ManualsCatalog() {
  const [q, setQ] = useState("");

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return DOCS;
    return DOCS.filter(
      (d) =>
        d.title.toLowerCase().includes(needle) || d.search.toLowerCase().includes(needle)
    );
  }, [q]);

  return (
    <div>
      <PageHeader
        title="Manuals Catalog"
        right={<span className="font-mono text-xs tabular-nums">{visible.length} DOCS</span>}
      />
      <div className="sticky top-16 z-10 bg-surface border-b border-outline-variant px-4 lg:px-8 py-3">
        <div className="max-w-4xl mx-auto relative">
          <Icon
            name="search"
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search manuals or ATA chapter..."
            className="w-full rounded-lg bg-surface-container-low border border-outline-variant pl-10 pr-4 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
          />
        </div>
      </div>

      <Container className="max-w-4xl">
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <AnimatePresence>
            {visible.map((d, i) => (
              <motion.div
                key={d.title + d.rev}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ delay: i * 0.03 }}
              >
                <Link href="/manuals/document">
                  <div
                    className={`bg-surface border rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow h-full ${
                      d.status === "superseded"
                        ? "border-outline-variant opacity-70"
                        : d.status === "current"
                        ? "block-glow border-outline-variant border-l-4 border-l-secondary"
                        : "border-outline-variant border-l-4 border-l-secondary"
                    }`}
                  >
                    {d.status === "reindexing" && (
                      <div className="bg-warning-container border border-warning text-on-warning-container p-2.5 rounded-lg flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-xs font-label">
                            <Icon name="sync" size={16} />
                            New revision detected — reindexing
                          </div>
                          <span className="font-mono text-xs tabular-nums">64%</span>
                        </div>
                        <div className="w-full h-1.5 bg-warning/30 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-warning"
                            initial={{ width: 0 }}
                            animate={{ width: "64%" }}
                            transition={{ duration: 1 }}
                          />
                        </div>
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <h2
                        className={`font-medium text-sm ${
                          d.status === "superseded" ? "text-on-surface-variant" : ""
                        }`}
                      >
                        {d.title}
                      </h2>
                      <span className="shrink-0 font-mono text-xs bg-surface-container px-1.5 py-0.5 rounded border border-outline-variant tabular-nums">
                        {d.pages}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant">
                      {d.status === "superseded" ? (
                        <Badge tone="neutral" className="line-through">
                          {d.rev}
                        </Badge>
                      ) : (
                        <Badge tone="success" icon="check_circle">
                          {d.rev}
                        </Badge>
                      )}
                      <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                        Indexed: {d.indexed}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </div>
  );
}
