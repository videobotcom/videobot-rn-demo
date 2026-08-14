import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { VideobotConfig } from './config';

type VideobotContextValue = {
  config: VideobotConfig;
  /** Change a targeting parameter; mounted placements re-resolve. */
  setParam: (key: string, value: string) => void;
};

const VideobotContext = createContext<VideobotContextValue | null>(null);

/**
 * Holds the account and placement configuration for the app.
 *
 * This is the same information you would pass to `VideobotPlacement.configure()`
 * on a website; each placement's WebView calls `configure()` with it.
 */
export function VideobotProvider({
  config,
  children,
}: {
  config: VideobotConfig;
  children: ReactNode;
}) {
  const [params, setParams] = useState<Record<string, string>>(config.params ?? {});

  const setParam = useCallback((key: string, value: string) => {
    setParams((prev) => (prev[key] === value ? prev : { ...prev, [key]: value }));
  }, []);

  const value = useMemo<VideobotContextValue>(
    () => ({ config: { ...config, params }, setParam }),
    [config, params, setParam],
  );

  return <VideobotContext.Provider value={value}>{children}</VideobotContext.Provider>;
}

export function useVideobot(): VideobotContextValue {
  const context = useContext(VideobotContext);
  if (!context) throw new Error('useVideobot must be used inside a <VideobotProvider>');
  return context;
}
