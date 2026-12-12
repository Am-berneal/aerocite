"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Badge, Button, Container, PageHeader, Reveal } from "@/components/ui";

const SAMPLES: Record<string, string> = {
  datum:
    "Verify datum reference frame precedence for turbine housing mounting flange per ASME Y14.5-2018",
  titanium: "Allowable stress for Ti-6Al-4V bracket at 950°F per ASME BPVC Section II-D",
};

export default function AsmeAssistant() {
  const [query, setQuery] = useState("");

  return (
    <div>
      <PageHeader
        title="ASME × Aviation Lab"
        eyebrow="Standards & Coursework Assistant"
        right={
          <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/25 hover:bg-white/10 transition-colors text-sm">
            <Icon name="tune" size={18} />
            Threshold: 75%
          </button>
        }
      />
      <Container className="max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <aside className="lg:col-span-4 flex flex-col gap-4">
            <Reveal direction="left">
            <section className="bg-surface border border-outline-variant rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-lg">Active Corpus</h2>
                <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-secondary text-on-secondary text-xs tabular-nums">
                  3
                </span>
              </div>
              <ul className="flex flex-col gap-2">
                {[
                  ["ASME Y14.5-2018", "Dimensioning & Tolerancing", "check"],
                  ["ASME BPVC II-D", "Properties (Customary)", "check"],
                  ["AERO-410 Packet", "Turbine Mount & Load Cases", "book"],
                ].map(([code, desc, icon]) => (
                  <li
                    key={code}
                    className="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant flex items-center justify-between gap-2"
                  >
                    <div className="flex flex-col">
                      <span className="font-mono text-sm text-primary">{code}</span>
                      <span className="text-xs text-on-surface-variant">{desc}</span>
                    </div>
                    <Icon
                      name={icon === "check" ? "check_circle" : "menu_book"}
                      size={18}
                      className={icon === "check" ? "text-success" : "text-secondary"}
                    />
                  </li>
                ))}
              </ul>
            </section>
            </Reveal>

            <Reveal direction="left" delay={0.08}>
            <section className="bg-surface border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
              <h2 className="font-title text-base">Abstention Policy</h2>
              <p className="text-sm text-on-surface-variant">
                Responses below <span className="font-mono text-on-surface">75%</span>{" "}
                retrieval confidence automatically abstain and surface missing
                parameters in amber rather than extrapolating values.
              </p>
            </section>
            </Reveal>
          </aside>

          <Reveal direction="right" className="lg:col-span-8 flex flex-col gap-5">
            <div className="bg-surface border border-outline-variant rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h1 className="font-headline text-lg">Technical Verification Query</h1>
                <span className="font-mono text-xs text-on-surface-variant">
                  Strict Citation Mode
                </span>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium">
                  Ask about an ASME clause, tolerance, or aerospace material limit
                </span>
                <div className="relative">
                  <Icon
                    name="search"
                    size={20}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
                  />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Allowable stress for Ti-6Al-4V at 950°F per BPVC Section II-D..."
                    className="w-full rounded-lg bg-surface border border-outline-variant pl-10 pr-4 py-2.5 text-sm focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </div>
              </label>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {Object.entries(SAMPLES).map(([key, text]) => (
                    <button
                      key={key}
                      onClick={() => setQuery(text)}
                      className="px-2.5 py-1 rounded-lg bg-surface-container text-xs font-mono hover:bg-surface-container-high transition-colors"
                    >
                      {key === "datum" ? "Y14.5 Datum Check" : "BPVC 950°F Limit"}
                    </button>
                  ))}
                </div>
                <Button variant="primary">
                  <Icon name="verified_user" size={18} />
                  Verify &amp; Cite
                </Button>
              </div>
            </div>

            <motion.article
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface border border-outline-variant rounded-xl p-5 flex flex-col gap-3"
            >
              <header className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs text-on-surface-variant">
                    QUERY #AERO-104 · 2 MIN AGO
                  </span>
                  <h2 className="font-medium">
                    Allowable stress for turbine bracket alloy at 950°F
                  </h2>
                </div>
                <Badge tone="warning" icon="warning">
                  Abstained · 42%
                </Badge>
              </header>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-warning-container border border-warning text-on-warning-container">
                <div className="flex items-start gap-2">
                  <Icon name="warning" size={20} className="shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Abstaining from definitive stress value</p>
                    <p className="text-sm">
                      Prompt omits the exact UNS/ASTM alloy grade, and 950°F exceeds the
                      800°F upper bound in the attached AERO-410 excerpt.
                    </p>
                  </div>
                </div>
                <Button variant="primary" className="!bg-warning !text-on-warning shrink-0">
                  Specify Alloy Grade
                </Button>
              </div>
              <footer className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant">
                <span className="font-mono text-xs text-on-surface-variant">
                  Nearest checked: ASME BPVC II-D Table 1A (pp. 214–219)
                </span>
                <Button variant="secondary" className="!py-1.5 !px-3 text-sm">
                  Open Table 1A
                </Button>
              </footer>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface border border-outline-variant rounded-xl p-5 flex flex-col gap-3"
            >
              <header className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs text-on-surface-variant">
                    QUERY #AERO-103 · 18 MIN AGO
                  </span>
                  <h2 className="font-medium">
                    Datum reference frame precedence for turbine housing flange
                  </h2>
                </div>
                <Badge tone="success" icon="verified">
                  High Confidence · 96%
                </Badge>
              </header>
              <p className="text-sm max-w-prose">
                Primary datum <span className="font-mono text-primary">A</span> (mounting
                plane) constrains 3 degrees of freedom (1 translation, 2 rotations).
                Secondary datum <span className="font-mono text-primary">B</span> (pilot
                bore) constrains 2 translations perpendicular to{" "}
                <span className="font-mono text-primary">A</span>, leaving axial rotation
                constrained by tertiary datum{" "}
                <span className="font-mono text-primary">C</span>.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-outline-variant">
                <Badge tone="secondary">ASME Y14.5-2018 §7.4</Badge>
                <Badge tone="neutral">AERO-410 Lab 3</Badge>
              </div>
            </motion.article>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
