import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DIAGRAM_MIN_SCALE, assetHref, docHref, getAllDocs, getAssetPaths, getCategories, svgSize } from "@/lib/content";
import { site } from "@/lib/site";

const MAX_LINKS = 6;
const MIND_MAP = "diagrams/svg/mind-map";

/** Hero banner, light/dark. Decorative: the H1 and description below carry its text. */
function Banner() {
  const light = "assets/banner-light.svg";
  if (!getAssetPaths().includes(light)) return null;
  const { width, height } = svgSize(light);
  return (
    <div aria-hidden className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-neutral-200 dark:ring-neutral-800">
      {(["light", "dark"] as const).map((theme) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={theme}
          src={assetHref(`assets/banner-${theme}.svg`)}
          alt=""
          width={width}
          height={height}
          fetchPriority="high"
          className={`h-auto w-full ${theme === "light" ? "block dark:hidden" : "hidden dark:block"}`}
        />
      ))}
    </div>
  );
}

/** Clickable mind map: <object> keeps the links inside the SVG working. */
function MindMap() {
  const light = `${MIND_MAP}-light.svg`;
  if (!getAssetPaths().includes(light)) return null;
  const { width, height } = svgSize(light);
  const style = { aspectRatio: `${width} / ${height}`, minWidth: Math.round(width * DIAGRAM_MIN_SCALE), maxWidth: width };
  const label = "Mind map of the guide. Each section links to its page.";
  return (
    <section aria-label="Mind map" className="mt-14 border-t border-neutral-200 pt-10 dark:border-neutral-800">
      <h2 className="text-sm font-medium tracking-wide text-neutral-500 uppercase">Map of the guide</h2>
      <div className="mt-4 overflow-x-auto overscroll-x-contain">
        {(["light", "dark"] as const).map((theme) => (
          <object
            key={theme}
            data={assetHref(`${MIND_MAP}-${theme}.svg`)}
            type="image/svg+xml"
            aria-label={label}
            style={style}
            className={`w-full rounded-lg ${theme === "light" ? "block dark:hidden" : "hidden dark:block"}`}
          >
            {label}
          </object>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const categories = getCategories();
  const docs = getAllDocs();
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <section>
        <Banner />
        <span className="mt-8 inline-block rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
          {docs.length} topics · {categories.length} categories
        </span>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">{site.name}</h1>
        <p className="mt-5 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">{site.description}</p>
        {docs[0] && (
          <Link
            href={docHref(docs[0])}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Start reading <ArrowRight className="size-4" />
          </Link>
        )}
      </section>

      <MindMap />

      <section aria-label="Categories" className="mt-14 grid gap-4 border-t border-neutral-200 pt-10 sm:grid-cols-2 lg:grid-cols-3 dark:border-neutral-800">
        {categories.map((c) => (
          <div key={c.slug} className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="font-semibold">
              <Link href={docHref(c.docs[0])} className="hover:text-accent">
                {c.title}
              </Link>
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {c.docs.slice(0, MAX_LINKS).map((d) => (
                <li key={d.slug}>
                  <Link href={docHref(d)} className="text-neutral-600 hover:text-accent dark:text-neutral-400">
                    {d.title}
                  </Link>
                </li>
              ))}
              {c.docs.length > MAX_LINKS && (
                <li className="text-neutral-500">+ {c.docs.length - MAX_LINKS} more</li>
              )}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
