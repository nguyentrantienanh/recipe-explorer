// src/screens/CategoriesScreen.tsx
import { useEffect, useState } from 'react';
import { FlatList, TouchableOpacity, Text, View } from 'react-native';
import { listCategories } from '../api/meals';
import { useNavigation } from '@react-navigation/native';

export default function CategoriesScreen() {
  const [rows, setRows] = useState<{strCategory:string}[]>([]);
  const nav = useNavigation<any>();
  useEffect(()=>{ listCategories().then(setRows); },[]);
  return (
    <FlatList
      data={rows}
      keyExtractor={(i)=>i.strCategory}
      contentContainerStyle={{ padding:16 }}
      renderItem={({item})=>(
        <TouchableOpacity
          onPress={()=>nav.navigate('MealsByCategory', { category:item.strCategory })}
          style={{ padding:14, borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, marginBottom:10 }}
        >
          <Text style={{ fontWeight:'600' }}>{item.strCategory}</Text>
        </TouchableOpacity>
      )}
    />
  );
}
