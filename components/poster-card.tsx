import Image from "next/image";
import Link from "next/link";
import type { ScoredTitle } from "@/lib/scores";
import { year } from "@/lib/titles";
import { CertifiedDot, Mini } from "./score";

export function Poster({ t, sizes, priority }: { t: ScoredTitle; sizes: string; priority?: boolean }) {
  return (
    <div className="poster">
      <Image src={t.poster} alt={`${t.name} poster`} fill sizes={sizes} priority={priority} />
      {t.scores.certified && (
        <span className="seal">
          <CertifiedDot />
        </span>
      )}
    </div>
  );
}

export function PosterCard({ t, priority }: { t: ScoredTitle; priority?: boolean }) {
  return (
    <Link href={`/title/${t.slug}`} className="card">
      <Poster t={t} sizes="(max-width: 820px) 140px, 180px" priority={priority} />
      <div className="card-title">{t.name}</div>
      <div className="card-meta">
        {year(t)} · {t.language}
        {t.kind === "Series" ? " · Series" : ""}
      </div>
      <div className="card-scores">
        <Mini pct={t.scores.critic} label="Critics" />
        <Mini pct={t.scores.audience} label="Audience" />
      </div>
    </Link>
  );
}

export function Row({
  title,
  href,
  items,
  ranked,
}: {
  title: string;
  href?: string;
  items: ScoredTitle[];
  ranked?: boolean;
}) {
  if (!items.length) return null;
  return (
    <section className="section">
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        {href && (
          <Link href={href} className="section-link">
            See all
          </Link>
        )}
      </div>
      <div className={ranked ? "row row-ranked" : "row"}>
        {items.map((t, i) =>
          ranked ? (
            <div className="ranked" key={t.slug}>
              <span className="rank" aria-hidden>
                {i + 1}
              </span>
              <PosterCard t={t} priority={i < 4} />
            </div>
          ) : (
            <PosterCard t={t} key={t.slug} />
          ),
        )}
      </div>
    </section>
  );
}
