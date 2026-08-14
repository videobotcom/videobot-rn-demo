import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { colors } from '../components/theme';
import { VideobotPlacement, VideobotProvider } from '../src/videobot';

/**
 * The whole Videobot setup. Same account and placement keys as the web demos —
 * the dashboard has no idea this is a native app, it just sees a URL.
 */
const videobot = {
  accountId: 'dev-demos-iwmxkz',
  placements: {
    gtm_embedded: 'gtm-embedded',
    gtm_stories: 'gtm-stories',
    gtm_widget: 'gtm-widget',
    platform_detection: 'platform-detection',
  },
  // Placement rules can target anything you pass here. A website has to sniff
  // the user agent for this; an app just knows.
  params: { platform: Platform.OS === 'ios' ? 'iphone' : Platform.OS },
  debug: __DEV__,
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <VideobotProvider config={videobot}>
        <View style={styles.root}>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.accentSoft,
              headerTitleStyle: { color: colors.text, fontSize: 16 },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          >
            <Stack.Screen name="index" options={{ title: 'videobot-rn-demo' }} />
            <Stack.Screen name="params" options={{ title: 'Targeting' }} />
            <Stack.Screen name="routes/[id]" options={{ title: 'URLs' }} />
          </Stack>

          {/* Mounted once, outside the navigator, so it survives navigation. */}
          <VideobotPlacement name="gtm_widget" floating />
        </View>
      </VideobotProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});
