"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Badge, Button, Card, Container, PageHeader, Stagger, StaggerItem } from "@/components/ui";

const SIMILAR = [
  { code: "SRM 53-20-01", desc: "N738AA · Lap joint surface oxidation" },
  { code: "SRM 53-10-04", desc: "N412UA · Lower skin pitting" },
];

export default function ScanResult() {
  return (
    <div>
      <PageHeader
        title="Scan Result"
        backHref="/scan"
        right={<span className="font-mono text-xs tabular-nums">SCAN #4092</span>}
      />
      <Container className="max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 flex flex-col gap-5">
            <Card className="overflow-hidden">
              <div className="relative w-full aspect-[4/3] bg-surface-container-high">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,#8a9aa8,#4b5661_70%)]" />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="absolute left-[22%] top-[28%] w-[52%] h-[46%] border-2 border-warning"
                >
                  <div className="absolute -top-7 left-0 inline-flex items-center gap-1 bg-warning text-on-warning px-2 py-0.5 font-mono text-xs whitespace-nowrap rounded">
                    <Icon name="warning" size={13} />
                    Corrosion — Moderate Severity
                  </div>
                </motion.div>
              </div>
              <div className="px-4 py-2.5 border-t border-outline-variant flex items-center justify-between bg-surface font-mono text-xs text-on-surface-variant">
                <span>CAM-NDT · 1280×960 · FRAME 04</span>
                <span className="text-primary">1.8× ZOOM</span>
              </div>
            </Card>

            <Card>
              <header className="px-5 py-3 border-b border-outline-variant bg-surface-container-low flex items-center justify-between rounded-t-xl">
                <h2 className="font-mono text-sm text-primary">FINDING SUMMARY</h2>
                <Badge tone="warning">MODERATE</Badge>
              </header>
              <dl className="divide-y divide-outline-variant">
                {[
                  ["Defect Type", "Corrosion"],
                  ["Location", "ATA 53 — Fuselage Panel"],
                  ["Confidence", "87%"],
                ].map(([k, v]) => (
                  <div key={k} className="px-5 py-3 flex items-center justify-between">
                    <dt className="font-mono text-xs text-on-surface-variant">{k}</dt>
                    <dd className="font-medium text-sm tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            </Card>

            <Button variant="primary" className="w-full py-3.5">
              <Icon name="menu_book" size={20} />
              Find Repair Procedure
            </Button>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-sm text-on-surface-variant">
                SIMILAR PRIOR FINDINGS
              </h2>
              <span className="font-mono text-xs text-on-surface-variant">
                {SIMILAR.length} MATCHES
              </span>
            </div>
            <Stagger className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {SIMILAR.map((s) => (
                <StaggerItem key={s.code}>
                  <Card hover className="overflow-hidden flex lg:flex-row flex-col">
                    <div className="w-full lg:w-24 h-24 lg:h-auto bg-surface-container-high shrink-0" />
                    <div className="p-3 flex flex-col gap-1">
                      <span className="font-mono text-xs text-secondary">{s.code}</span>
                      <p className="text-sm text-on-surface-variant">{s.desc}</p>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </div>
  );
}
