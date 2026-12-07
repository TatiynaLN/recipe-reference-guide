import { defineStore } from 'pinia'
import { useLocalStorage } from '@/stores/useLocalStorage.js'

export const favorites = defineStore('favorite', () => {
    const favoritesList = useLocalStorage('favoritesList', [])

    function addToFavorites(recipe) {
        if (!isFavorite(recipe.idMeal)) {
            favoritesList.value.push(recipe)
        }
    }

    function removeFromFavorites(recipeId) {
        favoritesList.value = favoritesList.value.filter(item => item.idMeal !== recipeId)
    }

    function toggleFavorite(recipe) {
        if(!isFavorite(recipe.idMeal)) return addToFavorites(recipe)
        if(isFavorite(recipe.idMeal)) return removeFromFavorites(recipe.idMeal)
    }
    
    function isFavorite(recipeId) {
        return favoritesList.value.some(item => item.idMeal === recipeId)
    }

    return { favoritesList, toggleFavorite, isFavorite }
})
