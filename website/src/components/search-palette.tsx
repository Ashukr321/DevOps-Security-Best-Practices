"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import type { NavCategory } from "./docs-shell";

// Every typed word must appear somewhere (cmdk's fuzzy default matches too loosely).
function filter(_value: string, search: string, keywords?: string[]) {
  const hay = (keywords ?? []).join(" ").toLowerCase();
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((w) => hay.includes(w)) ? 1 : 0;
}

export function SearchPalette({ nav, open, onOpenChange }: { nav: NavCategory[]; open: boolean; onOpenChange: (o: boolean) => void }) {
  const router = useRouter();
  return (
    <Command.Dialog open={open} onOpenChange={onOpenChange} label="Search topics" filter={filter} loop>
      <Command.Input placeholder="Search topics…" />
      <Command.List>
        <Command.Empty>No matching topics.</Command.Empty>
        {nav.map((c) => (
          <Command.Group key={c.slug} heading={c.title}>
            {c.docs.map((d) => (
              <Command.Item
                key={d.slug}
                value={d.slug}
                keywords={[d.title, d.group ?? "", c.title]}
                onSelect={() => {
                  onOpenChange(false);
                  router.push(`/docs/${d.slug}`);
                }}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <FileText className="size-4 shrink-0 text-neutral-400" aria-hidden />
                  <span className="truncate">{d.title}</span>
                </span>
                <span className="shrink-0 text-xs text-neutral-500">{d.group ?? c.title}</span>
              </Command.Item>
            ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}
