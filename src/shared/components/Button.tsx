import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import {
  radius,
  size,
  spacing,
  TINTS,
  typography,
  useColors,
  type Tint,
} from '@/shared/theme';

export type ButtonProps = {
  label: string;
  onPress: () => void;
  tint?: Tint;
  accessibilityLabel?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  tint,
  accessibilityLabel = label,
  testID,
  style,
}: ButtonProps) {
  const colors = useColors();
  const { action, textOnAction } = tint ? TINTS[tint] : colors;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: action },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[typography.button, { color: textOnAction }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: size.touch,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
