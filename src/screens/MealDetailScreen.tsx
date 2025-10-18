// src/screens/MealDetailScreen.tsx
import { useEffect, useMemo, useState } from 'react';
import { Image, ScrollView, Text, View, Button, Linking } from 'react-native';
import { getMealDetail } from '../api/meals';
import { toggleFavorite, isFavorite } from '../storage/favorites';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { WebView } from 'react-native-webview';

type Props = NativeStackScreenProps<RootStackParamList, 'MealDetail'>;

export default function MealDetailScreen({ route }: Props) {
  const { idMeal } = route.params;
  const [meal, setMeal] = useState<any|null>(null);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    (async () => {
      const m = await getMealDetail(idMeal);
      setMeal(m);
      if (m) setFav(await isFavorite(m.idMeal));
    })();
  }, [idMeal]);

  const ingredients = useMemo(() => {
    if (!meal) return [];
    const list: {name:string; measure:string}[] = [];
    for (let i=1;i<=20;i++){
      const name = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (name && name.trim()) list.push({ name, measure: measure ?? '' });
    }
    return list;
  }, [meal]);

  const videoId = useMemo(()=>{
    const url = meal?.strYoutube;
    if (!url) return null;
    const v = url.split('v=')[1]?.split('&')[0];
    return v ?? null;
  },[meal]);

  if (!meal) return null;

  return (
    <ScrollView contentContainerStyle={{ padding:16, gap:12 }}>
      <Image source={{ uri: meal.strMealThumb }} style={{ width:'100%', height:220, borderRadius:16 }} />
      <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center' }}>
        <Text style={{ fontSize:20, fontWeight:'700', flex:1 }}>{meal.strMeal}</Text>
        <Button title={fav ? '❤️ Bỏ thích' : '🤍 Yêu thích'}
                onPress={async ()=> setFav(await toggleFavorite(meal))}/>
      </View>
      <Text>Category: {meal.strCategory} • Area: {meal.strArea}</Text>

      <Text style={{ fontWeight:'700', marginTop:8 }}>Nguyên liệu</Text>
      {ingredients.map((it, idx)=>(
        <Text key={idx}>• {it.name} — {it.measure}</Text>
      ))}

      <Text style={{ fontWeight:'700', marginTop:8 }}>Hướng dẫn</Text>
      <Text>{meal.strInstructions}</Text>

      {videoId && (
        <View style={{ height:220, marginTop:12, borderRadius:12, overflow:'hidden' }}>
          <WebView
            source={{ uri: `https://www.youtube.com/embed/${videoId}` }}
            allowsFullscreenVideo
          />
        </View>
      )}

      {!!meal.strSource && (
        <Button title="Nguồn gốc công thức" onPress={()=>Linking.openURL(meal.strSource)} />
      )}
    </ScrollView>
  );
}
