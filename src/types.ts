export type Meals = "Breakfast" | "Lunch" | "Snack" | "Dinner";


export interface Meal {
   mealType: Meals;
   calories: number;
   description: string;
}

export interface  Info{
   calories: number;
   description: string;
   mealType: Meals;
}