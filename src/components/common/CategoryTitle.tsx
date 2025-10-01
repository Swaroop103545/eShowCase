import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { scale } from '../../helpers/scale';
import { TYPO } from '../../helpers/typography';
import { COLORS } from '../../helpers/colors';

interface CategoryTitleProps {
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  onPress: () => void;
  customStyles?: ViewStyle;
}

const CategoryTitle: React.FC<CategoryTitleProps> = ({ title, icon, onPress, customStyles }) => {
  return (
    <View style={[styles.container, {...customStyles}]}>
      <View style={styles.left}>
        <MaterialCommunityIcons name={icon} size={scale(20)} color={COLORS.gradientStart} />
        <Text style={styles.title}>{title}</Text>
      </View>

      <TouchableOpacity onPress={onPress}>
        <Text style={styles.viewAll}>View All</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(6),
  },
  title: {
    ...TYPO.body,
    fontWeight: '800',
    color:COLORS.white
  },
  viewAll: {
    ...TYPO.small,
    color: COLORS.gradientStart,
  },
});

export default CategoryTitle;
