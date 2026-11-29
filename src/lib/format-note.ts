/**
 * Clean a block note for display.
 *
 * Some recipe notes were written with raw markdown (**bold**) and shouted
 * words ("DEFAULT-ON. THIS is the trick", "the amp IS the tone"). The data
 * stays as written; this only changes how a note reads on the page.
 *
 * Only plain English words are lowered. Gear names and abbreviations
 * (TS808, JCM, MXR, QC, EQ, Friedman BE, the Katana's CLEAN channel)
 * are left alone, because they are not in the list.
 */
const SHOUTED = new Set([
  "DEFAULT-ON", "DEFAULT-OFF", "DEFAULT", "ALTERNATE", "OFF", "ON", "IS", "NOT",
  "THE", "THIS", "BEFORE", "AFTER", "STOMP", "DON'T", "HEAVILY", "LOW", "HIGH",
  "MORE", "IN", "INTO", "AND", "HUGE", "ALL", "HANDS", "GRUNGE", "SCOOP", "RECIPE", "REDUCES", "NO", "DIMED", "ICONIC", "NOTE", "OPTIONAL",
  "FIXED", "PARKED", "ZERO", "WAS", "TONE",
]);

const REPLACE: Record<string, string> = {
  "DEFAULT-ON": "default on",
  "DEFAULT-OFF": "default off",
};

export function formatNote(text: string): string {
  if (!text) return text;
  // Drop markdown emphasis markers but keep the words.
  let out = text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/__(.+?)__/g, "$1");
  // A named sound keeps its capitals.
  out = out.replace(/\bBROWN SOUND\b/g, "Brown Sound");

  out = out.replace(/(?<![\w-])[A-Z][A-Z'-]+(?![\w-])/g, (word, offset: number, whole: string) => {
    if (!SHOUTED.has(word)) return word;
    const lowered = REPLACE[word] ?? word.toLowerCase();
    const before = whole.slice(0, offset);
    const startsSentence = before.trim() === "" || /[.!?:]\s+$/.test(before);
    return startsSentence ? lowered.charAt(0).toUpperCase() + lowered.slice(1) : lowered;
  });
  // No em dashes on the page (typed " -- " or "\u2014"). One dash in a
  // sentence introduces what follows, so it becomes a colon. A pair sets
  // off an aside, so it becomes commas.
  out = out
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => {
      const DASH = /\s*(?:\s--\s|\u2014|\s\u2013\s)\s*/g;
      const count = (sentence.match(DASH) || []).length;
      if (count === 0) return sentence;
      const mark = count === 1 && !sentence.includes(":") ? ": " : ", ";
      return sentence.replace(DASH, mark);
    })
    .join(" ");
  return out;
}
