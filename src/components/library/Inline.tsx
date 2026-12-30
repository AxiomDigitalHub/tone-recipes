import { Fragment, type ReactNode } from "react";
import Link from "next/link";

/**
 * Library copy with two bits of markdown: [text](href) and **bold**.
 * Site links use next/link, and outside links open in a new tab.
 */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export default function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = m.index;
    if (m[1]) out.push(<strong key={key}>{m[1]}</strong>);
    else if (m[3].startsWith("/")) out.push(<Link key={key} href={m[3]}>{m[2]}</Link>);
    else out.push(<a key={key} href={m[3]} target="_blank" rel="noopener noreferrer">{m[2]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}

/** The same copy as plain text, for structured data. */
export const plain = (text: string) => text.replace(TOKEN, (_, bold, label) => bold ?? label);
