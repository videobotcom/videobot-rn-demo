import * as WebBrowser from 'expo-web-browser';
import { Linking } from 'react-native';

const ALLOWED_SCHEMES = ['http:', 'https:', 'mailto:', 'tel:', 'sms:'];

/**
 * Open a link a videobot's call-to-action asked for.
 *
 * On a website these open a tab. Inside a WebView they would replace the page
 * the placement lives on, so they are intercepted and handed to an in-app
 * browser instead.
 */
export async function openExternalLink(url: string): Promise<void> {
  let protocol: string;
  try {
    protocol = new URL(url).protocol;
  } catch {
    return;
  }
  if (!ALLOWED_SCHEMES.includes(protocol)) return;

  try {
    if (protocol === 'http:' || protocol === 'https:') {
      await WebBrowser.openBrowserAsync(url);
    } else {
      await Linking.openURL(url);
    }
  } catch {
    // A link failing to open should never take the app down.
  }
}
