import type { Metadata } from "next";
import Link from "next/link";
import { BrowseControls, type BrowseParams } from "@/components/browse-controls";
import { PosterCard } from "@/components/poster-card";
import { byNewest, byTrending, getScoredTitles, type ScoredTitle } from "@/lib/scores";
import { GENRES, LANGUAGES } from "@/lib/titles";

export const metadata: Metadata = { title: "Browse" };

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]/g, "");

function matches(t: ScoredTitle, q: string) {
  const hay = norm([t.name, t.director, ...t.cast, t.language, ...t.genres, t.platform ?? ""].join(" "));
  return norm(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

const SORTS: Record<string, (a: ScoredTitle, b: ScoredTitle) => number> = {
  trending: byTrending,
  newest: byNewest,
  critics: (a, b) => (b.scores.critic ?? -1) - (a.scores.critic ?? -1) || byTrending(a, b),
  audience: (a, b) => (b.scores.audience ?? -1) - (a.scores.audience ?? -1) || byTrending(a, b),
  critics_low: (a, b) => (a.scores.critic ?? 101) - (b.scores.critic ?? 101) || byTrending(a, b),
};

export default async function Browse({ searchParams }: { searchParams: Promise<BrowseParams> }) {
  const raw = await searchParams;
  const params: BrowseParams = Object.fromEntries(
    Object.entries(raw).filter(([, v]) => typeof v === "string" && v.length > 0),
  );
  const all = await getScoredTitles();

  let list = all;
  if (params.q) list = list.filter((t) => matches(t, params.q!));
  if (params.lang) list = list.filter((t) => t.language === params.lang);
  if (params.genre) list = list.filter((t) => t.genres.includes(params.genre!));
  if (params.kind) list = list.filter((t) => t.kind === params.kind);
  if (params.certified === "1") list = list.filter((t) => t.scores.certified);
  list = [...list].sort(SORTS[params.sort ?? "trending"] ?? byTrending);

  const heading = params.certified === "1" ? "Certified Sahi" : params.kind === "Series" ? "Series" : params.kind === "Film" ? "Films" : "Browse";

  return (
    <div className="wrap">
      <h1 className="page-title">{heading}</h1>
      <BrowseControls params={params} languages={LANGUAGES} genres={GENRES} />
      <div className="result-count">
        {list.length} {list.length === 1 ? "title" : "titles"}
        {params.q ? ` for "${params.q}"` : ""}
      </div>
      {list.length ? (
        <div className="grid">
          {list.map((t, i) => (
            <PosterCard key={t.slug} t={t} priority={i < 6} />
          ))}
        </div>
      ) : (
        <p className="empty">
          Nothing matches those filters. <Link href="/browse" style={{ color: "var(--fg)", fontWeight: 600 }}>Clear all</Link>
        </p>
      )}
    </div>
  );
}
