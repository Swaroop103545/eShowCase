import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../helpers/colors';
import { TYPO } from '../../helpers/typography';
import { scale } from '../../helpers/scale';

interface CategoryButtonProps {
  title: string;
  onPress: () => void;
  active?: boolean;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ title, onPress, active = false }) => {
  return (
    <TouchableOpacity
      style={[styles.button, active && styles.activeButton]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, active && styles.activeText]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: scale(10),
    paddingVertical: scale(6),
    borderRadius: scale(20),
    marginRight: scale(8),
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  text: {
    ...TYPO.body,
    color: COLORS.text,
    fontWeight: '500',
  },
  activeText: {
    color: COLORS.background,
    fontWeight: '600',
  },
});

export default CategoryButton;
