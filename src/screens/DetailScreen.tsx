import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { deleteShop } from '../storage/coffeeStorage';
import { RootStackParamList } from '../../App';

type DetailRoute = RouteProp<RootStackParamList, 'Detail'>;
type DetailNav = NativeStackNavigationProp<RootStackParamList, 'Detail'>;

function StarDisplay({ rating }: { rating: number }) {
  return (
    <Text style={styles.stars}>
      {[1, 2, 3, 4, 5].map((i) => (i <= rating ? '\u2605' : '\u2606')).join('')}
    </Text>
  );
}

export default function DetailScreen() {
  const navigation = useNavigation<DetailNav>();
  const route = useRoute<DetailRoute>();
  const { shop } = route.params;

  const handleDelete = () => {
    Alert.alert('Delete Coffee Shop', `Are you sure you want to remove "${shop.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteShop(shop.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.name}>{shop.name}</Text>
      <Text style={styles.location}>
        {shop.city}, {shop.country}
      </Text>

      <View style={styles.overallCard}>
        <Text style={styles.overallLabel}>Overall Rating</Text>
        <Text style={styles.overallValue}>{shop.overallRating.toFixed(1)} {'\u2605'}</Text>
      </View>

      <View style={styles.drinkCard}>
        <Text style={styles.drinkLabel}>Favorite Drink</Text>
        <Text style={styles.drinkValue}>{shop.favoriteDrink}</Text>
      </View>

      <TouchableOpacity
        style={styles.mapsCard}
        onPress={() => {
          const query = encodeURIComponent(`${shop.name}, ${shop.city}, ${shop.country}`);
          Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
        }}
        activeOpacity={0.7}
      >
        <Text style={styles.mapsLabel}>Location</Text>
        <Text style={styles.mapsLink}>Open in Google Maps {'\u2197'}</Text>
      </TouchableOpacity>

      <View style={styles.ratingsCard}>
        <View style={styles.ratingRow}>
          <Text style={styles.ratingLabel}>Pricing</Text>
          <StarDisplay rating={shop.pricingRating} />
        </View>
        <View style={styles.ratingRow}>
          <Text style={styles.ratingLabel}>Vibes</Text>
          <StarDisplay rating={shop.vibesRating} />
        </View>
        <View style={styles.ratingRow}>
          <Text style={styles.ratingLabel}>Coffee Quality</Text>
          <StarDisplay rating={shop.coffeeQualityRating} />
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('AddEdit', { shop })}
          activeOpacity={0.8}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
          activeOpacity={0.8}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0eb',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2c1810',
    marginBottom: 4,
  },
  location: {
    fontSize: 18,
    color: '#8b7355',
    marginBottom: 20,
  },
  overallCard: {
    backgroundColor: '#4a3728',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  overallLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: '#e8ddd0',
  },
  overallValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#d4a574',
  },
  drinkCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0d5c9',
  },
  drinkLabel: {
    fontSize: 14,
    color: '#8b7355',
    marginBottom: 4,
  },
  drinkValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c1810',
    fontStyle: 'italic',
  },
  mapsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0d5c9',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mapsLabel: {
    fontSize: 14,
    color: '#8b7355',
  },
  mapsLink: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2a7de1',
  },
  ratingsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e0d5c9',
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0ebe5',
  },
  ratingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a3728',
  },
  stars: {
    fontSize: 20,
    color: '#d4a574',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#4a3728',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#c0392b',
  },
  deleteButtonText: {
    color: '#c0392b',
    fontSize: 17,
    fontWeight: '700',
  },
});
