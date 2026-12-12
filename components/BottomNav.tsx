"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import clsx from "clsx";
import Icon from "./Icon";
import { MOBILE_TAB_ITEMS } from "./navItems";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Bottom Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface border-t border-outline-variant grid grid-cols-4 h-16"
    >
      {MOBILE_TAB_ITEMS.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            className="relative flex flex-col items-center justify-center gap-1"
          >
            {active && (
              <motion.span
                layoutId="bottomnav-active"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-primary rounded-full"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <motion.span whileTap={{ scale: 0.85 }}>
              <Icon
                name={item.icon}
                filled={active}
                className={clsx(active ? "text-primary" : "text-on-surface-variant")}
              />
            </motion.span>
            <span
              className={clsx(
                "font-label text-[11px]",
                active ? "text-primary" : "text-on-surface-variant"
              )}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
