import { getAssetPaths, readAsset } from "@/lib/content";

export const dynamicParams = false;

const TYPES: Record<string, string> = {
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  html: "text/html; charset=utf-8",
};

export function generateStaticParams() {
  return getAssetPaths().map((p) => ({ path: p.split("/") }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const rel = (await params).path.map(decodeURIComponent).join("/");
  // Allow-list check: only files listed by getAssetPaths are ever read.
  if (!getAssetPaths().includes(rel)) return new Response("Not found", { status: 404 });
  const ext = rel.split(".").pop()!.toLowerCase();
  return new Response(new Uint8Array(readAsset(rel)), {
    headers: { "Content-Type": TYPES[ext] ?? "application/octet-stream" },
  });
}
