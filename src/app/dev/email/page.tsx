import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Weekly email preview",
  robots: { index: false, follow: false },
};

/**
 * /dev/email: the weekly email at inbox width and phone width, side by
 * side. Built from the newest draft in content/newsletters. Not indexed.
 */
export default function EmailPreview() {
  const frame = { border: "1px solid #dcdfe2", borderRadius: 12, background: "#fff", height: 1400 } as const;
  return (
    <div className="fk-wrap" style={{ padding: "32px 24px 64px" }}>
      <h1 className="fk-t2">Weekly email preview</h1>
      <p className="fk-body" style={{ margin: "8px 0 24px" }}>
        The newest draft, as it would be sent. Add ?news=0 to the frame address to see it without news.
      </p>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
        <iframe title="Inbox width" src="/dev/email/raw" style={{ ...frame, width: 680 }} />
        <iframe title="Phone width" src="/dev/email/raw" style={{ ...frame, width: 375 }} />
      </div>
    </div>
  );
}
