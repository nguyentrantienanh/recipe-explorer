// src/screens/AreasScreen.tsx
import { useEffect, useState } from 'react';
import { FlatList, TouchableOpacity, Text } from 'react-native';
import { listAreas } from '../api/meals';
import { useNavigation } from '@react-navigation/native';

export default function AreasScreen() {
  const [rows, setRows] = useState<{strArea:string}[]>([]);
  const nav = useNavigation<any>();
  useEffect(()=>{ listAreas().then(setRows); },[]);
  return (
    <FlatList
      data={rows}
      keyExtractor={(i)=>i.strArea}
      contentContainerStyle={{ padding:16 }}
      renderItem={({item})=>(
        <TouchableOpacity
          onPress={()=>nav.navigate('MealsByArea', { area:item.strArea })}
          style={{ padding:14, borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, marginBottom:10 }}
        >
          <Text style={{ fontWeight:'600' }}>{item.strArea}</Text>
        </TouchableOpacity>
      )}
    />
  );
}
