// src/screens/MealsByAreaScreen.tsx
import { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { filterByArea } from '../api/meals';
import MealCard from '../components/MealCard';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'MealsByArea'>;

export default function MealsByAreaScreen({ route, navigation }: Props) {
  const { area } = route.params;
  const [rows, setRows] = useState<any[]>([]);
  useEffect(()=>{ filterByArea(area).then(setRows); },[area]);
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
