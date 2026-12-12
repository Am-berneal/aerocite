export type NavItem = {
  href: string;
  label: string;
  icon: string;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/home", label: "Home", icon: "home" },
  { href: "/scan", label: "Scan", icon: "photo_camera" },
  { href: "/ask", label: "Ask Manual", icon: "forum" },
  { href: "/manuals", label: "Manuals", icon: "menu_book" },
  { href: "/review", label: "Review Queue", icon: "rule" },
  { href: "/fleet", label: "Fleet", icon: "flight" },
  { href: "/audit", label: "Audit Log", icon: "fact_check" },
  { href: "/tests", label: "Test Dashboard", icon: "monitoring" },
  { href: "/assistant", label: "ASME Assistant", icon: "school" },
  { href: "/settings", label: "Settings", icon: "settings" },
];

// Items shown in the compact mobile bottom tab bar
export const MOBILE_TAB_ITEMS: NavItem[] = [
  { href: "/home", label: "Home", icon: "home" },
  { href: "/scan", label: "Scan", icon: "photo_camera" },
  { href: "/ask", label: "Ask", icon: "forum" },
  { href: "/audit", label: "Audit", icon: "fact_check" },
];
