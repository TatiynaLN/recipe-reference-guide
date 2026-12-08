import { computed, type Ref  } from 'vue'
import type { Recipe } from '@/types'

export function useRecipeSearch(source: Ref<Recipe[]>, query: Ref<string>) {
    return computed<Recipe[]>(() => {
        const queryValue = query.value

        if (!queryValue.trim()) {
        return source.value
        }

        const transformQuery = queryValue.toLowerCase()
        return source.value.filter(meal =>
            meal.strMeal.toLowerCase().includes(transformQuery) ||
            meal.strCategory.toLowerCase().includes(transformQuery)
        )
    })
}
