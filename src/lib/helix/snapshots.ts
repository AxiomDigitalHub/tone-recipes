import type { PlatformBlock, PlatformTranslation, SnapshotColor } from "@/types/recipe";

/**
 * Song-part snapshots (intro, verse, chorus, solo).
 *
 * The recipe page, the tone notes, and the .hlx file all read the parts
 * through this module, so what a player sees on the page is what the
 * download does.
 */

/** Helix cuts a snapshot name off at ten characters. */
export const MAX_SNAPSHOT_NAME = 10;
/** Helix Floor and LT hold eight. HX Stomp holds three. */
export const MAX_SNAPSHOTS = 8;

/**
 * Snapshot switch colors, in the order Helix lists them. The file stores the
 * place in the list, so red is 2.
 */
export const SNAPSHOT_COLORS: SnapshotColor[] = [
  "auto", "white", "red", "dark orange", "light orange", "yellow",
  "green", "turquoise", "blue", "violet", "pink", "off",
];

export interface ResolvedSnapshot {
  name: string;
  /** What goes in the file. 0 lets Helix pick. */
  ledColor: number;
  notes: string;
  /** The whole chain with this part's changes applied, in chain order. */
  blocks: PlatformBlock[];
  /** Block name -> settings that move in at least one part. Same for every part. */
  moving: Record<string, string[]>;
}

/** Apply each part's changes to the chain. Throws on a change that hits nothing. */
export function resolveSnapshots(translation: PlatformTranslation): ResolvedSnapshot[] {
  const parts = translation.snapshots ?? [];
  if (parts.length > MAX_SNAPSHOTS) throw new Error(`Helix holds ${MAX_SNAPSHOTS} snapshots, got ${parts.length}`);

  const moving: Record<string, string[]> = {};
  for (const part of parts) {
    if (part.name.length > MAX_SNAPSHOT_NAME) throw new Error(`Snapshot name too long: "${part.name}"`);
    for (const change of part.changes) {
      const matches = translation.chain_blocks.filter((b) => b.block_name === change.block);
      if (matches.length !== 1) {
        throw new Error(`Snapshot "${part.name}": ${matches.length} blocks called "${change.block}"`);
      }
      for (const key of Object.keys(change.settings ?? {})) {
        if (!(key in matches[0].settings)) {
          throw new Error(`Snapshot "${part.name}": ${change.block} has no setting "${key}"`);
        }
        const keys = (moving[change.block] ??= []);
        if (!keys.includes(key)) keys.push(key);
      }
    }
  }

  return parts.map((part) => ({
    name: part.name,
    ledColor: SNAPSHOT_COLORS.indexOf(part.color ?? "auto"),
    notes: part.notes,
    moving,
    blocks: translation.chain_blocks.map((block) => {
      const change = part.changes.find((c) => c.block === block.block_name);
      if (!change) return block;
      return {
        ...block,
        enabled: change.enabled ?? block.enabled,
        settings: { ...block.settings, ...change.settings },
      };
    }),
  }));
}

export interface SnapshotCard {
  name: string;
  notes: string;
  /** One row for each thing that moves somewhere in the song. */
  rows: { label: string; value: string }[];
}

/**
 * What each part looks like, for people. Every part lists the same rows, so
 * two parts can be read side by side.
 */
export function snapshotCards(translation: PlatformTranslation | undefined): SnapshotCard[] {
  if (!translation?.snapshots?.length) return [];
  const switched = new Set(
    translation.snapshots.flatMap((s) => s.changes.filter((c) => c.enabled !== undefined).map((c) => c.block)),
  );
  return resolveSnapshots(translation).map((part) => ({
    name: part.name,
    notes: part.notes,
    rows: part.blocks.flatMap((block) => [
      ...(switched.has(block.block_name)
        ? [{ label: block.block_name, value: block.enabled === false ? "Off" : "On" }]
        : []),
      ...(part.moving[block.block_name] ?? []).map((key) => ({
        label: `${block.block_name} ${key}`,
        value: String(block.settings[key]),
      })),
    ]),
  }));
}
