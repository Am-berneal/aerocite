"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { Badge, Card, Container, PageHeader, Stagger, StaggerItem } from "@/components/ui";

const ACTIVITY = [
  {
    title: "Nacelle Latch Fastener Torque",
    meta: "N738AA · AMM 71-11-04 · 14m ago",
    status: "Verified" as const,
  },
  {
    title: "Flap Track Corrosion Pit Depth",
    meta: "N412UA · Conf. 61% · 1h ago",
    status: "Needs Review" as const,
  },
  {
    title: "Pitot Static Drain Valve Seal",
    meta: "N809DL · AMM 34-11-00 · 3h ago",
    status: "Verified" as const,
  },
];

export default function Home() {
  return (
    <div>
      <PageHeader
        title="AeroCite"
        eyebrow="Standards & Maintenance Assistant"
        right={
          <span className="font-mono text-xs border border-white/25 rounded-full px-3 py-1">
            AMM REV 24.3
          </span>
        }
      />
      <Container>
        <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <StaggerItem>
            <Link href="/scan">
              <motion.div
                whileHover={{ y: -4 }}
                className="group bg-surface border border-outline-variant rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-primary hover:shadow-lg transition-all h-full"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 shrink-0 bg-primary text-on-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon name="photo_camera" size={28} />
                  </div>
                  <div>
                    <h2 className="font-headline text-xl text-on-surface">
                      Scan for Defects
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1">
                      Visual airframe inspection &amp; NDT anomaly capture
                    </p>
                  </div>
                </div>
                <Icon
                  name="arrow_forward"
                  size={22}
                  className="text-primary shrink-0 group-hover:translate-x-1 transition-transform"
                />
              </motion.div>
            </Link>
          </StaggerItem>

          <StaggerItem>
            <Link href="/ask">
              <motion.div
                whileHover={{ y: -4 }}
                className="group bg-surface border border-outline-variant rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-secondary hover:shadow-lg transition-all h-full"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 shrink-0 bg-secondary text-on-secondary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon name="forum" size={28} />
                  </div>
                  <div>
                    <h2 className="font-headline text-xl text-on-surface">
                      Ask the Manual
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1">
                      Citation-verified AMM, SRM &amp; torque table lookup
                    </p>
                  </div>
                </div>
                <Icon
                  name="arrow_forward"
                  size={22}
                  className="text-secondary shrink-0 group-hover:translate-x-1 transition-transform"
                />
              </motion.div>
            </Link>
          </StaggerItem>
        </Stagger>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          <StaggerItem className="lg:col-span-2">
            <Card className="overflow-hidden">
              <header className="px-5 py-3 border-b border-outline-variant bg-surface-container-low flex items-center justify-between">
                <h2 className="font-headline text-base">Recent Activity</h2>
                <span className="font-mono text-xs text-on-surface-variant">
                  LAST {ACTIVITY.length} ENTRIES
                </span>
              </header>
              <ul className="divide-y divide-outline-variant">
                {ACTIVITY.map((a, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                    className="px-5 py-4 flex items-center justify-between gap-3 hover:bg-surface-container-low transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-sm truncate">{a.title}</p>
                      <p className="font-mono text-xs text-on-surface-variant tabular-nums mt-0.5">
                        {a.meta}
                      </p>
                    </div>
                    <Badge
                      tone={a.status === "Verified" ? "success" : "warning"}
                      icon={a.status === "Verified" ? "check_circle" : "help"}
                    >
                      {a.status}
                    </Badge>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card
              glow
              className="p-5 h-full flex flex-col gap-3 bg-gradient-to-br from-primary to-[#002248] text-on-primary border-none"
            >
              <Icon name="query_stats" size={24} />
              <p className="font-headline text-lg leading-snug">
                94% citation pass rate across the last 24 evaluation runs
              </p>
              <p className="text-sm text-primary-container/80">
                Every answer this week traced to a verified manual page.
              </p>
              <Link
                href="/tests"
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-label text-warning hover:underline"
              >
                View live test dashboard
                <Icon name="arrow_forward" size={16} />
              </Link>
            </Card>
          </StaggerItem>
        </div>
      </Container>
    </div>
  );
}
