"use client";

import { useState } from "react";

export default function PhotoCheckGrid({ rows }: { rows: { slug: string; src: string; credit: string }[] }) {
  const [state, setState] = useState<Record<string, string>>({});
  const mark = (slug: string, v: string) => setState((s) => ({ ...s, [slug]: v }));
  const failed = rows.filter((r) => state[r.slug]?.startsWith("FAIL"));
  const done = Object.keys(state).length;
  return (
    <div style={{ padding: 24 }}>
      <h1>
        Checked {done} of {rows.length}. Failed {failed.length}.
      </h1>
      <ul>
        {failed.map((r) => (
          <li key={r.slug}>FAILED {r.slug}</li>
        ))}
      </ul>
      <ul style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8, listStyle: "none", padding: 0 }}>
        {rows.map((r) => (
          <li key={r.slug} style={{ fontSize: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={r.src}
              alt=""
              referrerPolicy="no-referrer"
              style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", background: "#fff" }}
              onLoad={(e) => mark(r.slug, `OK ${e.currentTarget.naturalWidth}x${e.currentTarget.naturalHeight}`)}
              onError={() => mark(r.slug, "FAIL")}
            />
            <span>
              {r.slug.slice(0, 40)}: {state[r.slug] ?? "loading"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
