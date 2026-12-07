import { useLocalStorage } from '@/stores/useLocalStorage.js'

import { defineStore } from 'pinia'
import { computed } from 'vue'

export const useShoppingList = defineStore('shopping', () => {
    const shoppingItems = useLocalStorage('shoppingList', [])

    function addIngredients(recipe) {
        recipe.ingredients.forEach(ingredient => {
            const isAlreadyAdded = shoppingItems.value.some(item => item.name === ingredient)
            if (!isAlreadyAdded) {
                shoppingItems.value.push({ name: ingredient, isBought: false, id: crypto.randomUUID() })
            }
        });
    }

    function toggleBought(item) {
        item.isBought = !item.isBought
    }

    function removeItem(item) {
        shoppingItems.value = shoppingItems.value.filter(i => i.name !== item.name)
    }

    function clearList() {
        shoppingItems.value = []
    }

    const totalCount = computed(() => {
        return shoppingItems.value.length
    })

    return { shoppingItems, addIngredients, toggleBought, removeItem, clearList, totalCount}
})
