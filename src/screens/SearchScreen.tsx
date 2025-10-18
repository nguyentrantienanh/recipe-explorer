// src/screens/SearchScreen.tsx
import { useState } from 'react';
import { View, TextInput, Button, FlatList } from 'react-native';
import { searchMeals } from '../api/meals';
import MealCard from '../components/MealCard';
import { useNavigation } from '@react-navigation/native';

export default function SearchScreen() {
  const [q, setQ] = useState('');
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const nav = useNavigation<any>();

  const onSearch = async () => {
    setLoading(true);
    setRows(await searchMeals(q.trim()));
    setLoading(false);
  };

  return (
    <View style={{ flex:1, padding:16 }}>
      <TextInput
        value={q} onChangeText={setQ} placeholder="Nhập tên món..."
        style={{ borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, padding:12, marginBottom:12 }}
      />
      <Button title={loading ? 'Đang tìm...' : 'Tìm kiếm'} onPress={onSearch} />
      <FlatList
        data={rows}
        keyExtractor={(item:any)=>item.idMeal}
        renderItem={({item})=>(
          <MealCard meal={item} onPress={()=>nav.navigate('MealDetail', { idMeal:item.idMeal, title:item.strMeal })} />
        )}
        contentContainerStyle={{ paddingTop:12 }}
      />
    </View>
  );
}
