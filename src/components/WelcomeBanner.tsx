import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useFadeSlideIn, useTheme } from '../hooks';
import { PrimaryButton } from './PrimaryButton';

interface WelcomeBannerProps {
  badgeText?: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onPressCta: () => void;
}

/**
 * Hero welcome card displayed when users open the app.
 */
export function WelcomeBanner({
  badgeText = 'WELCOME ABOARD',
  title,
  subtitle,
  ctaLabel,
  onPressCta,
}: WelcomeBannerProps) {
  const { colors, radius, spacing, typography } = useTheme();
  const entranceStyle = useFadeSlideIn(60, 20);

  return (
    <Animated.View
      style={[
        styles.card,
        entranceStyle,
        {
          backgroundColor: colors.primary,
          borderRadius: radius.lg,
          padding: spacing.lg,
        },
      ]}>
      <View pointerEvents="none" style={styles.orbLarge} />
      <View
        pointerEvents="none"
        style={[styles.orbSmall, { backgroundColor: colors.accent }]}
      />

      <View
        style={[
          styles.badge,
          {
            borderRadius: radius.full,
            paddingHorizontal: spacing.sm + 4,
            paddingVertical: spacing.xs + 1,
            marginBottom: spacing.md,
          },
        ]}>
        <View style={[styles.dot, { backgroundColor: colors.success }]} />
        <Text
          style={[
            typography.overline,
            { color: colors.textOnPrimary, marginLeft: spacing.xs + 2 },
          ]}>
          {badgeText}
        </Text>
      </View>

      <Text
        style={[
          typography.hero,
          { color: colors.textOnPrimary, marginBottom: spacing.sm },
        ]}>
        {title}
      </Text>

      <Text
        style={[
          typography.body,
          styles.subtitle,
          { marginBottom: spacing.lg },
        ]}>
        {subtitle}
      </Text>

      <PrimaryButton label={ctaLabel} onPress={onPressCta} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.24,
    shadowRadius: 20,
    elevation: 8,
  },
  orbLarge: {
    position: 'absolute',
    top: -45,
    right: -35,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  orbSmall: {
    position: 'absolute',
    bottom: -28,
    right: 28,
    width: 76,
    height: 76,
    borderRadius: 38,
    opacity: 0.28,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  subtitle: {
    maxWidth: '94%',
    color: 'rgba(255,255,255,0.88)',
  },
});
