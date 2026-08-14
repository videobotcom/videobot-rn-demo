import { useGlobalSearchParams, usePathname } from 'expo-router';
import { useMemo } from 'react';

import { APP_ORIGIN } from './config';

/**
 * The URL the placement script sees, and therefore the URL your dashboard rules
 * match against.
 *
 * A website gets this for free from the address bar. An app has to supply it,
 * and with expo-router the file path already is a path — `app/products/[slug].tsx`
 * renders at `/products/blue-hat` — so a rule written for a website matches the
 * app with no changes and nobody has to maintain a mapping table.
 *
 * If your app's navigation does not line up with your site's URLs, this is the
 * one place to translate between them.
 */
export function useVirtualUrl(): string {
  const pathname = usePathname();
  const params = useGlobalSearchParams();

  return useMemo(() => {
    const segments = new Set(pathname.split('/').filter(Boolean));
    const query = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
      if (typeof value !== 'string') continue;
      // expo-router reports path parameters alongside real query parameters,
      // so drop anything already visible in the path: /products/blue-hat should
      // not become /products/blue-hat?slug=blue-hat.
      if (segments.has(value)) continue;
      query.set(key, value);
    }

    const path = pathname.replace(/\/$/, '') || '/';
    const search = query.toString();
    return APP_ORIGIN + path + (search ? `?${search}` : '');
  }, [pathname, params]);
}
