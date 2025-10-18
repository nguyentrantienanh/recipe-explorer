// src/components/MealCard.tsx
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function MealCard({ meal, onPress }: { meal:any; onPress: ()=>void }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ borderRadius:16, backgroundColor:'#fff', overflow:'hidden', marginBottom:12 }}>
      <Image source={{ uri: meal.strMealThumb }} style={{ width:'100%', height:180 }} />
      <View style={{ padding:12 }}>
        <Text style={{ fontWeight:'600', fontSize:16 }} numberOfLines={2}>{meal.strMeal}</Text>
      </View>
    </TouchableOpacity>
  );
}
