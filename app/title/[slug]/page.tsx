import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Poster, Row } from "@/components/poster-card";
import { BigScores, CertifiedBadge } from "@/components/score";
import { NahiIcon, SahiIcon } from "@/components/icons";
import { RateForm } from "@/components/rate-form";
import { getUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { byTrending, getScoredTitles } from "@/lib/scores";
import { formatDate, getTitle, year } from "@/lib/titles";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ critics?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getTitle(slug);
  if (!t) return {};
  return { title: `${t.name} (${year(t)})`, description: t.synopsis };
}

type AudienceReview = { name: string; username: string; sahi: boolean; review: string; updated_at: string };

function timeAgo(iso: string) {
  const d = (Date.now() - new Date(iso).getTime()) / 864e5;
  if (d < 1 / 24) return "just now";
  if (d < 1) return `${Math.floor(d * 24)}h ago`;
  if (d < 30) return `${Math.floor(d)}d ago`;
  return `${Math.floor(d / 30)}mo ago`;
}

export default async function TitlePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { critics: criticFilter } = await searchParams;
  const all = await getScoredTitles();
  const t = all.find((x) => x.slug === slug);
  if (!t) notFound();

  const user = await getUser();
  const [mine, audience] = await Promise.all([
    user
      ? (sql`select sahi, review from ratings where user_id = ${user.id} and title_slug = ${slug}` as unknown as Promise<
          { sahi: boolean; review: string | null }[]
        >)
      : Promise.resolve([]),
    sql`select u.name, u.username, r.sahi, r.review, r.updated_at from ratings r join users u on u.id = r.user_id
        where r.title_slug = ${slug} and r.review is not null order by r.updated_at desc limit 12` as unknown as Promise<AudienceReview[]>,
  ]);

  const critics =
    criticFilter === "sahi"
      ? t.critics.filter((c) => c.sahi)
      : criticFilter === "nahi"
        ? t.critics.filter((c) => !c.sahi)
        : t.critics;
  const more = all
    .filter((x) => x.slug !== t.slug && (x.language === t.language || x.genres.some((g) => t.genres.includes(g))))
    .sort((a, b) => Number(b.language === t.language) - Number(a.language === t.language) || byTrending(a, b))
    .slice(0, 12);

  const tab = (key: string | undefined, label: string) => (
    <Link
      href={key ? `/title/${slug}?critics=${key}#critics` : `/title/${slug}#critics`}
      className={criticFilter === key ? "chip on" : "chip"}
      scroll={false}
    >
      {label}
    </Link>
  );

  return (
    <div className="wrap">
      <div className="title-top">
        <div className="title-poster">
          <Poster t={t} sizes="(max-width: 820px) 160px, 260px" priority />
        </div>

        <div>
          <div className="title-head">
            <h1>{t.name}</h1>
            <div className="meta">
              <span>{year(t)}</span>
              <span className="dot" />
              <span>{t.language}</span>
              <span className="dot" />
              <span>{t.kind === "Series" ? `Series · ${t.platform}` : "Film"}</span>
              <span className="dot" />
              <span>{t.genres.join(", ")}</span>
            </div>
          </div>

          <div style={{ marginTop: 26 }}>
            {t.scores.certified && (
              <div style={{ marginBottom: 18 }}>
                <CertifiedBadge />
              </div>
            )}
            <BigScores s={t.scores} />
          </div>

          <div className="panel">
            <p className="synopsis">{t.synopsis}</p>
          </div>

          <div className="panel">
            <dl className="facts">
              <dt>{t.kind === "Series" ? "Premiered" : "Released"}</dt>
              <dd>{formatDate(t.released)}</dd>
              <dt>Language</dt>
              <dd>
                <Link href={`/browse?lang=${t.language}`}>{t.language}</Link>
              </dd>
              {t.platform && (
                <>
                  <dt>Streaming on</dt>
                  <dd>
                    {t.platform}
                    {t.seasons ? ` · ${t.seasons} season${t.seasons > 1 ? "s" : ""}` : ""}
                  </dd>
                </>
              )}
              <dt>Director</dt>
              <dd>{t.director}</dd>
              <dt>Cast</dt>
              <dd>{t.cast.join(", ")}</dd>
              <dt>Genre</dt>
              <dd>
                {t.genres.map((g, i) => (
                  <span key={g}>
                    {i > 0 && ", "}
                    <Link href={`/browse?genre=${g}`}>{g}</Link>
                  </span>
                ))}
              </dd>
            </dl>
          </div>

          <div className="panel" id="rate">
            <h2>{mine[0] ? "Your verdict" : "Sahi or Nahi?"}</h2>
            {user ? (
              <RateForm slug={t.slug} initial={mine[0] ?? null} />
            ) : (
              <div className="rate">
                <div className="verdicts">
                  <Link href={`/login?next=/title/${t.slug}%23rate`} className="verdict sahi">
                    <SahiIcon size={22} /> Sahi
                  </Link>
                  <Link href={`/login?next=/title/${t.slug}%23rate`} className="verdict nahi">
                    <NahiIcon size={22} /> Nahi
                  </Link>
                </div>
                <div className="rate-foot">
                  <span>
                    <Link href={`/login?next=/title/${t.slug}%23rate`} style={{ color: "var(--fg)", fontWeight: 600 }}>
                      Sign in
                    </Link>{" "}
                    to add your verdict to the audience score.
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="panel" id="critics">
            <h2>Critic reviews</h2>
            <div className="tabs">
              {tab(undefined, `All ${t.critics.length}`)}
              {tab("sahi", `Sahi ${t.scores.criticSahi}`)}
              {tab("nahi", `Nahi ${t.critics.length - t.scores.criticSahi}`)}
            </div>
            <div className="reviews">
              {critics.map((c) => (
                <article className="review" key={c.critic}>
                  <div className="review-head">
                    {c.sahi ? <SahiIcon size={22} /> : <NahiIcon size={22} />}
                    <div>
                      <div className="review-who">{c.critic}</div>
                      <div className="review-role">Critic</div>
                    </div>
                  </div>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel">
            <h2>Audience reviews</h2>
            {audience.length ? (
              <div className="reviews">
                {audience.map((r) => (
                  <article className="review" key={r.username}>
                    <div className="review-head">
                      {r.sahi ? <SahiIcon size={22} /> : <NahiIcon size={22} />}
                      <div>
                        <div className="review-who">{r.name}</div>
                        <div className="review-role">
                          @{r.username} · {timeAgo(r.updated_at)}
                        </div>
                      </div>
                    </div>
                    <p>{r.review}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="empty">No written reviews yet.</p>
            )}
          </div>
        </div>
      </div>

      <Row title={`More like ${t.name}`} items={more} />
    </div>
  );
}
