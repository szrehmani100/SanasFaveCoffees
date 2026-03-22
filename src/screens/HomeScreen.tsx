import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CoffeeShop } from '../types';
import { getAllShops } from '../storage/coffeeStorage';
import CoffeeShopCard from '../components/CoffeeShopCard';
import { RootStackParamList } from '../../App';

type HomeNav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNav>();
  const [shops, setShops] = useState<CoffeeShop[]>([]);

  useFocusEffect(
    useCallback(() => {
      getAllShops().then((data) => {
        const sorted = data.sort((a, b) => b.overallRating - a.overallRating);
        setShops(sorted);
      });
    }, [])
  );

  return (
    <View style={styles.container}>
      {shops.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>{'\u2615'}</Text>
          <Text style={styles.emptyTitle}>No coffee shops yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap the + button to add your first favorite!
          </Text>
        </View>
      ) : (
        <FlatList
          data={shops}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <CoffeeShopCard
              shop={item}
              rank={index + 1}
              onPress={() => navigation.navigate('Detail', { shop: item })}
            />
          )}
          contentContainerStyle={styles.list}
        />
      )}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddEdit', {})}
        activeOpacity={0.8}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0eb',
  },
  list: {
    paddingVertical: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#4a3728',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8b7355',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4a3728',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  fabText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
    marginTop: -2,
  },
});
