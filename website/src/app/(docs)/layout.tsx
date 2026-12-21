import { DocsShell, type NavCategory } from "@/components/docs-shell";
import { getCategories } from "@/lib/content";
import { site } from "@/lib/site";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const nav: NavCategory[] = getCategories().map((c) => ({
    slug: c.slug,
    title: c.title,
    docs: c.docs.map(({ slug, title, group }) => ({ slug, title, group })),
  }));
  return (
    <DocsShell nav={nav} siteName={site.name}>
      {children}
    </DocsShell>
  );
}
