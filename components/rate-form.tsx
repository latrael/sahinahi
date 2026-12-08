"use client";

import { useActionState, useState, useTransition } from "react";
import { rate, unrate } from "@/app/actions";
import { NahiIcon, SahiIcon } from "./icons";

export function RateForm({
  slug,
  initial,
}: {
  slug: string;
  initial: { sahi: boolean; review: string | null } | null;
}) {
  const [state, action, pending] = useActionState(rate, undefined);
  const [verdict, setVerdict] = useState<"sahi" | "nahi" | null>(initial ? (initial.sahi ? "sahi" : "nahi") : null);
  const [review, setReview] = useState(initial?.review ?? "");
  const [removing, startRemove] = useTransition();

  return (
    <div className="rate">
      <form action={action}>
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="verdict" value={verdict ?? ""} />
        <div className="verdicts" role="radiogroup" aria-label="Your verdict">
          <button
            type="button"
            role="radio"
            aria-checked={verdict === "sahi"}
            className={verdict === "sahi" ? "verdict sahi on" : "verdict sahi"}
            onClick={() => setVerdict("sahi")}
          >
            <SahiIcon size={22} /> Sahi
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={verdict === "nahi"}
            className={verdict === "nahi" ? "verdict nahi on" : "verdict nahi"}
            onClick={() => setVerdict("nahi")}
          >
            <NahiIcon size={22} /> Nahi
          </button>
        </div>
        <textarea
          className="textarea"
          name="review"
          maxLength={280}
          placeholder="Say why in a line or two (optional)"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />
        <div className="rate-foot">
          <span>
            {state?.error ? (
              <span className="error">{state.error}</span>
            ) : state?.ok ? (
              <span className="notice">{state.ok}</span>
            ) : (
              `${280 - review.length} characters left`
            )}
          </span>
          <span className="actions">
            {initial && (
              <button
                type="button"
                className="linkish"
                disabled={removing}
                onClick={() =>
                  startRemove(async () => {
                    await unrate(slug);
                    setVerdict(null);
                    setReview("");
                  })
                }
              >
                Remove
              </button>
            )}
            <button className="btn btn-dark" disabled={!verdict || pending}>
              {pending ? "Saving..." : initial ? "Update verdict" : "Submit verdict"}
            </button>
          </span>
        </div>
      </form>
    </div>
  );
}
