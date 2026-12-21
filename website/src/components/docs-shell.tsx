"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, PanelLeft, Search, ShieldCheck, Sun, X } from "lucide-react";
import { Sidebar } from "./sidebar";
import { SearchPalette } from "./search-palette";
import { ZoomControls } from "./zoom-controls";

export type NavDoc = { slug: string; title: string; group?: string };
export type NavCategory = { slug: string; title: string; docs: NavDoc[] };

const DESKTOP = "(min-width: 1024px)";

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

const noop = () => () => {};
function useModKey() {
  return useSyncExternalStore(
    noop,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"),
    () => "Ctrl",
  );
}

export function DocsShell({ nav, siteName, children }: { nav: NavCategory[]; siteName: string; children: React.ReactNode }) {
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const mod = useModKey();

  const toggleSidebar = useCallback(() => {
    if (window.matchMedia(DESKTOP).matches) setDesktopOpen((o) => !o);
    else setMobileOpen((o) => !o);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && !e.altKey && e.code === "KeyK") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (mod && !e.altKey && !e.shiftKey && e.code === "KeyB") {
        e.preventDefault();
        toggleSidebar();
      } else if (!mod && !e.altKey && e.code === "Slash" && !isTyping(e.target)) {
        e.preventDefault();
        if (e.shiftKey) toggleSidebar();
        else setSearchOpen(true);
      } else if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleSidebar]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="flex min-h-dvh">
      {/* mobile backdrop */}
      <div
        aria-hidden
        onClick={closeMobile}
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 lg:hidden ${mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        id="sidebar"
        aria-label="Topics"
        className={[
          "fixed inset-y-0 left-0 z-50 shrink-0 overflow-hidden border-r border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900",
          "transition-[translate,visibility] duration-300 ease-out",
          "lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:translate-x-0 lg:transition-[width,visibility]",
          mobileOpen ? "max-lg:translate-x-0" : "max-lg:invisible max-lg:-translate-x-full",
          desktopOpen ? "lg:w-64" : "lg:invisible lg:w-0",
        ].join(" ")}
      >
        <div className="flex h-full w-72 flex-col lg:w-64">
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-neutral-200 px-4 dark:border-neutral-800">
            <Link href="/" onClick={closeMobile} className="flex min-w-0 items-center gap-2 font-semibold">
              <ShieldCheck className="size-5 shrink-0 text-accent" aria-hidden />
              <span className="truncate text-sm">{siteName}</span>
            </Link>
            <button
              type="button"
              onClick={closeMobile}
              aria-label="Close sidebar"
              className="rounded-md p-1.5 text-neutral-500 hover:bg-neutral-200 lg:hidden dark:hover:bg-neutral-800"
            >
              <X className="size-4" />
            </button>
          </div>
          <Sidebar nav={nav} onNavigate={closeMobile} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-neutral-200 bg-white/80 px-3 backdrop-blur sm:px-4 dark:border-neutral-800 dark:bg-neutral-950/80">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            aria-controls="sidebar"
            title="Toggle sidebar (Shift+/)"
            className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            <Menu className="size-4 lg:hidden" />
            <PanelLeft className="hidden size-4 lg:block" />
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex w-full max-w-xs min-w-0 items-center gap-2 h-8 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-sm text-neutral-500 hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
          >
            <Search className="size-4 shrink-0" />
            <span className="truncate">Search topics…</span>
            <kbd className="ml-auto hidden rounded border border-neutral-300 px-1.5 font-mono text-[11px] sm:inline dark:border-neutral-700">
              {mod} K
            </kbd>
          </button>
          <div className="ml-auto" />
          <ZoomControls />
          <button
            type="button"
            aria-label="Toggle theme"
            title="Toggle theme"
            onClick={() => {
              const dark = document.documentElement.classList.toggle("dark");
              try {
                localStorage.setItem("theme", dark ? "dark" : "light");
              } catch {}
            }}
            className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            <Moon className="size-4 dark:hidden" />
            <Sun className="hidden size-4 dark:block" />
          </button>
        </header>
        <main className="min-w-0 flex-1 [zoom:var(--zoom,100%)]">{children}</main>
      </div>

      <SearchPalette nav={nav} open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
