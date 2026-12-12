"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/Icon";
import { Badge, Button, Container, PageHeader } from "@/components/ui";

type Msg =
  | { role: "user"; text: string; time: string }
  | {
      role: "ai";
      state: "verified" | "abstained";
      text?: string;
      confidence: number;
      citation?: { title: string; page: string; rev: string };
      candidates?: number[];
    };

const THREAD: Msg[] = [
  { role: "user", text: "What is the torque value for panel bolt 53-10-04?", time: "14:18 UTC" },
  {
    role: "ai",
    state: "verified",
    confidence: 94,
    text: "Tighten panel bolt 53-10-04 (NAS1352-4H12) to 55–65 in-lb (6.2–7.3 N·m) dry torque in a star sequence, then apply torque-stripe.",
    citation: { title: "B737-800 SRM 53-10-04 — Fuselage Skin Panels", page: "Page 142", rev: "Rev 47 (current)" },
  },
  {
    role: "user",
    text: "Can I substitute Hi-Lok HL18PB-6-4 on stringer splice 53-30?",
    time: "14:21 UTC",
  },
  {
    role: "ai",
    state: "abstained",
    confidence: 52,
    candidates: [98, 142, 156],
  },
];

export default function AskManual() {
  const [query, setQuery] = useState("");

  return (
    <div>
      <PageHeader
        title="Ask the Manual"
        right={<span className="font-mono text-xs tabular-nums">AMM REV 24.3</span>}
      />
      <Container className="max-w-3xl pb-28">
        <div className="flex flex-col gap-4">
          {THREAD.map((m, i) =>
            m.role === "user" ? (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="self-end max-w-[85%] bg-primary text-on-primary p-4 rounded-2xl rounded-br-sm"
              >
                <span className="font-mono text-xs text-primary-container/80 block mb-1">
                  TECH-04 · {m.time}
                </span>
                <p className="text-sm">{m.text}</p>
              </motion.div>
            ) : (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="self-start w-full flex flex-col gap-2"
              >
                {m.state === "verified" ? (
                  <>
                    <div className="w-full bg-primary-container text-on-primary-container p-4 rounded-2xl rounded-bl-sm flex flex-col gap-1.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span>AEROCITE AI · CITATION-LOCKED</span>
                        <span className="tabular-nums">CONF {m.confidence}%</span>
                      </div>
                      <p className="text-sm">{m.text}</p>
                    </div>
                    <div className="bg-surface border border-outline-variant border-l-4 border-l-secondary rounded-lg p-4 flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-primary">CITATION</span>
                        <Badge tone="success" icon="check_circle">
                          Verified
                        </Badge>
                      </div>
                      <Link
                        href="/manuals/document"
                        className="font-medium text-sm hover:text-secondary hover:underline"
                      >
                        {m.citation?.title}
                      </Link>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-on-surface-variant tabular-nums">
                        <span>{m.citation?.page}</span>
                        <span aria-hidden>·</span>
                        <span>Revision: {m.citation?.rev}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-full bg-surface border border-outline-variant rounded-2xl p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between font-mono text-xs text-on-surface-variant">
                      <span>AEROCITE AI · ABSTAINED</span>
                      <span className="text-on-warning-container bg-warning-container px-2 py-0.5 rounded tabular-nums">
                        CONF {m.confidence}%
                      </span>
                    </div>
                    <div className="bg-warning-container border border-warning text-on-warning-container rounded-lg p-4 flex flex-col gap-3">
                      <div className="flex items-start gap-2">
                        <Icon name="warning" size={20} className="shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-sm">Needs Human Review</p>
                          <p className="text-sm tabular-nums mt-0.5">
                            Confidence below threshold — top 3 candidate pages:{" "}
                            {m.candidates?.join(", ")}
                          </p>
                        </div>
                      </div>
                      <Button variant="primary" className="w-full !bg-warning !text-on-warning">
                        <Icon name="flag" size={18} />
                        Flag for technician review
                      </Button>
                    </div>
                  </div>
                )}
              </motion.div>
            )
          )}
        </div>
      </Container>

      <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 lg:left-[264px] z-20 bg-surface border-t border-outline-variant px-4 lg:px-8 py-3">
        <form
          className="max-w-3xl mx-auto flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setQuery("");
          }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Ask AMM / SRM clause or part number..."
            className="flex-1 rounded-lg bg-surface-container-low border border-outline-variant px-3 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
          />
          <Button variant="primary" type="submit" className="!px-4 !py-2.5">
            <Icon name="send" size={18} />
          </Button>
        </form>
      </div>
    </div>
  );
}
