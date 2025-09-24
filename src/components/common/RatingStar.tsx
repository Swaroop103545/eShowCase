import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS } from '../../helpers/colors';
import { scale } from '../../helpers/scale';

interface RatingStarProps {
  rating: number;
  count?: number;
}

const RatingStar: React.FC<RatingStarProps> = ({ rating, count }) => (
  <View style={styles.row}>
    <Text style={styles.rating}>{rating.toFixed(1)}</Text>
    {count !== undefined && <Text style={styles.count}>({count})</Text>}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    width: scale(18),
    height: scale(18),
    marginRight: scale(4),
  },
  rating: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: scale(16),
    marginRight: scale(4),
  },
  count: {
    color: COLORS.textSecondary,
    fontSize: scale(14),
  },
});

export default RatingStar;
