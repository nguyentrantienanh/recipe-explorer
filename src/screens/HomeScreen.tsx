// src/screens/HomeScreen.tsx
import { useEffect, useState } from 'react';
import { ScrollView, RefreshControl, Button, View } from 'react-native';
import { randomMeal } from '../api/meals';
import MealCard from '../components/MealCard';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Tabs'>;

export default function HomeScreen({ navigation }: Props) {
  const [meal, setMeal] = useState<any|null>(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    setMeal(await randomMeal());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <ScrollView contentContainerStyle={{ padding:16 }}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}>
      {meal && (
        <MealCard
          meal={meal}
          onPress={() => navigation.navigate('MealDetail', { idMeal: meal.idMeal, title: meal.strMeal })}
        />
      )}
      <View style={{ marginTop:8 }}>
        <Button title="🔄 Random khác" onPress={load} />
      </View>
    </ScrollView>
  );
}
