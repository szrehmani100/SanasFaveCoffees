import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CoffeeShop } from '../types';

interface CoffeeShopCardProps {
  shop: CoffeeShop;
  rank: number;
  onPress: () => void;
}

export default function CoffeeShopCard({ shop, rank, onPress }: CoffeeShopCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.rankBadge}>
        <Text style={styles.rankText}>#{rank}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{shop.name}</Text>
        <Text style={styles.location}>
          {shop.city}, {shop.country}
        </Text>
        <Text style={styles.drink}>{shop.favoriteDrink}</Text>
      </View>
      <View style={styles.ratingContainer}>
        <Text style={styles.ratingNumber}>{shop.overallRating.toFixed(1)}</Text>
        <Text style={styles.ratingStar}>{'\u2605'}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rankBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4a3728',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2c1810',
  },
  location: {
    fontSize: 14,
    color: '#8b7355',
    marginTop: 2,
  },
  drink: {
    fontSize: 13,
    color: '#a0896e',
    marginTop: 2,
    fontStyle: 'italic',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#d4a574',
  },
  ratingStar: {
    fontSize: 18,
    color: '#d4a574',
  },
});
