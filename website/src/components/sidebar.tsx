"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { NavCategory } from "./docs-shell";

export function Sidebar({ nav, onNavigate }: { nav: NavCategory[]; onNavigate: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 overflow-y-auto overscroll-contain pb-6">
      {nav.map((c) => (
        <CategoryItem key={c.slug} category={c} pathname={pathname} onNavigate={onNavigate} />
      ))}
    </nav>
  );
}

function CategoryItem({ category, pathname, onNavigate }: { category: NavCategory; pathname: string; onNavigate: () => void }) {
  const isActive = category.docs.some((d) => pathname === `/docs/${d.slug}`);
  const [toggled, setToggled] = useState<boolean>();
  const open = toggled ?? isActive;
  const listId = `cat-${category.slug}`;

  return (
    <div className="border-b border-neutral-200 dark:border-neutral-800">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setToggled(!open)}
        className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
      >
        <span>{category.title}</span>
        <ChevronRight className={`size-4 shrink-0 text-neutral-500 transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
      </button>
      <div
        id={listId}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <ul className="overflow-hidden">
          {category.docs.map((d, i) => {
            const href = `/docs/${d.slug}`;
            const active = pathname === href;
            const showGroup = d.group && d.group !== category.docs[i - 1]?.group;
            return (
              <li key={d.slug}>
                {showGroup && (
                  <p className="px-6 pt-3 pb-1 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">{d.group}</p>
                )}
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={`mx-2 mb-0.5 block border-l-2 py-1.5 pr-2 pl-4 text-[13px] leading-snug ${
                    active
                      ? "border-accent bg-neutral-200/70 font-medium text-neutral-900 dark:bg-neutral-800 dark:text-white"
                      : "border-neutral-200 text-neutral-600 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-100"
                  }`}
                >
                  {d.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
