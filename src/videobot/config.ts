/**
 * The placement script, exactly as documented at
 * https://docs.videobot.com/placements/publish
 */
export const PLACEMENT_SCRIPT_URL = 'https://videobot.com/embed/placement.mjs';

/** Where placement content is served from. Derived from the script above. */
export const VIDEOBOT_ORIGIN = new URL(PLACEMENT_SCRIPT_URL).origin;

/**
 * The origin the hosted page claims.
 *
 * A React Native app has no origin, so we invent one. It is an identifier, not
 * an address — nothing ever fetches it and it does not need to exist in DNS —
 * but it is combined with the current route to form the page URL that placement
 * rules match against, and it shows up in analytics. Use something that names
 * your app.
 */
export const APP_ORIGIN = 'https://videobot-rn-demo.app';

export type VideobotConfig = {
  /** Your account's public id, from the dashboard. Not a secret. */
  accountId: string;
  /**
   * Placement name -> dashboard placement key, the same map you would pass to
   * `VideobotPlacement.configure()` on a website.
   */
  placements: Record<string, string>;
  /** Optional targeting parameters evaluated by your placement rules. */
  params?: Record<string, string>;
  /** Log page and bridge activity to the console. */
  debug?: boolean;
};
