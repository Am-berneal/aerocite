"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Button } from "@/components/ui";

const ROLES = [
  { id: "tech", label: "Maintenance Technician", icon: "engineering" },
  { id: "inspector", label: "Inspector / Auditor", icon: "fact_check" },
  { id: "admin", label: "Administrator", icon: "admin_panel_settings" },
];

export default function Onboarding() {
  const [role, setRole] = useState("tech");
  const router = useRouter();

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6 py-10 relative overflow-hidden">
      {/* ambient background glow, Adani-style depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-secondary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 w-[560px] h-[560px] rounded-full bg-primary/10 blur-3xl"
      />

      <div className="w-full max-w-md flex flex-col gap-10 relative">
        <header className="flex items-center justify-between font-mono text-xs text-on-surface-variant">
          <span>AEROCITE SYSTEM</span>
          <span className="tabular-nums">REV 24.3</span>
        </header>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col items-center text-center gap-4"
        >
          <motion.div
            className="relative w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 float-slow"
            whileHover={{ scale: 1.05, rotate: 2 }}
          >
            <Icon name="flight" size={42} className="text-on-primary" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-warning rounded-full border-2 border-surface flex items-center justify-center">
              <Icon name="verified_user" size={18} filled className="text-on-warning" />
            </div>
          </motion.div>

          <div className="flex flex-col items-center gap-1 mt-1">
            <h1 className="font-headline text-3xl text-primary tracking-tight">
              AeroCite
            </h1>
            <p className="text-on-surface-variant text-sm max-w-xs">
              AI-verified aircraft maintenance, with every answer traceable to
              a page.
            </p>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-3"
        >
          <span className="font-mono text-xs text-on-surface-variant">
            SELECT WORKSPACE ROLE
          </span>
          <div role="radiogroup" className="flex flex-col gap-2.5">
            {ROLES.map((r) => {
              const active = role === r.id;
              return (
                <motion.button
                  key={r.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setRole(r.id)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-left rounded-xl p-4 flex items-center justify-between gap-4 border-2 transition-colors ${
                    active
                      ? "block-glow bg-primary-container/25 border-primary"
                      : "bg-surface border-outline-variant hover:border-secondary"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-surface-container-low border border-outline-variant rounded-lg flex items-center justify-center">
                      <Icon name={r.icon} size={20} className="text-secondary" />
                    </div>
                    <span className="font-medium text-sm">{r.label}</span>
                  </div>
                  <Icon
                    name="chevron_right"
                    size={20}
                    className={active ? "text-primary" : "text-on-surface-variant"}
                  />
                </motion.button>
              );
            })}
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.2, 0, 0, 1] }}
        >
          <Button
            variant="primary"
            className="w-full py-3.5 text-base"
            onClick={() => router.push("/home")}
          >
            Continue
            <Icon name="arrow_forward" size={18} />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
