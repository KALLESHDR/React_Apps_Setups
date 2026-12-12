import React from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFadeSlideIn, useTheme } from '../hooks';

interface FeatureCardProps {
  symbol: string;
  title: string;
  description: string;
  accentColor: string;
  accentSoftColor: string;
  delay?: number;
  onPress?: () => void;
}

/**
 * Elevated bento-style card for quick actions and highlights on the Home screen.
 */
export function FeatureCard({
  symbol,
  title,
  description,
  accentColor,
  accentSoftColor,
  delay = 140,
  onPress,
}: FeatureCardProps) {
  const { colors, radius, spacing, typography } = useTheme();
  const entranceStyle = useFadeSlideIn(delay, 16);

  return (
    <Animated.View style={[styles.wrapper, entranceStyle]}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.md,
            padding: spacing.md,
            opacity: pressed ? 0.9 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: accentSoftColor,
              borderRadius: radius.sm,
              marginBottom: spacing.sm + 4,
            },
          ]}>
          <Text style={[styles.symbol, { color: accentColor }]}>{symbol}</Text>
        </View>

        <Text
          style={[
            typography.subtitle,
            { color: colors.textPrimary, marginBottom: spacing.xs },
          ]}>
          {title}
        </Text>

        <Text
          style={[
            typography.caption,
            { color: colors.textSecondary },
          ]}>
          {description}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  card: {
    flex: 1,
    borderWidth: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  iconBox: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    fontSize: 18,
    fontWeight: '700',
  },
});
