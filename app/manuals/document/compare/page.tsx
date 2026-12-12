"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Button, Container, PageHeader } from "@/components/ui";

export default function RevisionCompare() {
  return (
    <div>
      <PageHeader
        title="Revision Comparison"
        backHref="/manuals/document"
        right={<span className="font-mono text-xs tabular-nums">SRM 53-10-04 · P. 142</span>}
      />
      <div className="bg-surface border-b border-outline-variant px-4 lg:px-8 py-3 flex items-center gap-2 justify-center">
        <Icon name="difference" size={20} className="text-primary" />
        <p className="font-medium text-primary text-sm text-center">
          This citation&rsquo;s source was updated — review the change below
        </p>
      </div>

      <Container className="max-w-3xl pb-28">
        <div className="flex flex-col gap-4">
          <motion.section
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface border border-outline-variant rounded-xl overflow-hidden"
          >
            <header className="px-4 py-2.5 bg-surface-container border-b border-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Icon name="history" size={16} className="text-on-surface-variant" />
                <span className="font-mono text-sm text-on-surface-variant">
                  Rev 46 (superseded)
                </span>
              </div>
              <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                2026-09-14
              </span>
            </header>
            <div className="p-4 flex flex-col gap-1">
              <span className="font-mono text-xs text-on-surface-variant">
                § 53-10-04.2 TORQUE SPECIFICATION
              </span>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Clean mating collars with solvent wipe and allow 15 minutes
                flash-off. Tighten panel bolt 53-10-04 (NAS1352-4H12) to 50–55
                in-lb (5.6–6.2 N·m) in a standard cross sequence. Do not
                lubricate cadmium-plated threads unless explicitly authorized
                under EO-53-19.
              </p>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="block-glow bg-surface border border-secondary rounded-xl overflow-hidden"
          >
            <header className="px-4 py-2.5 bg-secondary text-on-secondary flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Icon name="check_circle" size={16} />
                <span className="font-mono text-sm">Rev 47 (current)</span>
              </div>
              <span className="font-mono text-xs tabular-nums">2026-12-12</span>
            </header>
            <div className="p-4 flex flex-col gap-2">
              <span className="font-mono text-xs text-primary">
                § 53-10-04.2 TORQUE SPECIFICATION
              </span>
              <p className="text-sm leading-relaxed">
                Clean mating collars with solvent wipe and allow 15 minutes
                flash-off.
              </p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-1.5 bg-warning/20 border-l-2 border-warning px-3 py-2 rounded"
              >
                <Icon name="add" size={16} className="text-on-warning-container shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">
                  Tighten panel bolt 53-10-04 (NAS1352-4H12) to 55–65 in-lb
                  (6.2–7.3 N·m) dry torque in a star sequence, then apply
                  torque-stripe.
                </p>
              </motion.div>
              <p className="text-sm leading-relaxed">
                Do not lubricate cadmium-plated threads unless explicitly
                authorized under EO-53-19.
              </p>
            </div>
          </motion.section>
        </div>
      </Container>

      <footer className="fixed bottom-0 left-0 right-0 lg:left-[264px] z-20 bg-surface border-t border-outline-variant p-4">
        <div className="max-w-3xl mx-auto">
          <a href="/manuals/document">
            <Button variant="primary" className="w-full py-3.5">
              Acknowledge and Continue
            </Button>
          </a>
        </div>
      </footer>
    </div>
  );
}
