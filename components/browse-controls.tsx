"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { SearchIcon } from "./icons";

export type BrowseParams = {
  q?: string;
  lang?: string;
  genre?: string;
  kind?: string;
  sort?: string;
  certified?: string;
};

export function BrowseControls({
  params,
  languages,
  genres,
}: {
  params: BrowseParams;
  languages: string[];
  genres: string[];
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [q, setQ] = useState(params.q ?? "");
  const first = useRef(true);

  function go(patch: Partial<BrowseParams>) {
    const next = { ...params, q, ...patch };
    const usp = new URLSearchParams();
    for (const [k, v] of Object.entries(next)) if (v) usp.set(k, v);
    const qs = usp.toString();
    startTransition(() => router.replace(qs ? `/browse?${qs}` : "/browse", { scroll: false }));
  }

  // Keep the box in sync when the query changes from elsewhere (e.g. header search).
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (document.activeElement !== inputRef.current) setQ(params.q ?? "");
  }, [params.q]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const id = setTimeout(() => go({ q }), 220);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const chip = (on: boolean, label: string, patch: Partial<BrowseParams>) => (
    <button type="button" key={label} className={on ? "chip on" : "chip"} onClick={() => go(patch)}>
      {label}
    </button>
  );

  return (
    <div className="filters">
      <div className="browse-search">
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            go({ q });
          }}
        >
          <SearchIcon />
          <input
            ref={inputRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search titles, cast, directors"
            aria-label="Search"
          />
        </form>
        <select
          className="select"
          aria-label="Sort"
          value={params.sort ?? "trending"}
          onChange={(e) => go({ sort: e.target.value === "trending" ? undefined : e.target.value })}
        >
          <option value="trending">Trending</option>
          <option value="newest">Newest</option>
          <option value="critics">Critics score</option>
          <option value="audience">Audience score</option>
          <option value="critics_low">Lowest critics score</option>
        </select>
        <label className="toggle">
          <input
            type="checkbox"
            checked={params.certified === "1"}
            onChange={(e) => go({ certified: e.target.checked ? "1" : undefined })}
          />
          Certified Sahi only
        </label>
      </div>

      <div className="filter-row">
        <span className="filter-label">Type</span>
        {chip(!params.kind, "All", { kind: undefined })}
        {chip(params.kind === "Film", "Films", { kind: "Film" })}
        {chip(params.kind === "Series", "Series", { kind: "Series" })}
      </div>
      <div className="filter-row">
        <span className="filter-label">Language</span>
        {chip(!params.lang, "All", { lang: undefined })}
        {languages.map((l) => chip(params.lang === l, l, { lang: l }))}
      </div>
      <div className="filter-row">
        <span className="filter-label">Genre</span>
        {chip(!params.genre, "All", { genre: undefined })}
        {genres.map((g) => chip(params.genre === g, g, { genre: g }))}
      </div>
    </div>
  );
}
