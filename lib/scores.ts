import "server-only";
import { cache } from "react";
import { sql } from "./db";
import { TITLES, type Title } from "./titles";

export type Scores = {
  critic: number | null; // percent Sahi
  criticCount: number;
  criticSahi: number;
  audience: number | null;
  audienceCount: number;
  audienceSahi: number;
  recent: number;
  certified: boolean;
};

export type ScoredTitle = Title & { scores: Scores };

export const CERTIFIED_RULE = {
  critic: 80,
  minCritics: 10,
  audience: 70,
};

function pct(sahi: number, total: number) {
  return total ? Math.round((sahi / total) * 100) : null;
}

export function isCertified(s: Omit<Scores, "certified">) {
  return (
    s.critic !== null &&
    s.critic >= CERTIFIED_RULE.critic &&
    s.criticCount >= CERTIFIED_RULE.minCritics &&
    s.audience !== null &&
    s.audience >= CERTIFIED_RULE.audience
  );
}

export const getScoredTitles = cache(async (): Promise<ScoredTitle[]> => {
  const rows = (await sql`
    select title_slug,
           count(*)::int as total,
           count(*) filter (where sahi)::int as sahi,
           count(*) filter (where updated_at > now() - interval '7 days')::int as recent
    from ratings group by title_slug`) as { title_slug: string; total: number; sahi: number; recent: number }[];
  const bySlug = new Map(rows.map((r) => [r.title_slug, r]));

  return TITLES.map((t) => {
    const a = bySlug.get(t.slug);
    const criticSahi = t.critics.filter((c) => c.sahi).length;
    const base = {
      critic: pct(criticSahi, t.critics.length),
      criticCount: t.critics.length,
      criticSahi,
      audience: pct(a?.sahi ?? 0, a?.total ?? 0),
      audienceCount: a?.total ?? 0,
      audienceSahi: a?.sahi ?? 0,
      recent: a?.recent ?? 0,
    };
    return { ...t, scores: { ...base, certified: isCertified(base) } };
  });
});

export function trendingScore(t: ScoredTitle) {
  return t.buzz * 3 + t.scores.recent * 2;
}

export function byTrending(a: ScoredTitle, b: ScoredTitle) {
  return trendingScore(b) - trendingScore(a) || b.released.localeCompare(a.released);
}

export function byNewest(a: ScoredTitle, b: ScoredTitle) {
  return b.released.localeCompare(a.released);
}
