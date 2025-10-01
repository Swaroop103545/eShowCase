import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../helpers/colors';
import { scale } from '../../helpers/scale';
import { TYPO } from '../../helpers/typography';

type AmountType = 'positive' | 'negative';

interface CustomCardProps {
  title: string;
  subTitle: string;
  amount?: AmountType;
  value?: number;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
  color?: string;
  variant?: 'filled' | 'transactions' | 'profile';
  CustomContainerStyles?: ViewStyle;
  CustomTitleStyles?: TextStyle;
}

const CustomCard: React.FC<CustomCardProps> = ({
  title,
  subTitle,
  amount,
  value,
  icon,
  color = COLORS.gradientEnd,
  variant = 'filled',
  CustomContainerStyles,
  CustomTitleStyles
}) => {
  const isPositive = amount === 'positive';
  const isTransactions = variant === 'transactions';
  const isProfile = variant === 'profile';
  return (
    <TouchableOpacity disabled={!isTransactions && !isProfile} style={[styles.card, { backgroundColor: isTransactions ? COLORS.background : color }, {...CustomContainerStyles}]}>
      <View style={styles.leftSection}>
        <View style={{padding: scale(4), backgroundColor: COLORS.background, borderRadius: scale(32)}}>
        <MaterialCommunityIcons
          name={icon}
          size={scale(24)}
          color={COLORS.white}
          style={styles.icon}
          />
          </View>
        <View>
          <Text style={[TYPO.body, styles.title, {...CustomTitleStyles}]}>{title}</Text>
          {subTitle && <Text style={[TYPO.tiny, styles.subTitle]}>{subTitle}</Text>}
        </View>
      </View>

      {isProfile ?
        (
          <>
            <MaterialCommunityIcons name={'chevron-right'} color={COLORS.surface} size={24} />
          </>
        )
      : (<Text
        style={[
          TYPO.body,
          styles.amount,
          { color: isPositive ? COLORS.gradientStart : COLORS.error },
        ]}
      >
        {value}
      </Text>)}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: scale(6),
    padding: scale(18),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scale(6),
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(6),
  },
  icon: {
    padding: scale(8),
  },
  title: {
    color: COLORS.white,
    fontWeight: '800',
  },
  subTitle: {
    color: COLORS.textSecondary,
  },
  amount: {
    fontWeight: '700',
  },
});

export default CustomCard;
