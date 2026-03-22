import AsyncStorage from '@react-native-async-storage/async-storage';
import { CoffeeShop } from '../types';

const STORAGE_KEY = 'coffee_shops';

export async function getAllShops(): Promise<CoffeeShop[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  return JSON.parse(data) as CoffeeShop[];
}

export async function saveShop(shop: CoffeeShop): Promise<void> {
  const shops = await getAllShops();
  const existingIndex = shops.findIndex((s) => s.id === shop.id);
  if (existingIndex >= 0) {
    shops[existingIndex] = shop;
  } else {
    shops.push(shop);
  }
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(shops));
}

export async function deleteShop(id: string): Promise<void> {
  const shops = await getAllShops();
  const filtered = shops.filter((s) => s.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
