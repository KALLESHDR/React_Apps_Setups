import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../hooks';

interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  contentStyle?: ViewStyle;
}

/**
 * Provides safe-area padding, adaptive StatusBar, and subtle ambient background accents.
 */
export function ScreenContainer({
  children,
  scrollable = true,
  contentStyle,
}: ScreenContainerProps) {
  const { colors, isDark, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  const innerContent = (
    <View
      style={[
        styles.inner,
        {
          paddingTop: insets.top + spacing.md,
          paddingBottom: insets.bottom + spacing.xl,
          paddingHorizontal: spacing.md,
        },
        contentStyle,
      ]}>
      {children}
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View
        pointerEvents="none"
        style={[
          styles.ambientTop,
          { backgroundColor: colors.glowPrimary },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          styles.ambientBottom,
          { backgroundColor: colors.glowAccent },
        ]}
      />
      {scrollable ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {innerContent}
        </ScrollView>
      ) : (
        innerContent
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    overflow: 'hidden',
  },
  scrollContent: {
    flexGrow: 1,
  },
  inner: {
    flex: 1,
  },
  ambientTop: {
    position: 'absolute',
    top: -110,
    right: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
  },
  ambientBottom: {
    position: 'absolute',
    bottom: -120,
    left: -90,
    width: 260,
    height: 260,
    borderRadius: 130,
  },
});
