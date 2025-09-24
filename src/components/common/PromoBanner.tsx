import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../helpers/colors';
import { scale } from '../../helpers/scale';

interface PromoBannerProps {
  title: string;
  subtitle: string;
  discount: string;
  category?: string;
  onPress: () => void;
}

const { width } = Dimensions.get('window');

const PromoBanner: React.FC<PromoBannerProps> = ({ 
  title, 
  subtitle, 
  discount, 
  onPress 
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={[COLORS.gradientEnd, COLORS.gradientStart]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.discount}>
              {discount} <Text style={styles.discountUnit}>DSCNT</Text>
            </Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>FREE SHIPPING</Text>
            </View>
          </View>

          <View style={styles.imageContainer}>
            <View style={styles.productPlaceholder} />
            <View style={[styles.productPlaceholder, styles.productPlaceholder2]} />
            <View style={[styles.productPlaceholder, styles.productPlaceholder3]} />
          </View>
        </View>

        <Text style={styles.validText}>
          * Valid from 27.03 to 01.04.2022. Min stock: 1 unit
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width - scale(16),
    marginHorizontal: scale(8),
    borderRadius: scale(16),
    overflow: 'hidden',
  },
  gradient: {
    padding: scale(20),
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: scale(16),
  },
  title: {
    fontSize: scale(20),
    fontWeight: 'bold',
    color: COLORS.background,
    marginBottom: scale(4),
  },
  discount: {
    fontSize: scale(36),
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: scale(4),
  },
  discountUnit: {
    fontSize: scale(14),
    fontWeight: '400',
  },
  subtitle: {
    fontSize: scale(14),
    color: COLORS.background,
    marginBottom: scale(12),
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: scale(12),
    paddingVertical: scale(6),
    borderRadius: scale(12),
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: scale(10),
    fontWeight: 'bold',
    color: COLORS.background,
  },
  imageContainer: {
    width: scale(120),
    height: scale(80),
    position: 'relative',
  },
  productPlaceholder: {
    position: 'absolute',
    width: scale(40),
    height: scale(40),
    borderRadius: scale(8),
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  productPlaceholder2: {
    top: scale(10),
    right: scale(20),
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  productPlaceholder3: {
    bottom: scale(10),
    right: scale(40),
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  validText: {
    fontSize: scale(10),
    color: 'rgba(255,255,255,0.8)',
    marginTop: scale(12),
  },
});

export default PromoBanner;
