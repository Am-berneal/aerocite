"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { Container, PageHeader, Reveal } from "@/components/ui";

function Toggle({ defaultOn = true }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => setOn((v) => !v)}
      className={`relative w-10 h-6 rounded-full transition-colors ${
        on ? "bg-primary" : "bg-outline-variant"
      }`}
    >
      <span
        className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
        style={{ transform: on ? "translateX(18px)" : "translateX(0)" }}
      />
    </button>
  );
}

function Row({
  label,
  value,
  href,
}: {
  label: string;
  value?: string;
  href?: string;
}) {
  const content = (
    <div className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-surface-container-low transition-colors">
      <span className="text-sm">{label}</span>
      <div className="flex items-center gap-1.5 shrink-0">
        {value && <span className="font-mono text-xs text-on-surface-variant tabular-nums">{value}</span>}
        <Icon name="chevron_right" size={18} className="text-on-surface-variant" />
      </div>
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}

export default function Settings() {
  return (
    <div>
      <PageHeader title="Settings" right={<span className="font-mono text-xs">ID: TECH-04</span>} />
      <Container className="max-w-2xl flex flex-col gap-4">
        <Reveal>
          <div className="block-glow bg-surface border border-outline-variant rounded-xl p-4 flex items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 className="font-headline text-lg">R. Krishnamurthy</h2>
              <span className="text-sm text-on-surface-variant">Maintenance Technician</span>
              <span className="font-mono text-xs text-primary">A&amp;P CERT #3849201</span>
            </div>
            <div className="w-16 h-16 shrink-0 bg-secondary-container border border-secondary rounded-lg flex flex-col items-center justify-center gap-0.5">
              <Icon name="flight" size={22} className="text-on-secondary-container" />
              <span className="font-mono text-xs text-on-secondary-container">ORG</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <section className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
            <header className="px-4 py-2 border-b border-outline-variant">
              <h2 className="font-mono text-xs text-secondary uppercase tracking-wider">
                Notifications
              </h2>
            </header>
            <div className="divide-y divide-outline-variant">
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-sm">Flagged-review alerts</span>
                <Toggle defaultOn />
              </div>
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-sm">New-revision alerts</span>
                <Toggle defaultOn />
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.1}>
          <section className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
            <header className="px-4 py-2 border-b border-outline-variant">
              <h2 className="font-mono text-xs text-secondary uppercase tracking-wider">
                Data &amp; Sync
              </h2>
            </header>
            <div className="divide-y divide-outline-variant">
              <Row label="Manual library sync status" value="Synced" href="/manuals" />
              <Row label="Last sync time" value="2026-12-12 07:45 UTC" />
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.15}>
          <section className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
            <header className="px-4 py-2 border-b border-outline-variant">
              <h2 className="font-mono text-xs text-secondary uppercase tracking-wider">
                Compliance
              </h2>
            </header>
            <div className="divide-y divide-outline-variant">
              <Row label="View Audit Log" href="/audit" />
              <Row label="Export Citation Report" href="/settings/export" />
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.2}>
          <section className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
            <header className="px-4 py-2 border-b border-outline-variant">
              <h2 className="font-mono text-xs text-secondary uppercase tracking-wider">About</h2>
            </header>
            <div className="divide-y divide-outline-variant">
              <Row label="App version" value="v2.4.1 (409)" />
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-sm">Organization name</span>
                <span className="text-sm text-on-surface-variant">ASME Aviation Lab</span>
              </div>
            </div>
          </section>
        </Reveal>
      </Container>
    </div>
  );
}
