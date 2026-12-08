import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { NahiIcon, SahiIcon } from "@/components/icons";
import { Poster } from "@/components/poster-card";
import { getUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { getScoredTitles } from "@/lib/scores";
import { year } from "@/lib/titles";

export const metadata: Metadata = { title: "Your ratings" };

export default async function Me() {
  const user = await getUser();
  if (!user) redirect("/login?next=/me");

  const [rows, all] = await Promise.all([
    sql`select title_slug, sahi, review from ratings where user_id = ${user.id} order by updated_at desc` as unknown as Promise<
      { title_slug: string; sahi: boolean; review: string | null }[]
    >,
    getScoredTitles(),
  ]);
  const bySlug = new Map(all.map((t) => [t.slug, t]));
  const sahi = rows.filter((r) => r.sahi).length;

  return (
    <div className="wrap" style={{ maxWidth: 820 }}>
      <h1 className="page-title" style={{ marginBottom: 4 }}>
        {user.name}
      </h1>
      <p className="empty" style={{ marginTop: 0 }}>
        @{user.username} · {rows.length} {rows.length === 1 ? "rating" : "ratings"}
        {rows.length > 0 && ` · ${sahi} Sahi, ${rows.length - sahi} Nahi`}
      </p>

      {rows.length ? (
        <div className="list" style={{ marginTop: 20 }}>
          {rows.map((r) => {
            const t = bySlug.get(r.title_slug);
            if (!t) return null;
            return (
              <Link href={`/title/${t.slug}`} className="list-item" key={t.slug}>
                <Poster t={t} sizes="48px" />
                <div>
                  <b>{t.name}</b>
                  <span className="empty">
                    {" "}
                    · {year(t)} · {t.language}
                  </span>
                  {r.review && <p>{r.review}</p>}
                </div>
                {r.sahi ? <SahiIcon size={24} /> : <NahiIcon size={24} />}
              </Link>
            );
          })}
        </div>
      ) : (
        <p style={{ marginTop: 24 }}>
          You haven&apos;t rated anything yet.{" "}
          <Link href="/browse" style={{ fontWeight: 600 }}>
            Find something to rate
          </Link>
        </p>
      )}
    </div>
  );
}
