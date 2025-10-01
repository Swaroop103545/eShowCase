import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../helpers/colors';
import { scale } from '../../helpers/scale';
import { TYPO } from '../../helpers/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface PromoBannerProps {
  balance: string;
  income: string;
  expense: string;
  onPress: () => void;
}

const { width } = Dimensions.get('window');

const PromoBanner: React.FC<PromoBannerProps> = ({ balance, income, expense, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={[COLORS.gradientEnd, COLORS.gradientStart]}
        start={{ x: 0.8, y: 0.5 }}
        end={{ x: 1, y: 0.1 }}
        style={styles.gradient}
      >
        <Text style={styles.label}>Total Balance</Text>
        <Text style={styles.balance}>{balance}</Text>

        <View style={styles.statsRow}>
          <StatItem
            icon="arrow-up"
            iconColor={COLORS.gradientStart}
            label="Income"
            value={income}
          />
          <StatItem
            icon="arrow-down"
            iconColor={COLORS.error}
            label="Expense"
            value={expense}
          />
          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons name={'piggy-bank-outline'} size={24} color={COLORS.gradientStart} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const StatItem: React.FC<{
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  iconColor: string;
  label: string;
  value: string;
}> = ({ icon, iconColor, label, value }) => (
  <View style={styles.statItem}>
    <MaterialCommunityIcons name={icon} color={iconColor} size={24} />
    <View>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    borderRadius: scale(16),
    overflow: 'hidden',
  },
  gradient: {
    padding: scale(24),
    gap: scale(4)
  },
  label: {
    ...TYPO.small,
    color: COLORS.surface,
  },
  balance: {
    ...TYPO.heading,
    color: COLORS.white,
    marginVertical: scale(4),
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: scale(8),
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  statLabel: {
    ...TYPO.tiny,
    fontSize: scale(14),
    color: COLORS.textSecondary,
  },
  statValue: {
    ...TYPO.body,
    color: COLORS.white,
    fontWeight: '800'
  },
  iconButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconImage: {
    width: scale(24),
    height: scale(24),
    resizeMode: 'contain',
  },
});

export default PromoBanner;
