"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Search and group chips for a server-rendered list. The rows are already in
 * the HTML, so this only hides the ones that don't match: anything with
 * data-row (its search text) inside a data-group section.
 */
export default function ModelFilter({
  target,
  groups,
  placeholder,
}: {
  /** id of the element holding the rows. */
  target: string;
  groups: { id: string; title: string }[];
  placeholder: string;
}) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const [shown, setShown] = useState<number | null>(null);
  const ready = useRef(false);
  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);

  // A link can arrive with ?q=marshall or ?type=cab.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type") ?? "";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery(params.get("q") ?? "");
    if (groups.some((g) => g.id === type)) setGroup(type);
    ready.current = true;
  }, [groups]);

  useEffect(() => {
    const root = document.getElementById(target);
    if (!root || !ready.current) return;
    let total = 0;
    root.querySelectorAll<HTMLElement>("[data-group]").forEach((section) => {
      const inGroup = !group || section.dataset.group === group;
      let hits = 0;
      section.querySelectorAll<HTMLElement>("[data-row]").forEach((row) => {
        const match = inGroup && words.every((w) => row.dataset.row!.includes(w));
        row.hidden = !match;
        if (match) hits += 1;
      });
      section.hidden = hits === 0;
      total += hits;
    });
    // The count can only be known once the rows have been checked.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(words.length || group ? total : null);
  }, [target, words, group]);

  return (
    <div className="fk-lib-filter">
      <input
        type="search"
        className="fk-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <div className="fk-chips" role="group" aria-label="Filter by type">
        <button type="button" className="fk-chip" aria-pressed={group === ""} onClick={() => setGroup("")}>All</button>
        {groups.map((g) => (
          <button key={g.id} type="button" className="fk-chip" aria-pressed={group === g.id} onClick={() => setGroup(group === g.id ? "" : g.id)}>
            {g.title}
          </button>
        ))}
      </div>
      <p className="fk-body-sm fk-lib-note" role="status">
        {shown === 0 ? "Nothing matches. Try a brand, such as Marshall, or clear the search." : shown ? `Showing ${shown} ${shown === 1 ? "match" : "matches"}.` : ""}
      </p>
    </div>
  );
}
