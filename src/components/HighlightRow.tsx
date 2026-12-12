import React from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFadeSlideIn, useTheme } from '../hooks';

interface HighlightRowProps {
  step: string;
  title: string;
  subtitle: string;
  delay?: number;
  onPress?: () => void;
}

/**
 * Clean surface row used for onboarding milestones or quick-start items.
 */
export function HighlightRow({
  step,
  title,
  subtitle,
  delay = 220,
  onPress,
}: HighlightRowProps) {
  const { colors, radius, spacing, typography } = useTheme();
  const entranceStyle = useFadeSlideIn(delay, 14);

  return (
    <Animated.View style={entranceStyle}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [
          styles.row,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.md,
            padding: spacing.md,
            opacity: pressed ? 0.9 : 1,
          },
        ]}>
        <View
          style={[
            styles.stepBadge,
            {
              backgroundColor: colors.primarySoft,
              borderRadius: radius.full,
              marginRight: spacing.md,
            },
          ]}>
          <Text
            style={[
              typography.caption,
              styles.stepText,
              { color: colors.primary },
            ]}>
            {step}
          </Text>
        </View>

        <View style={styles.textGroup}>
          <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
            {title}
          </Text>
          <Text
            style={[
              typography.caption,
              styles.subtitle,
              { color: colors.textSecondary },
            ]}>
            {subtitle}
          </Text>
        </View>

        <Text style={[styles.chevron, { color: colors.textMuted }]}>›</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  stepBadge: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontWeight: '700',
  },
  textGroup: {
    flex: 1,
  },
  subtitle: {
    marginTop: 2,
  },
  chevron: {
    fontSize: 22,
    fontWeight: '600',
    marginLeft: 8,
  },
});
