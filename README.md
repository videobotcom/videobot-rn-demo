# videobot-rn-demo

**Videobot Placements in a React Native app.** A runnable Expo demo you can copy from.

[Placements](https://docs.videobot.com/placements/create) let you decide from the Videobot dashboard
which videobot appears where, without changing your code. On the web that is a script tag and a
`<div>`. React Native has neither — so each placement here is a WebView hosting **exactly that
published embed code**, which means videos, stories, forms and calls to action are the real thing
rather than a native imitation, and there is no private API to keep up with.

```tsx
<VideobotProvider config={{
  accountId: 'your-account-id',
  placements: { hero: 'hero-placement' },
}}>
  <App />
</VideobotProvider>

// wherever you want it
<VideobotPlacement name="hero" />
```

## Run it

```sh
npm install
npx expo start
```

Press `i` for the iOS simulator or `a` for an Android emulator. It runs in **Expo Go** — no dev
client, no native build, no credentials. The demo points at Videobot's public developer-demo account,
the same one behind the [web demos](https://videobotcom.github.io/developer-demos/).

## Copy it

Everything under [`src/videobot/`](src/videobot) is app-agnostic — five small files, no dependencies
beyond `react-native-webview` and `expo-web-browser`. Copy the directory into your project.

| File | |
| --- | --- |
| [`page.ts`](src/videobot/page.ts) | builds the page the WebView loads: the embed code, plus a script that measures it |
| [`VideobotPlacement.tsx`](src/videobot/VideobotPlacement.tsx) | the component |
| [`VideobotProvider.tsx`](src/videobot/VideobotProvider.tsx) | your account and placement keys |
| [`useVirtualUrl.ts`](src/videobot/useVirtualUrl.ts) | turns the current route into a URL — **the one file you may need to change** |
| [`links.ts`](src/videobot/links.ts) | opens calls to action in an in-app browser |

## The two things that need explaining

### Your app needs a URL

Placement rules target URLs, and an app has none. The WebView is given one via its `baseUrl`, so the
embed code sees a normal page address and your dashboard rules match against it.

With expo-router the route already is a path — `app/products/[slug].tsx` renders at
`/products/blue-hat` — so a rule you wrote for your website works unchanged, and there is no mapping
table to maintain. If your app's navigation does not line up with your site's URLs, translate between
them in `useVirtualUrl.ts` and tell whoever configures the placements what to expect. They cannot see
your code.

### A WebView does not know how tall it is

An iframe can size itself to its content. A WebView cannot, and it cannot draw outside its own bounds
either. So the page reports two things back to React Native:

- **its height**, so the slot matches the content and collapses to nothing when a placement resolves
  empty — which is normal and expected;
- **whether the content has opened up**, so the WebView can expand when a videobot or a story player
  takes over the screen.

Both are measured from the page's own DOM. Nothing here reaches into Videobot's internals.

## Known constraints

- **The floating widget owns its corner.** On the web the launcher floats above the page and lets
  clicks through everywhere it is not drawn. A WebView is a rectangle: while the launcher is visible,
  your own UI cannot receive taps in that corner. If that matters, move the launcher somewhere your
  UI has nothing tappable.
- **Inline placements cannot escape their scroll view.** When an inline placement opens something
  full screen it grows to the height of the screen, but it cannot cover your header the way a web
  overlay would.
- **One WebView per placement.** Each is a full browser context. Three on a screen is fine; on a long
  screen, mount them as they scroll into view rather than all at once.
- **Consent is not wired up.** The embed accepts consent parameters and an app has no browser consent
  layer to inherit from, so this is yours to connect before you ship.

## Before you ship

- Replace the account id and placement keys in [`app/_layout.tsx`](app/_layout.tsx). The account id is
  not a secret — it appears in the web embed snippet too — so it belongs in source.
- Set `APP_ORIGIN` in [`config.ts`](src/videobot/config.ts) to something that names your app. It is an
  identifier, not an address: nothing fetches it and it need not exist in DNS, but it appears in your
  analytics.
- Wire up consent.
- Check your store privacy disclosures cover what the embed collects.
- Test on both platforms. iOS and Android WebViews differ, particularly around links and transparency.

## Status

Verified end to end on the iOS simulator (iOS 18.5) and an Android emulator (API 35): placements
resolve and render, slots size themselves, the floating launcher opens and closes, a story opens the
player full screen, and calls to action open in an in-app browser without disturbing the placement.

Sample code, not a supported SDK — copy and adapt it, and pin to a commit rather than tracking `main`.
For questions about placements themselves see [docs.videobot.com](https://docs.videobot.com) or your
Videobot contact.

Expo SDK 57 · React Native 0.86 · MIT
