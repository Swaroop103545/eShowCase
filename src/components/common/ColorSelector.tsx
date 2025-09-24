import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../../helpers/colors';
import { scale } from '../../helpers/scale';

interface ColorSelectorProps {
  colors: string[];
  selected: string;
  onSelect: (color: string) => void;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({ colors, selected, onSelect }) => (
  <View style={styles.row}>
    {colors.map((color) => (
      <View key={color} style={styles.circleWrap}>
        <View
          style={[styles.circle, { backgroundColor: color }, selected === color && styles.selected]}
          onTouchEnd={() => onSelect(color)}
        />
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: scale(8),
  },
  circleWrap: {
    marginHorizontal: scale(4),
  },
  circle: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(12),
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  selected: {
    borderColor: COLORS.primary,
    borderWidth: 3,
  },
});

export default ColorSelector;
