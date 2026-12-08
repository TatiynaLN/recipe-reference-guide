import { useLocalStorage } from '@/stores/useLocalStorage'
import type { Recipe, ShoppingItem } from '@/types'

import { defineStore } from 'pinia'
import { computed } from 'vue'

export const useShoppingList = defineStore('shopping', () => {
    const shoppingItems = useLocalStorage<ShoppingItem[]>('shoppingList', [])

    function addIngredients(recipe: Recipe) {
        const existingNames = new Set(shoppingItems.value.map(i => i.name.toLowerCase()))
        
        recipe.ingredients.forEach(ingredient => {
            const lowerName = ingredient.trim().toLowerCase();
            
            if (!existingNames.has(lowerName)) {
                shoppingItems.value.push({
                    name: capitalizeFirst(ingredient),
                    isBought: false,
                    id: crypto.randomUUID()
                })
                existingNames.add(lowerName);
            }
        });
    }

    function toggleBought(item: ShoppingItem) {
        item.isBought = !item.isBought
    }

    function removeItem(item: ShoppingItem) {
        shoppingItems.value = shoppingItems.value.filter(i => i.id !== item.id)
    }

    function clearList() {
        shoppingItems.value = []
    }

    const totalCount = computed(() => {
        return shoppingItems.value.length
    })

    // Первая буква заглавная, остальные — в нижний регистр
    function capitalizeFirst(str: string) {
        if (!str) return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
    } 


    return { shoppingItems, addIngredients, toggleBought, removeItem, clearList, totalCount}
})
