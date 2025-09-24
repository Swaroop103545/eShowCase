import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Product } from '../../../types';
import { scale } from '../../../helpers/scale';
import { COLORS } from '../../../helpers/colors';

type Props = {
  product: Product;
  onPress: () => void;
};

const CARD_HEIGHT = scale(180);

const ProductCard: React.FC<Props> = ({ product, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, { height: CARD_HEIGHT }]}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <View style={styles.topInfo}>
          <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
            {product.title}
          </Text>
          <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>
        </View>

        <View style={styles.tagContainer}>
          <Text style={styles.tagText}>Free Shipping</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: scale(150),
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    elevation: 2,
    marginHorizontal: scale(6),
    marginVertical: scale(4),
    padding: scale(8),
    gap: scale(4),
  },
  image: {
    width: '100%',
    height: scale(80),
    borderRadius: 6,
    marginBottom: scale(6),
  },
  info: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topInfo: {
    gap: scale(4),
  },
  title: {
    fontSize: scale(9),
    fontWeight: '500',
    lineHeight: scale(14),
    color: '#303030',
    fontFamily: 'Roboto',
  },
  price: {
    fontSize: scale(12),
    fontWeight: '700',
    color: COLORS.text,
  },
  tagContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: scale(14),
    paddingVertical: scale(3),
    paddingHorizontal: scale(8),
    marginTop: scale(4),
  },
  tagText: {
    fontSize: scale(8),
    color: '#14AE5C',
    fontWeight: '600',
  },
});

export default ProductCard;
