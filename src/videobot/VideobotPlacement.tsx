import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import { APP_ORIGIN, VIDEOBOT_ORIGIN } from './config';
import { openExternalLink } from './links';
import { buildPlacementPage } from './page';
import { useVideobot } from './VideobotProvider';
import { useVirtualUrl } from './useVirtualUrl';

/** Size of the collapsed box a floating placement sits in. */
const FLOATING_WIDTH = 260;
const FLOATING_HEIGHT = 150;

export type VideobotPlacementProps = {
  /** A key of the provider's `placements` map. */
  name: string;
  /**
   * Pin this placement to the bottom-right corner instead of laying it out
   * inline. Use it for placements that resolve to a floating widget, and mount
   * it once outside your navigator so it survives navigation.
   */
  floating?: boolean;
};

/**
 * One placement, rendered in a WebView that hosts Videobot's published embed
 * code. The equivalent of putting `<div data-videobot-placement="name">` on a
 * page.
 *
 * The WebView sizes itself to whatever the placement resolves to, and collapses
 * to nothing when a placement resolves to no content — which is normal.
 */
export function VideobotPlacement({ name, floating = false }: VideobotPlacementProps) {
  const { config } = useVideobot();
  const virtualUrl = useVirtualUrl();
  const { height: windowHeight } = useWindowDimensions();
  const [height, setHeight] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const html = useMemo(() => buildPlacementPage(name, config, floating), [name, config, floating]);

  const handleMessage = useCallback(
    (event: WebViewMessageEvent) => {
      let message: { type?: string; height?: number; fullscreen?: boolean };
      try {
        message = JSON.parse(event.nativeEvent.data);
      } catch {
        return;
      }

      if (config.debug) console.log(`[Videobot] ${name}`, message);

      if (message.type === 'height' && typeof message.height === 'number') {
        setHeight(message.height);
      } else if (message.type === 'fullscreen') {
        setFullscreen(Boolean(message.fullscreen));
      }
    },
    [config.debug, name],
  );

  // Two very different things arrive here. The placement loads its videobot
  // into an iframe, which must be allowed through. A call-to-action tries to
  // navigate the whole page, which must not be — it would replace the page the
  // placement lives on and take the placement with it.
  const handleShouldStartLoad = useCallback((request: { url: string; isTopFrame?: boolean }) => {
    const { url } = request;

    // Our own page.
    if (url === 'about:blank' || url.startsWith(APP_ORIGIN)) return true;

    // Content the placement is loading into a frame of its own.
    if (request.isTopFrame === false) return true;
    if (request.isTopFrame === undefined && url.startsWith(VIDEOBOT_ORIGIN)) return true;

    void openExternalLink(url);
    return false;
  }, []);

  const webView = (
    <WebView
      // Reload when the route changes so the placement re-resolves for the new
      // URL, and when the configuration changes.
      key={`${name}:${virtualUrl}:${JSON.stringify(config.params ?? {})}`}
      source={{ html, baseUrl: virtualUrl }}
      originWhitelist={['*']}
      onMessage={handleMessage}
      onShouldStartLoadWithRequest={handleShouldStartLoad}
      onOpenWindow={(event) => void openExternalLink(event.nativeEvent.targetUrl)}
      // Videos need to be able to start on their own and stay inline, or the
      // system takes over with its own fullscreen player.
      allowsInlineMediaPlayback
      mediaPlaybackRequiresUserAction={false}
      allowsFullscreenVideo
      javaScriptEnabled
      domStorageEnabled
      scrollEnabled={false}
      setSupportMultipleWindows
      opaque={false}
      androidLayerType="hardware"
      style={styles.webView}
    />
  );

  // The shape of this tree never changes — only styles do. Wrapping the WebView
  // differently when it expands would unmount and reload it, which resets the
  // placement and, because reloading changes what is on screen, oscillates.
  if (floating) {
    return (
      // `box-none` so the app stays tappable everywhere the placement is not.
      <View style={styles.floatingLayer} pointerEvents="box-none">
        <View style={fullscreen ? styles.fill : styles.floatingBox}>{webView}</View>
      </View>
    );
  }

  // An inline placement cannot escape the scroll view it sits in, so when its
  // content opens up it grows to the height of the screen instead.
  return <View style={{ height: fullscreen ? windowHeight : height }}>{webView}</View>;
}

const styles = StyleSheet.create({
  webView: { flex: 1, backgroundColor: 'transparent' },
  floatingLayer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  floatingBox: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: FLOATING_WIDTH,
    height: FLOATING_HEIGHT,
  },
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
