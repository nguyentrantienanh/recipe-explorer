// src/screens/MealsByCategoryScreen.tsx
import { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { filterByCategory } from '../api/meals';
import MealCard from '../components/MealCard';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'MealsByCategory'>;

export default function MealsByCategoryScreen({ route, navigation }: Props) {
  const { category } = route.params;
  const [rows, setRows] = useState<any[]>([]);
  useEffect(()=>{ filterByCategory(category).then(setRows); },[category]);
  return (
    <FlatList
      data={rows}
      keyExtractor={(i)=>i.idMeal}
      contentContainerStyle={{ padding:16 }}
      renderItem={({item})=>(
        <MealCard meal={item} onPress={()=>navigation.navigate('MealDetail', { idMeal:item.idMeal, title:item.strMeal })}/>
      )}
    />
  );
}
