import { ScrollView, StyleSheet } from 'react-native';

import { spacing } from '../components/theme';
import { Code, CodeBlock, H1, H2, NavCard, P, Screen } from '../components/ui';
import { VideobotPlacement, useVirtualUrl } from '../src/videobot';

const SNIPPET = `<VideobotProvider config={{
  accountId: 'dev-demos-iwmxkz',
  placements: { gtm_embedded: 'gtm-embedded' },
}}>
  <App />
</VideobotProvider>

// wherever you want it
<VideobotPlacement name="gtm_embedded" />`;

export default function IndexScreen() {
  const virtualUrl = useVirtualUrl();

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <H1>Videobot Placements in React Native</H1>
        <P>
          Placements let you choose from the dashboard which videobot appears where, without changing
          your code. On the web that is a script and a <Code>{'<div>'}</Code>. React Native has
          neither, so each placement here is a WebView hosting exactly that published embed code —
          which means videos, stories, forms and calls to action are the real thing rather than a
          native imitation.
        </P>

        <H2>Integration</H2>
        <CodeBlock>{SNIPPET}</CodeBlock>
        <P>
          This screen is <Code>{virtualUrl}</Code>. That is the URL your placement rules match
          against, and it comes from the route, so a rule written for your website works here too.
        </P>

        <H2>An inline videobot</H2>
        <P>
          A placement resolving to a single videobot. The WebView reports its own height, so the
          slot below sizes itself to whatever the dashboard serves — and collapses to nothing if the
          placement is empty.
        </P>
        <VideobotPlacement name="gtm_embedded" />

        <H2>A stories row</H2>
        <P>
          The same component, a different placement. Tap a story: it opens full screen, because the
          WebView expands when its content does.
        </P>
        <VideobotPlacement name="gtm_stories" />

        <H2>And a floating one</H2>
        <P>
          Bottom right, on every screen — mounted once in the root layout rather than per screen.
        </P>

        <H2>More</H2>
        <NavCard
          href="/params"
          title="Targeting"
          subtitle="One placement, a different videobot per platform."
          meta="params"
        />
        <NavCard
          href="/routes/checkout"
          title="URLs"
          subtitle="How a route becomes the URL your placement rules see."
          meta="from_url"
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, paddingBottom: spacing.xl * 4 },
});
