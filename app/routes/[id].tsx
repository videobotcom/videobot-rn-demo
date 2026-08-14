import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { spacing } from '../../components/theme';
import { Code, CodeBlock, H1, H2, NavCard, P, Screen } from '../../components/ui';
import { VideobotPlacement, useVirtualUrl } from '../../src/videobot';

const EXAMPLES = ['checkout', 'pricing', 'support'];

export default function RouteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const virtualUrl = useVirtualUrl();

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <H1>URLs</H1>
        <P>
          Placement rules target URLs, and an app has none — so it supplies one. This screen is{' '}
          <Code>{virtualUrl}</Code>.
        </P>
        <P>
          It comes from the route: <Code>app/routes/[id].tsx</Code> renders at{' '}
          <Code>/routes/{id}</Code>. A rule you already wrote for your website —{' '}
          <Code>/routes/*</Code>, a wildcard, a prefix — matches the app unchanged, and there is no
          mapping table to maintain.
        </P>

        <H2>If your app and site disagree</H2>
        <P>
          Name the routes after the site, or translate in one place. Whichever you choose, tell
          whoever configures the placements — they cannot see your code.
        </P>
        <CodeBlock>{`// src/videobot/useVirtualUrl.ts
const ROUTE_TO_URL = {
  '/product-detail': '/products',
  '/tabs/offers':    '/campaigns/summer',
};`}</CodeBlock>

        <H2>Navigate and watch</H2>
        <P>Same screen, different URL. The placement below re-resolves each time.</P>
        {EXAMPLES.filter((example) => example !== id).map((example) => (
          <NavCard
            key={example}
            href={`/routes/${example}`}
            title={`/routes/${example}`}
            subtitle="Same screen, a different URL for the rules to match."
          />
        ))}

        <VideobotPlacement name="gtm_embedded" />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, paddingBottom: spacing.xl * 4 },
});
