import { ScrollView, StyleSheet, View } from 'react-native';

import { spacing } from '../components/theme';
import { Button, Code, CodeBlock, H1, H2, P, Screen } from '../components/ui';
import { VideobotPlacement, useVideobot } from '../src/videobot';

const PLATFORMS = ['iphone', 'android', 'other'];

export default function ParamsScreen() {
  const { config, setParam } = useVideobot();
  const current = config.params?.platform ?? '';

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <H1>Targeting</H1>
        <P>
          Placement rules can match on parameters you supply, not just the URL. This placement has
          one rule per platform, so the same <Code>{'<VideobotPlacement>'}</Code> resolves to a
          different videobot depending on what it is told.
        </P>
        <P>
          A website works this out by inspecting the browser&apos;s user agent. An app already knows,
          which makes the answer both simpler and more reliable.
        </P>

        <CodeBlock>{`<VideobotProvider config={{
  accountId: 'dev-demos-iwmxkz',
  placements: { platform_detection: 'platform-detection' },
  params: { platform: Platform.OS },
}}>`}</CodeBlock>

        <H2>Try it</H2>
        <P>Override the parameter and watch the videobot below change.</P>
        <View style={styles.buttons}>
          {PLATFORMS.map((platform) => (
            <Button
              key={platform}
              label={platform}
              active={current === platform}
              onPress={() => setParam('platform', platform)}
            />
          ))}
        </View>

        <VideobotPlacement name="platform_detection" />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, paddingBottom: spacing.xl * 4 },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.md },
});
