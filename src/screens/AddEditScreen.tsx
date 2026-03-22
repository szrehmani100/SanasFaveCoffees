import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp, CommonActions } from '@react-navigation/native';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CoffeeShop } from '../types';
import { saveShop } from '../storage/coffeeStorage';
import { calculateOverallRating } from '../utils/rating';
import RatingInput from '../components/RatingInput';
import { RootStackParamList } from '../../App';

type AddEditRoute = RouteProp<RootStackParamList, 'AddEdit'>;

const DRAFT_KEY = 'coffee_draft';

interface Draft {
  name: string;
  city: string;
  country: string;
  favoriteDrink: string;
  pricing: number;
  vibes: number;
  coffeeQuality: number;
}

export default function AddEditScreen() {
  const navigation = useNavigation();
  const route = useRoute<AddEditRoute>();
  const existing = route.params?.shop;
  const draftLoaded = useRef(false);

  const [name, setName] = useState(existing?.name ?? '');
  const [city, setCity] = useState(existing?.city ?? '');
  const [country, setCountry] = useState(existing?.country ?? '');
  const [favoriteDrink, setFavoriteDrink] = useState(existing?.favoriteDrink ?? '');
  const [pricing, setPricing] = useState(existing?.pricingRating ?? 0);
  const [vibes, setVibes] = useState(existing?.vibesRating ?? 0);
  const [coffeeQuality, setCoffeeQuality] = useState(existing?.coffeeQualityRating ?? 0);

  // Load draft on mount (only for new entries, not edits)
  useEffect(() => {
    if (existing) return;
    AsyncStorage.getItem(DRAFT_KEY).then((data) => {
      if (data) {
        const draft: Draft = JSON.parse(data);
        setName(draft.name);
        setCity(draft.city);
        setCountry(draft.country);
        setFavoriteDrink(draft.favoriteDrink);
        setPricing(draft.pricing);
        setVibes(draft.vibes);
        setCoffeeQuality(draft.coffeeQuality);
      }
      draftLoaded.current = true;
    });
  }, []);

  // Auto-save draft whenever fields change
  useEffect(() => {
    if (!draftLoaded.current || existing) return;
    const draft: Draft = { name, city, country, favoriteDrink, pricing, vibes, coffeeQuality };
    AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [name, city, country, favoriteDrink, pricing, vibes, coffeeQuality]);

  const overall = pricing > 0 && vibes > 0 && coffeeQuality > 0
    ? calculateOverallRating(pricing, vibes, coffeeQuality)
    : 0;

  const handleSave = async () => {
    if (!name.trim() || !city.trim() || !country.trim() || !favoriteDrink.trim()) {
      Alert.alert('Missing fields', 'Please fill in all fields.');
      return;
    }
    if (pricing === 0 || vibes === 0 || coffeeQuality === 0) {
      Alert.alert('Missing ratings', 'Please rate all three categories.');
      return;
    }

    const shop: CoffeeShop = {
      id: existing?.id ?? uuidv4(),
      name: name.trim(),
      city: city.trim(),
      country: country.trim(),
      favoriteDrink: favoriteDrink.trim(),
      pricingRating: pricing,
      vibesRating: vibes,
      coffeeQualityRating: coffeeQuality,
      overallRating: overall,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };

    await saveShop(shop);
    await AsyncStorage.removeItem(DRAFT_KEY);
    // Pop back to Home so the list reloads fresh from storage
    navigation.dispatch(CommonActions.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    }));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.label}>Coffee Shop Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="e.g. Blue Bottle Coffee"
          placeholderTextColor="#bbb"
        />

        <Text style={styles.label}>City</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="e.g. Tokyo"
          placeholderTextColor="#bbb"
        />

        <Text style={styles.label}>Country</Text>
        <TextInput
          style={styles.input}
          value={country}
          onChangeText={setCountry}
          placeholder="e.g. Japan"
          placeholderTextColor="#bbb"
        />

        <Text style={styles.label}>Favorite Drink</Text>
        <TextInput
          style={styles.input}
          value={favoriteDrink}
          onChangeText={setFavoriteDrink}
          placeholder="e.g. Iced Oat Latte"
          placeholderTextColor="#bbb"
        />

        <View style={styles.divider} />

        <RatingInput label="Pricing" value={pricing} onChange={setPricing} />
        <RatingInput label="Vibes" value={vibes} onChange={setVibes} />
        <RatingInput label="Coffee Quality" value={coffeeQuality} onChange={setCoffeeQuality} />

        {overall > 0 && (
          <View style={styles.overallContainer}>
            <Text style={styles.overallLabel}>Overall Rating</Text>
            <Text style={styles.overallValue}>{overall.toFixed(1)} {'\u2605'}</Text>
          </View>
        )}

        <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
          <Text style={styles.saveButtonText}>
            {existing ? 'Update' : 'Save'} Coffee Shop
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0eb',
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a3728',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#2c1810',
    borderWidth: 1,
    borderColor: '#e0d5c9',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0d5c9',
    marginVertical: 20,
  },
  overallContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e0d5c9',
  },
  overallLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a3728',
  },
  overallValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#d4a574',
  },
  saveButton: {
    backgroundColor: '#4a3728',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
