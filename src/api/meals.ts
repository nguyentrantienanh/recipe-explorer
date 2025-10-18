// src/api/meals.ts
const BASE = 'https://www.themealdb.com/api/json/v1/1';

export type Meal = {
  idMeal: string;
  strMeal: string;
  strCategory?: string;
  strArea?: string;
  strMealThumb?: string;
  strYoutube?: string;
  [k: string]: any;
};

export async function randomMeal(): Promise<Meal|null> {
  const r = await fetch(`${BASE}/random.php`);
  const j = await r.json();
  return j.meals?.[0] ?? null;
}

export async function searchMeals(q: string): Promise<Meal[]> {
  const r = await fetch(`${BASE}/search.php?s=${encodeURIComponent(q)}`);
  const j = await r.json();
  return j.meals ?? [];
}

export async function listCategories(): Promise<{strCategory:string}[]> {
  const r = await fetch(`${BASE}/list.php?c=list`);
  const j = await r.json();
  return (j.meals ?? []).map((x:any)=>({strCategory:x.strCategory}));
}

export async function listAreas(): Promise<{strArea:string}[]> {
  const r = await fetch(`${BASE}/list.php?a=list`);
  const j = await r.json();
  return (j.meals ?? []).map((x:any)=>({strArea:x.strArea}));
}

export async function filterByCategory(c: string): Promise<Meal[]> {
  const r = await fetch(`${BASE}/filter.php?c=${encodeURIComponent(c)}`);
  const j = await r.json();
  return j.meals ?? [];
}

export async function filterByArea(a: string): Promise<Meal[]> {
  const r = await fetch(`${BASE}/filter.php?a=${encodeURIComponent(a)}`);
  const j = await r.json();
  return j.meals ?? [];
}

export async function getMealDetail(idMeal: string): Promise<Meal|null> {
  const r = await fetch(`${BASE}/lookup.php?i=${idMeal}`);
  const j = await r.json();
  return j.meals?.[0] ?? null;
}
