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
} from "lucide-react";
import { logout } from "@/app/actions/auth";
import { LogoOrb } from "@/components/three/logo-orb";

const NAV_ITEMS = [
  { href: "/", label: "Resumen", icon: LayoutDashboard },
  { href: "/editor", label: "Editor", icon: FileEdit },
  { href: "/ofertas", label: "Ofertas", icon: Briefcase },
  { href: "/versiones", label: "Descargas", icon: FolderDown },
];

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function AppSidebar({ userName }: { userName?: string }) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop: sidebar fija a la altura de pantalla */}
      <aside className="glass-surface fixed inset-y-0 left-0 z-30 hidden w-72 shrink-0 flex-col border-r border-sidebar-border bg-sidebar after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-gradient-to-b after:from-transparent after:via-primary/50 after:to-transparent md:flex">
        <div className="flex items-center gap-3 px-6 py-7">
          <LogoOrb className="glow-primary size-11 shrink-0 overflow-hidden rounded-2xl" />
          <div className="min-w-0">
            <span className="block text-xl font-semibold tracking-tight text-glow">
              AnderCV
            </span>
            <span className="block text-[0.7rem] tracking-wide text-muted-foreground uppercase">
              Hoja de vida
            </span>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 px-4">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                  active
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill-desktop"
                    className="glow-primary absolute inset-0 rounded-xl bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {!active && (
                  <span className="absolute inset-0 rounded-xl bg-transparent transition-colors group-hover:bg-sidebar-accent" />
                )}
                <Icon className="relative size-[1.1rem]" />
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-sidebar-border p-4">
          {userName && (
            <div className="flex items-center gap-3 rounded-xl px-2 py-1.5">
              <div className="glow-primary flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
                {initialsOf(userName)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground">Mi cuenta</p>
              </div>
            </div>
          )}
          <form action={logout}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
            >
              <LogOut className="size-4" />
              Cerrar sesion
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile: barra superior compacta */}
      <header className="glass-surface fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-sidebar-border bg-sidebar px-4 md:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <LogoOrb className="glow-primary size-8 shrink-0 overflow-hidden rounded-xl" />
          <span className="truncate text-base font-semibold tracking-tight text-glow">
            AnderCV
          </span>
        </div>
        <form action={logout}>
          <button
            type="submit"
            aria-label="Cerrar sesion"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
          >
            <LogOut className="size-4.5" />
          </button>
        </form>
      </header>

      {/* Mobile: barra inferior de navegacion */}
      <nav className="glass-surface fixed inset-x-0 bottom-0 z-30 flex h-16 items-stretch border-t border-sidebar-border bg-sidebar pb-[env(safe-area-inset-bottom)] md:hidden">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-1 flex-col items-center justify-center gap-0.5 text-[0.65rem] font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-active-pill-mobile"
                  className="absolute inset-x-3 top-1.5 h-0.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--glow)/0.8)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <Icon className="size-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
