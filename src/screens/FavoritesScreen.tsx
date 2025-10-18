// src/screens/FavoritesScreen.tsx
import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { getFavorites } from '../storage/favorites';
import MealCard from '../components/MealCard';
import { useNavigation } from '@react-navigation/native';

export default function FavoritesScreen() {
  const [rows, setRows] = useState<any[]>([]);
  const nav = useNavigation<any>();
  const load = async () => setRows(await getFavorites());
  useEffect(()=>{ const unsub = nav.addListener('focus', load); return unsub; },[nav]);
  return (
    <FlatList
      data={rows}
      keyExtractor={(i)=>i.idMeal}
      contentContainerStyle={{ padding:16 }}
      ListEmptyComponent={<View style={{ paddingTop:24 }}><Text>Chưa có món yêu thích.</Text></View>}
      renderItem={({item})=>(
        <MealCard meal={item} onPress={()=>nav.navigate('MealDetail', { idMeal:item.idMeal, title:item.strMeal })}/>
      )}
    />
  );
}
