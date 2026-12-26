"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileEdit,
  Briefcase,
  FolderDown,
  LogOut,
  Sparkles,
} from "lucide-react";
import { logout } from "@/app/actions/auth";

const NAV_ITEMS = [
  { href: "/", label: "Resumen", icon: LayoutDashboard },
  { href: "/editor", label: "Editor de CV", icon: FileEdit },
  { href: "/ofertas", label: "Adaptar a oferta", icon: Briefcase },
  { href: "/versiones", label: "Descargas", icon: FolderDown },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="glass-surface relative flex h-full w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex items-center gap-2.5 px-5 py-6">
        <div className="glow-primary relative flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles className="size-4.5" strokeWidth={2.25} />
        </div>
        <span className="text-lg font-semibold tracking-tight text-glow">AnderCV</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="glow-primary absolute inset-0 rounded-lg bg-primary"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {!active && (
                <span className="absolute inset-0 rounded-lg bg-transparent transition-colors group-hover:bg-sidebar-accent" />
              )}
              <Icon className="relative size-4" />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <form action={logout}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
          >
            <LogOut className="size-4" />
            Cerrar sesion
          </button>
        </form>
      </div>
    </aside>
  );
}
