/**
 * Fader & Knob's own social profiles, for "follow us" links in emails and
 * anywhere else that wants them.
 *
 * Empty on purpose: the site does not link to any of its own social
 * profiles yet, and a guessed handle could send people to someone else's
 * account. Add a profile here once its URL is confirmed and every email
 * footer that uses this list shows the follow line automatically.
 */
export interface SocialProfile {
  /** Network name as shown to readers, e.g. "Instagram". */
  label: string;
  /** Full https URL of the profile page. */
  url: string;
}

export const SOCIAL_PROFILES: SocialProfile[] = [];
