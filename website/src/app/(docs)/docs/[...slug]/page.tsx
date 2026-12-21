import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { docHref, getAdjacent, getAllDocs, getCategories, getDoc } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return getAllDocs().map((d) => ({ slug: d.slug.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getDoc((await params).slug.join("/"));
  if (!doc) return {};
  const title = `${doc.title} — ${doc.categoryTitle}`;
  const url = docHref(doc);
  return {
    title,
    description: doc.description || site.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description: doc.description || site.description, url, siteName: site.name },
  };
}

export default async function DocPage({ params }: Props) {
  const doc = getDoc((await params).slug.join("/"));
  if (!doc) notFound();
  const category = getCategories().find((c) => c.slug === doc.category)!;
  const { prev, next } = getAdjacent(doc.slug);

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-neutral-500">
        <Link href="/" className="hover:text-neutral-900 dark:hover:text-neutral-100">{site.name}</Link>
        <ChevronRight className="size-3.5" aria-hidden />
        <Link href={docHref(category.docs[0])} className="hover:text-neutral-900 dark:hover:text-neutral-100">{category.title}</Link>
        {doc.group && (
          <>
            <ChevronRight className="size-3.5" aria-hidden />
            <span>{doc.group}</span>
          </>
        )}
        <ChevronRight className="size-3.5" aria-hidden />
        <span aria-current="page" className="text-neutral-800 dark:text-neutral-200">{doc.title}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{doc.title}</h1>

      <div className="prose prose-neutral dark:prose-invert mt-6 max-w-none prose-headings:scroll-mt-20 prose-a:text-emerald-600 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-emerald-400 prose-pre:border prose-pre:border-neutral-200 prose-pre:bg-neutral-50 prose-pre:text-neutral-800 dark:prose-pre:border-neutral-800 dark:prose-pre:bg-neutral-900 dark:prose-pre:text-neutral-200 prose-code:before:content-none prose-code:after:content-none prose-th:whitespace-nowrap prose-img:rounded-lg">
        <Markdown body={doc.body} file={doc.file} />
      </div>

      <nav aria-label="Pagination" className="mt-12 grid gap-4 border-t border-neutral-200 pt-6 sm:grid-cols-2 dark:border-neutral-800">
        {prev ? (
          <Link href={docHref(prev)} className="group rounded-xl border border-neutral-200 p-4 hover:border-accent dark:border-neutral-800">
            <span className="flex items-center gap-1 text-xs text-neutral-500"><ChevronLeft className="size-3.5" /> Previous</span>
            <span className="mt-1 block font-medium group-hover:text-accent">{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={docHref(next)} className="group rounded-xl border border-neutral-200 p-4 text-right hover:border-accent dark:border-neutral-800">
            <span className="flex items-center justify-end gap-1 text-xs text-neutral-500">Next <ChevronRight className="size-3.5" /></span>
            <span className="mt-1 block font-medium group-hover:text-accent">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
