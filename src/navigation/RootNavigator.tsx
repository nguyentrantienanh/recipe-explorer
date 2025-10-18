// src/navigation/RootNavigator.tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import AreasScreen from '../screens/AreasScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import MealsByCategoryScreen from '../screens/MealsByCategoryScreen';
import MealsByAreaScreen from '../screens/MealsByAreaScreen';
import MealDetailScreen from '../screens/MealDetailScreen';
import { Text } from 'react-native';

export type RootStackParamList = {
  Tabs: undefined;
  MealsByCategory: { category: string };
  MealsByArea: { area: string };
  MealDetail: { idMeal: string; title?: string };
};

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Categories: undefined;
  Areas: undefined;
  Favorites: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
 
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
      <Tab.Screen name="Areas" component={AreasScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="MealsByCategory" component={MealsByCategoryScreen} options={({ route }) => ({ title: route.params.category })}/>
      <Stack.Screen name="MealsByArea" component={MealsByAreaScreen} options={({ route }) => ({ title: route.params.area })}/>
      <Stack.Screen name="MealDetail" component={MealDetailScreen} options={({ route }) => ({ title: route.params.title ?? 'Meal Detail' })}/>
    </Stack.Navigator>
  );
}
