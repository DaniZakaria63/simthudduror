import { StyleSheet, TextInput, View } from 'react-native';

import {
  radius,
  size,
  spacing,
  typography,
  useColors,
  useStyles,
  type ColorTokens,
} from '@/shared/theme';

import { Icon } from './Icon';
import { IconButton } from './IconButton';

export type SearchFieldProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
};

export function SearchField({
  value,
  onChangeText,
  placeholder,
}: SearchFieldProps) {
  const colors = useColors();
  const styles = useStyles(createStyles);

  return (
    <View style={styles.field}>
      <Icon name="search" color={colors.textMuted} size={20} />
      <TextInput
        accessibilityLabel={placeholder}
        autoCorrect={false}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        style={styles.input}
        value={value}
      />
      {value ? (
        <IconButton
          icon="clear"
          label="Hapus pencarian"
          onPress={() => onChangeText('')}
        />
      ) : null}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    field: {
      minHeight: size.touch,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingLeft: spacing.lg,
      borderRadius: radius.pill,
      backgroundColor: colors.bgSunken,
    },
    input: {
      ...typography.body,
      flex: 1,
      paddingVertical: spacing.sm,
      color: colors.textPrimary,
    },
  });
