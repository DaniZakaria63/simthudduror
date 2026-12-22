import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/shared/components/Icon';
import { ScreenHeader } from '@/shared/components/ScreenHeader';
import {
  radius,
  spacing,
  THEME_PREFERENCES,
  typography,
  useColors,
  useStyles,
  useThemeStore,
  type ColorTokens,
  type ThemePreference,
} from '@/shared/theme';

const THEME_OPTIONS = {
  system: { label: 'Ikuti sistem', icon: 'system' },
  light: { label: 'Terang', icon: 'light' },
  dark: { label: 'Gelap', icon: 'dark' },
} as const satisfies Record<ThemePreference, { label: string; icon: IconName }>;

export function SettingsScreen() {
  const colors = useColors();
  const styles = useStyles(createStyles);
  const { top } = useSafeAreaInsets();
  const { preference, setPreference } = useThemeStore();

  return (
    <ScrollView contentContainerStyle={[styles.content, { paddingTop: top }]}>
      <ScreenHeader title="Pengaturan" />
      <Text accessibilityRole="header" style={styles.groupTitle}>
        Tampilan
      </Text>
      <View accessibilityRole="radiogroup" style={styles.group}>
        {THEME_PREFERENCES.map(option => {
          const { label, icon } = THEME_OPTIONS[option];
          const isSelected = option === preference;
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityLabel={label}
              accessibilityState={{ checked: isSelected }}
              onPress={() => setPreference(option)}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            >
              <Icon name={icon} color={colors.textSecondary} size={20} />
              <Text style={styles.rowLabel}>{label}</Text>
              {isSelected ? (
                <Icon name="check" color={colors.textPrimary} size={20} />
              ) : null}
            </Pressable>
          );
        })}
      </View>
      <Text accessibilityRole="header" style={styles.groupTitle}>
        Tentang
      </Text>
      <View style={[styles.group, styles.about]}>
        <Text style={styles.rowLabel}>Simtudduror</Text>
        <Text style={styles.aboutText}>
          Aplikasi baca syair dan maulid. Gratis, tanpa akun, dan bisa dibuka
          tanpa internet.
        </Text>
      </View>
    </ScrollView>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: spacing.xl,
      paddingBottom: spacing.xxxl,
    },
    groupTitle: {
      ...typography.label,
      marginTop: spacing.md,
      marginBottom: spacing.md,
      color: colors.textSecondary,
    },
    group: {
      marginBottom: spacing.lg,
      borderRadius: radius.lg,
      backgroundColor: colors.bgSunken,
    },
    row: {
      minHeight: 56,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.lg,
      paddingHorizontal: spacing.xl,
    },
    pressed: {
      opacity: 0.6,
    },
    rowLabel: {
      ...typography.body,
      flexGrow: 1,
      color: colors.textPrimary,
    },
    about: {
      gap: spacing.xs,
      padding: spacing.xl,
    },
    aboutText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
  });
