"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import clsx from "clsx";
import Icon from "./Icon";
import { NAV_ITEMS } from "./navItems";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-[264px] lg:z-30 bg-primary text-on-primary border-r border-primary/60">
      <div className="h-16 flex items-center gap-3 px-5 border-b border-white/10">
        <div className="relative w-9 h-9 rounded-md bg-on-primary/10 flex items-center justify-center shrink-0">
          <Icon name="flight" size={22} className="text-on-primary" />
          <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-warning border border-primary flex items-center justify-center">
            <Icon name="verified_user" size={10} filled className="text-on-warning" />
          </span>
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-headline text-[17px] tracking-tight">AeroCite</span>
          <span className="font-mono text-[10px] text-primary-container/80 mt-1">
            REV 24.3
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link key={item.href} href={item.href} className="relative block">
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-white/10 rounded-lg"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span
                className={clsx(
                  "relative z-10 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-label transition-colors duration-150",
                  active
                    ? "text-on-primary"
                    : "text-primary-container/70 hover:text-on-primary"
                )}
              >
                <Icon name={item.icon} size={19} filled={active} />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-[12px] font-bold shrink-0">
            RK
          </div>
          <div className="flex flex-col leading-none min-w-0">
            <span className="text-xs font-medium truncate">
              R. Krishnamurthy
            </span>
            <span className="font-mono text-[10px] text-primary-container/70">
              A&amp;P #3849201
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
