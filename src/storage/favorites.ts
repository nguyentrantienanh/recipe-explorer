// src/storage/favorites.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Meal } from '../api/meals';

const KEY = 'favorite_meals';

export async function getFavorites(): Promise<Meal[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function isFavorite(idMeal: string) {
  const favs = await getFavorites();
  return favs.some(m => m.idMeal === idMeal);
}

export async function toggleFavorite(meal: Meal) {
  const favs = await getFavorites();
  const exists = favs.some(m => m.idMeal === meal.idMeal);
  const updated = exists ? favs.filter(m => m.idMeal !== meal.idMeal) : [...favs, meal];
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  return !exists;
}
