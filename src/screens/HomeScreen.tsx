import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { APP_META } from '../assets';
import {
  FeatureCard,
  HighlightRow,
  ScreenContainer,
  WelcomeBanner,
} from '../components';
import { useGreeting, useTheme } from '../hooks';

/**
 * Initial landing screen that welcomes users when they open the application.
 */
export function HomeScreen() {
  const { colors, isDark, radius, spacing, toggleTheme, typography } =
    useTheme();
  const { formattedDate, greeting } = useGreeting();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleAction = (label: string) => {
    setStatusMessage(`${label} selected — ready for your next feature.`);
  };

  return (
    <ScreenContainer>
      <View style={[styles.header, { marginBottom: spacing.lg }]}>
        <View style={styles.headerText}>
          <Text style={[typography.overline, { color: colors.textMuted }]}>
            {formattedDate.toUpperCase()}
          </Text>
          <Text
            style={[
              typography.title,
              { color: colors.textPrimary, marginTop: spacing.xs },
            ]}>
            {greeting}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Toggle color theme"
          onPress={toggleTheme}
          style={({ pressed }) => [
            styles.themeToggle,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: radius.full,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
              opacity: pressed ? 0.8 : 1,
            },
          ]}>
          <View
            style={[
              styles.themeDot,
              { backgroundColor: isDark ? colors.accent : colors.primary },
            ]}
          />
          <Text
            style={[
              typography.caption,
              { color: colors.textPrimary, marginLeft: spacing.xs + 2 },
            ]}>
            {isDark ? 'Dark' : 'Light'}
          </Text>
        </Pressable>
      </View>

      <View style={{ marginBottom: spacing.lg }}>
        <WelcomeBanner
          badgeText="WELCOME ABOARD"
          title={`Welcome to ${APP_META.name}`}
          subtitle={APP_META.tagline}
          ctaLabel="Get Started"
          onPressCta={() =>
            setStatusMessage(
              'Welcome! Your workspace is set up and ready to build.',
            )
          }
        />
      </View>

      {statusMessage ? (
        <View
          style={[
            styles.toast,
            {
              backgroundColor: colors.surfaceElevated,
              borderColor: colors.primary,
              borderRadius: radius.md,
              padding: spacing.md,
              marginBottom: spacing.lg,
            },
          ]}>
          <Text style={[typography.caption, { color: colors.textPrimary }]}>
            {statusMessage}
          </Text>
        </View>
      ) : null}

      <View style={{ marginBottom: spacing.md }}>
        <Text
          style={[
            typography.subtitle,
            { color: colors.textPrimary, marginBottom: spacing.sm + 4 },
          ]}>
          Quick Highlights
        </Text>

        <View style={[styles.gridRow, { gap: spacing.sm + 4 }]}>
          <FeatureCard
            symbol="✦"
            title="Discover"
            description="Clean modular screens & flows"
            accentColor={colors.primary}
            accentSoftColor={colors.primarySoft}
            delay={120}
            onPress={() => handleAction('Discover')}
          />
          <FeatureCard
            symbol="◈"
            title="Design System"
            description="Adaptive light & dark tokens"
            accentColor={colors.accent}
            accentSoftColor={colors.accentSoft}
            delay={180}
            onPress={() => handleAction('Design System')}
          />
        </View>

        <View
          style={[
            styles.gridRow,
            { gap: spacing.sm + 4, marginTop: spacing.sm + 4 },
          ]}>
          <FeatureCard
            symbol="◎"
            title="Hooks Ready"
            description="Theme, greeting & motion hooks"
            accentColor={colors.success}
            accentSoftColor={
              isDark ? 'rgba(52, 211, 153, 0.16)' : 'rgba(16, 185, 129, 0.12)'
            }
            delay={240}
            onPress={() => handleAction('Hooks Ready')}
          />
          <FeatureCard
            symbol="⚡"
            title="Fast Start"
            description="Typed navigation architecture"
            accentColor={colors.primary}
            accentSoftColor={colors.primarySoft}
            delay={300}
            onPress={() => handleAction('Fast Start')}
          />
        </View>
      </View>

      <View style={{ marginTop: spacing.sm }}>
        <Text
          style={[
            typography.subtitle,
            { color: colors.textPrimary, marginBottom: spacing.sm + 4 },
          ]}>
          Foundation Overview
        </Text>

        <View style={{ gap: spacing.sm + 2 }}>
          <HighlightRow
            step="01"
            title="Structured src/ Folders"
            subtitle="components, hooks, assets, screens & navigations"
            delay={340}
            onPress={() => handleAction('Structured src/ Folders')}
          />
          <HighlightRow
            step="02"
            title="Welcoming First Launch"
            subtitle="Smooth entrance animation & clear visual hierarchy"
            delay={400}
            onPress={() => handleAction('Welcoming First Launch')}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  themeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  themeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  toast: {
    borderWidth: 1,
  },
  gridRow: {
    flexDirection: 'row',
  },
});
