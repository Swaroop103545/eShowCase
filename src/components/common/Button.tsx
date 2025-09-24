import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ActivityIndicator, StyleProp, ViewStyle } from 'react-native';
import { COLORS } from '../../helpers/colors';
import { TYPO } from '../../helpers/typography';
import { scale } from '../../helpers/scale';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'filled' | 'outline' | 'gradient';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

const Button: React.FC<ButtonProps> = ({ title, onPress, variant = 'filled', disabled, loading, style }) => {
  const gradientStyle = variant === 'gradient' ? styles.gradient : {};
  return (
    <TouchableOpacity
      style={[styles.base, variant === 'filled' && styles.filled, variant === 'outline' && styles.outline, gradientStyle, disabled && styles.disabled, style]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.background} />
      ) : (
        <Text style={[styles.text, variant === 'outline' && { color: COLORS.background }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: scale(54),
    borderRadius: scale(27),
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: scale(8),
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  filled: {
    backgroundColor: COLORS.primary,
  },
  outline: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.background,
  },
  gradient: {
    backgroundColor: COLORS.gradientStart,
  },
  disabled: {
    backgroundColor: COLORS.disabled,
  },
  text: {
    ...TYPO.body,
    color: COLORS.background,
    fontWeight: 'bold',
  },
});

export default Button;
