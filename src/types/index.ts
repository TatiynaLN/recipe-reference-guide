// Интерфейс для одного рецепта
export interface Recipe {
    idMeal: string;
    strMeal: string;
    strCategory: string;
    strArea: string;
    strMealThumb: string;
    strInstructions: string;
    ingredients: string[];
}

// Интерфейс для элемента списка покупок
export interface ShoppingItem {
    id: string;
    name: string;
    isBought: boolean;
}