import Link from "next/link";
import { Poster, Row } from "@/components/poster-card";
import { BigScores, CertifiedBadge } from "@/components/score";
import { byNewest, byTrending, getScoredTitles } from "@/lib/scores";
import { LANGUAGES, year } from "@/lib/titles";

export default async function Home() {
  const all = await getScoredTitles();
  const trending = [...all].sort(byTrending);
  const top = trending[0];
  const latest = [...all].filter((t) => t.kind === "Film").sort(byNewest);
  const certified = all.filter((t) => t.scores.certified).sort((a, b) => (b.scores.critic ?? 0) - (a.scores.critic ?? 0));
  const series = all.filter((t) => t.kind === "Series").sort(byTrending);
  const nahi = all.filter((t) => (t.scores.critic ?? 100) < 60).sort((a, b) => (a.scores.critic ?? 0) - (b.scores.critic ?? 0));

  return (
    <div className="wrap">
      <section className="feature">
        <Link href={`/title/${top.slug}`} aria-label={top.name}>
          <Poster t={top} sizes="(max-width: 820px) 120px, 220px" priority />
        </Link>
        <div>
          <div className="feature-eyebrow">#1 trending this week</div>
          <h1>
            <Link href={`/title/${top.slug}`}>{top.name}</Link>
          </h1>
          <div className="meta">
            <span>{year(top)}</span>
            <span className="dot" />
            <span>{top.language}</span>
            <span className="dot" />
            <span>{top.genres.join(", ")}</span>
            {top.scores.certified && <CertifiedBadge />}
          </div>
          <p>{top.synopsis}</p>
          <BigScores s={top.scores} />
        </div>
      </section>

      <Row title="Trending now" items={trending.slice(0, 10)} ranked href="/browse?sort=trending" />
      <Row title="Latest releases" items={latest.slice(0, 12)} href="/browse?sort=newest&kind=Film" />
      <Row title="Certified Sahi" items={certified} href="/browse?certified=1" />
      <Row title="Series to binge" items={series} href="/browse?kind=Series" />

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Browse by language</h2>
        </div>
        <div className="langs">
          {LANGUAGES.map((l) => {
            const n = all.filter((t) => t.language === l).length;
            return (
              <Link key={l} href={`/browse?lang=${l}`} className="lang">
                <b>{l}</b>
                <span>
                  {n} {n === 1 ? "title" : "titles"}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <Row title="Critics said Nahi" items={nahi} href="/browse?sort=critics_low" />
    </div>
  );
}
