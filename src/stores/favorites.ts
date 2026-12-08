import { defineStore } from 'pinia'
import type { Recipe } from '@/types'
import { useLocalStorage } from '@/stores/useLocalStorage'

export const favorites = defineStore('favorite', () => {
    const favoritesList = useLocalStorage<Recipe[]>('favoritesList', [])

    function addToFavorites(recipe: Recipe) {
        if (!isFavorite(recipe.idMeal)) {
            favoritesList.value.push(recipe)
        }
    }

    function removeFromFavorites(recipeId: string) {
        favoritesList.value = favoritesList.value.filter(item => item.idMeal !== recipeId)
    }

    function toggleFavorite(recipe: Recipe) {
        if (!isFavorite(recipe.idMeal)) {
            return addToFavorites(recipe)
        } else {
            return removeFromFavorites(recipe.idMeal)
        }
    }
    
    function isFavorite(recipeId: string) {
        return favoritesList.value.some(item => item.idMeal === recipeId)
    }

    return { favoritesList, toggleFavorite, isFavorite }
})
