/**
 * Fader & Knob's own social profiles, for "follow us" links in emails and
 * anywhere else that wants them. Add only confirmed URLs (the handle is
 * "faderandknobb", with two b's). Every email that uses this list shows the
 * follow line for each entry automatically.
 */
export interface SocialProfile {
  /** Network name as shown to readers, e.g. "Instagram". */
  label: string;
  /** Full https URL of the profile page. */
  url: string;
}

export const SOCIAL_PROFILES: SocialProfile[] = [
  { label: "Instagram", url: "https://www.instagram.com/faderandknobb" },
];
