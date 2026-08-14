import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from './theme';

const monoFamily = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

export function Screen({ children }: { children: ReactNode }) {
  return <View style={styles.screen}>{children}</View>;
}

export function H1({ children }: { children: ReactNode }) {
  return <Text style={styles.h1}>{children}</Text>;
}

export function H2({ children }: { children: ReactNode }) {
  return <Text style={styles.h2}>{children}</Text>;
}

export function P({ children }: { children: ReactNode }) {
  return <Text style={styles.p}>{children}</Text>;
}

export function Code({ children }: { children: ReactNode }) {
  return <Text style={styles.codeInline}>{children}</Text>;
}

export function CodeBlock({ children }: { children: string }) {
  return (
    <View style={styles.codeBlock}>
      <Text style={styles.codeBlockText}>{children}</Text>
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Badge({
  label,
  tone = 'neutral',
}: {
  label: string;
  tone?: 'neutral' | 'ok' | 'warn' | 'bad';
}) {
  const toneStyle =
    tone === 'ok'
      ? styles.badgeOk
      : tone === 'warn'
        ? styles.badgeWarn
        : tone === 'bad'
          ? styles.badgeBad
          : styles.badgeNeutral;
  return (
    <View style={[styles.badge, toneStyle]}>
      <Text style={styles.badgeLabel}>{label}</Text>
    </View>
  );
}

export function KeyValue({ label, value }: { label: string; value: ReactNode }) {
  return (
    <View style={styles.kv}>
      <Text style={styles.kvKey}>{label}</Text>
      <Text style={styles.kvValue} selectable>
        {value}
      </Text>
    </View>
  );
}

export function NavCard({
  href,
  title,
  subtitle,
  meta,
}: {
  href: string;
  title: string;
  subtitle: string;
  meta?: string;
}) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.push(href as never)}
      style={({ pressed }) => [styles.navCard, pressed && styles.navCardPressed]}
    >
      <View style={styles.navCardBody}>
        <Text style={styles.navCardTitle}>{title}</Text>
        <Text style={styles.navCardSubtitle}>{subtitle}</Text>
        {meta ? <Text style={styles.navCardMeta}>{meta}</Text> : null}
      </View>
      <Text style={styles.navCardChevron}>›</Text>
    </Pressable>
  );
}

export function Button({
  label,
  onPress,
  active,
}: {
  label: string;
  onPress?: () => void;
  active?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        active && styles.buttonActive,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.buttonLabel, active && styles.buttonLabelActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  h1: { fontSize: 24, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  h2: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.muted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  p: { fontSize: 15, lineHeight: 23, color: colors.muted, marginBottom: spacing.sm },
  codeInline: { fontFamily: monoFamily, fontSize: 13, color: colors.code },
  codeBlock: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  codeBlockText: { fontFamily: monoFamily, fontSize: 12, lineHeight: 19, color: colors.code },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  badgeNeutral: { borderColor: colors.border, backgroundColor: colors.surfaceAlt },
  badgeOk: { borderColor: 'rgba(34,197,94,0.4)', backgroundColor: 'rgba(34,197,94,0.12)' },
  badgeWarn: { borderColor: 'rgba(245,158,11,0.4)', backgroundColor: 'rgba(245,158,11,0.12)' },
  badgeBad: { borderColor: 'rgba(239,68,68,0.4)', backgroundColor: 'rgba(239,68,68,0.12)' },
  badgeLabel: { fontFamily: monoFamily, fontSize: 11, color: colors.text },
  kv: { flexDirection: 'row', paddingVertical: 5, alignItems: 'flex-start' },
  kvKey: { fontFamily: monoFamily, fontSize: 12, color: colors.dim, width: 128 },
  kvValue: { fontFamily: monoFamily, fontSize: 12, color: colors.text, flex: 1 },
  navCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  navCardPressed: { backgroundColor: colors.surfaceAlt },
  navCardBody: { flex: 1 },
  navCardTitle: { fontSize: 16, fontWeight: '600', color: colors.text },
  navCardSubtitle: { fontSize: 13, color: colors.muted, marginTop: 2, lineHeight: 19 },
  navCardMeta: { fontFamily: monoFamily, fontSize: 11, color: colors.dim, marginTop: 6 },
  navCardChevron: { fontSize: 26, color: colors.dim, marginLeft: spacing.sm },
  button: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  buttonActive: { borderColor: colors.accentSoft, backgroundColor: 'rgba(108,92,231,0.18)' },
  buttonPressed: { opacity: 0.7 },
  buttonLabel: { fontFamily: monoFamily, fontSize: 13, color: colors.muted },
  buttonLabelActive: { color: colors.text },
});
