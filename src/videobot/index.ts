/**
 * Videobot Placements for React Native.
 *
 * Sample code, not a supported SDK. Nothing here is app-specific — copy the
 * directory into your project. The integration is built entirely on Videobot's
 * published embed code, so there is no private API to keep up with.
 */

export { VideobotProvider, useVideobot } from './VideobotProvider';
export { VideobotPlacement, type VideobotPlacementProps } from './VideobotPlacement';
export { useVirtualUrl } from './useVirtualUrl';
export { openExternalLink } from './links';
export { APP_ORIGIN, PLACEMENT_SCRIPT_URL, type VideobotConfig } from './config';
