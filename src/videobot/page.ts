import { PLACEMENT_SCRIPT_URL, type VideobotConfig } from './config';

/**
 * Builds the page each placement WebView loads.
 *
 * The Videobot half of this is the standard published embed code — the same
 * script tag and the same `<div data-videobot-placement>` you would put on a
 * website. Nothing about it is React Native specific, and it is the only
 * integration surface this project depends on.
 *
 * The page URL — which is what placement rules match on — comes from the
 * WebView's `baseUrl`, not from anything in this HTML.
 *
 * The second script is ours. It exists because a WebView, unlike an iframe, has
 * no idea how tall its content is and cannot draw outside its own bounds, so
 * the native side needs two things reported to it:
 *
 *   - how tall the placement is, so the container can match it;
 *   - whether the content has gone fullscreen, so the container can too.
 *
 * Both are measured from our own DOM rather than asked of Videobot.
 */
export function buildPlacementPage(
  name: string,
  config: VideobotConfig,
  /**
   * True for a floating launcher, where the videobot opening means it wants the
   * screen. An inline placement is already showing, so it announces itself as
   * open the moment it loads and that signal means nothing here.
   */
  expandOnOpen: boolean,
): string {
  const configure = {
    accountId: config.accountId,
    placements: config.placements,
    ...(config.params && Object.keys(config.params).length ? { params: config.params } : null),
  };

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<style>
  html, body { margin: 0; padding: 0; background: transparent; overflow: hidden; }

  /*
   * Placements are sized for the web, where a videobot usually sits in a column
   * beside other content — commonly 340px wide. A phone screen is narrower than
   * that videobot is tall, so let it use the full width it has.
   */
  [data-videobot-placement] {
    width: 100% !important;
  }
  [data-videobot-placement] iframe {
    width: 100% !important;
    max-width: none !important;
    display: block;
    border: 0;
  }
</style>
</head>
<body>

<div data-videobot-placement="${escapeAttribute(name)}"></div>

<script type="module">
  import VideobotPlacement from '${escapeAttribute(PLACEMENT_SCRIPT_URL)}';
  VideobotPlacement.configure(${JSON.stringify(configure)});
</script>

<script>
(function () {
  var lastHeight = -1;
  var lastFullscreen = null;

  function post(payload) {
    try {
      window.ReactNativeWebView.postMessage(JSON.stringify(payload));
    } catch (e) {}
  }

  // Has the placement opened something meant to take over the screen?
  //
  // Two signals, because neither alone is enough. Videobot announces opening
  // and closing to its host page, which is exact — but only meaningful for a
  // launcher. Anything else that takes over, a story player for instance, shows
  // up as a large fixed-position element, which we can see for ourselves.
  var EXPAND_ON_OPEN = ${expandOnOpen ? 'true' : 'false'};
  var opened = false;

  var overlayMatch = '';

  function hasOverlay() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var nodes = document.body.querySelectorAll('*');
    for (var i = 0; i < nodes.length; i++) {
      var style = window.getComputedStyle(nodes[i]);
      if (style.position !== 'fixed') continue;
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      if (parseFloat(style.opacity) === 0) continue;
      var box = nodes[i].getBoundingClientRect();
      if (box.width >= vw * 0.6 && box.height >= vh * 0.6) {
        overlayMatch =
          nodes[i].tagName + '.' + (nodes[i].className || '') +
          ' ' + Math.round(box.width) + 'x' + Math.round(box.height) +
          ' vp ' + vw + 'x' + vh;
        return true;
      }
    }
    overlayMatch = '';
    return false;
  }

  function isFullscreen() {
    return opened || hasOverlay();
  }

  function report() {
    // Fixed-position elements do not contribute to scrollHeight, so this stays
    // the height of the inline placement even while something is fullscreen.
    var height = Math.ceil(document.body.scrollHeight);
    if (height !== lastHeight) {
      lastHeight = height;
      post({ type: 'height', height: height });
    }

    var fullscreen = isFullscreen();
    if (fullscreen !== lastFullscreen) {
      lastFullscreen = fullscreen;
      post({ type: 'fullscreen', fullscreen: fullscreen, why: opened ? 'open-message' : overlayMatch });
    }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      report();
    });
  }

  new ResizeObserver(schedule).observe(document.body);
  new MutationObserver(schedule).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class'],
  });
  window.addEventListener('resize', schedule);

  window.addEventListener('message', function (event) {
    var action = event.data && event.data.action;
    if (!action) return;
    if (EXPAND_ON_OPEN && action === 'VIDEO_BOT_OPEN') opened = true;
    if (EXPAND_ON_OPEN && action === 'VIDEO_BOT_CLOSE') opened = false;
    schedule();
    if (action === 'VIDEO_BOT_ANALYTICS_EVENT' || action === 'VIDEOBOT_ANALYTICS_EVENT') {
      post({ type: 'analytics', event: event.data });
    }
  });

  schedule();
  window.setInterval(schedule, 1000);
})();
</script>

</body>
</html>`;
}

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
