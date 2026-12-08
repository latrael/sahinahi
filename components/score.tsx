import type { Scores } from "@/lib/scores";
import { StarSeal, VerdictIcon } from "./icons";

export function Mini({ pct, label }: { pct: number | null; label: string }) {
  return (
    <span className={pct === null ? "mini none" : "mini"} title={`${label} Sahi score`}>
      <VerdictIcon pct={pct} size={15} />
      {pct === null ? "--" : `${pct}%`}
    </span>
  );
}

export function CertifiedBadge() {
  return (
    <span className="seal-badge">
      <StarSeal size={15} />
      Certified Sahi
    </span>
  );
}

export function CertifiedDot() {
  return (
    <span className="seal-dot" title="Certified Sahi" aria-label="Certified Sahi">
      <StarSeal size={16} />
    </span>
  );
}

function BigScore({
  pct,
  label,
  sub,
  sahi,
  total,
}: {
  pct: number | null;
  label: string;
  sub: string;
  sahi: number;
  total: number;
}) {
  return (
    <div className="score">
      <div className="score-top">
        <VerdictIcon pct={pct} size={34} />
        <span className={pct === null ? "score-num none" : "score-num"}>{pct === null ? "--" : `${pct}%`}</span>
      </div>
      <div className="score-label">{label}</div>
      <div className="score-sub">{sub}</div>
      <div className={total ? "bar" : "bar empty"} aria-hidden>
        {total > 0 && <span style={{ width: `${(sahi / total) * 100}%` }} />}
      </div>
    </div>
  );
}

export function BigScores({ s }: { s: Scores }) {
  return (
    <div className="scores">
      <BigScore
        pct={s.critic}
        label="Critics"
        sub={`${s.criticSahi} Sahi of ${s.criticCount} reviews`}
        sahi={s.criticSahi}
        total={s.criticCount}
      />
      <BigScore
        pct={s.audience}
        label="Audience"
        sub={s.audienceCount ? `${s.audienceSahi} Sahi of ${s.audienceCount} ratings` : "No ratings yet"}
        sahi={s.audienceSahi}
        total={s.audienceCount}
      />
    </div>
  );
}
