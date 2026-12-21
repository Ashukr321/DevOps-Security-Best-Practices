import Link from "next/link";
import ReactMarkdown, { type ExtraProps } from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { DIAGRAM_MIN_SCALE, resolveImage, resolveLink, svgSize } from "@/lib/content";

type Element = NonNullable<ExtraProps["node"]>;

const assetPath = (url: string) => decodeURIComponent(url.replace(/^\/content\//, ""));

/**
 * <picture> with a prefers-color-scheme <source> (GitHub-style light/dark diagram).
 * The site switches theme with a class, so show both images and let CSS pick.
 */
function ThemedPicture({ node, file }: { node?: Element; file: string }) {
  const kids = (node?.children ?? []).filter((c): c is Element => c.type === "element");
  const img = kids.find((k) => k.tagName === "img");
  const darkSource = kids.find((k) => k.tagName === "source" && String(k.properties?.media ?? "").includes("dark"));
  const light = resolveImage(file, String(img?.properties?.src ?? ""));
  if (!light) return null;
  const dark = darkSource ? resolveImage(file, String(darkSource.properties?.srcSet ?? "")) : undefined;
  const alt = String(img?.properties?.alt ?? "");
  const size = light.endsWith(".svg") ? svgSize(assetPath(light)) : undefined;
  // diagrams keep a minimum width (labels stay readable) and scroll; other pictures just shrink
  const isDiagram = light.startsWith("/content/diagrams/");
  const style = size ? { minWidth: isDiagram ? Math.round(size.width * DIAGRAM_MIN_SCALE) : undefined, maxWidth: size.width } : undefined;
  const cls = "my-0 block h-auto w-full rounded-lg";
  return (
    <figure className="not-prose my-6 overflow-x-auto overscroll-x-contain">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light} alt={alt} width={size?.width} height={size?.height} style={style} className={`${cls} ${dark ? "dark:hidden" : ""}`} loading="lazy" />
      {dark && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={dark} alt={alt} width={size?.width} height={size?.height} style={style} className={`${cls} hidden dark:block`} loading="lazy" />
      )}
    </figure>
  );
}

/** Renders a note's markdown; links and images resolve relative to `file`. */
export function Markdown({ body, file }: { body: string; file: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={{
        a: ({ href, children }) => {
          const to = resolveLink(file, href ?? "");
          if (to === undefined) return <span>{children}</span>;
          if (/^https?:/.test(to)) return <a href={to} target="_blank" rel="noreferrer">{children}</a>;
          return <Link href={to}>{children}</Link>;
        },
        img: ({ src, alt, title }) => {
          const url = typeof src === "string" ? resolveImage(file, src) : undefined;
          // eslint-disable-next-line @next/next/no-img-element
          return url ? <img src={url} alt={alt ?? ""} title={title} loading="lazy" /> : null;
        },
        picture: ({ node }) => <ThemedPicture node={node} file={file} />,
        details: ({ children }) => (
          <details className="my-4 rounded-lg border border-neutral-200 px-4 py-2 dark:border-neutral-800 [&_pre]:my-2">{children}</details>
        ),
        summary: ({ children }) => (
          <summary className="cursor-pointer text-sm font-medium text-neutral-600 select-none dark:text-neutral-300">{children}</summary>
        ),
        table: ({ children }) => (
          <div className="overflow-x-auto">
            <table>{children}</table>
          </div>
        ),
      }}
    >
      {body}
    </ReactMarkdown>
  );
}
