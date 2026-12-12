import React from 'react';
import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { useTheme } from '../hooks';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'solid' | 'ghost';
  style?: ViewStyle;
}

/**
 * Modern pill-shaped action button with tactile press feedback.
 */
export function PrimaryButton({
  label,
  onPress,
  variant = 'solid',
  style,
}: PrimaryButtonProps) {
  const { colors, radius, spacing, typography } = useTheme();
  const isSolid = variant === 'solid';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          borderRadius: radius.full,
          paddingVertical: spacing.sm + 4,
          paddingHorizontal: spacing.lg,
          backgroundColor: isSolid ? colors.textOnPrimary : colors.primarySoft,
          opacity: pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        style,
      ]}>
      <Text
        style={[
          typography.subtitle,
          styles.label,
          { color: isSolid ? colors.primary : colors.textPrimary },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: '700',
  },
});
