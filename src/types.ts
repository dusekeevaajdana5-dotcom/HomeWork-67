export type Meals = "Breakfast" | "Lunch" | "Snack" | "Dinner";


export interface Meal {

   mealType: Meals;
   calories: number;
   description: string;
}

export interface  Info{
   id?: string;
   calories: number;
   description: string;
   mealType: Meals;
}