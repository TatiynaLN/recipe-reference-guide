import type { Recipe } from '@/types'
const BASE_URL = `${import.meta.env.BASE_URL}recipes.json`

// Переменная для кеша
let cachedData: Recipe[] | null = null

async function loadAllRecipes(): Promise<Recipe[]> {
    // Если данные уже в кеше, возвращаем их (не делаем fetch)
    if (cachedData) return cachedData

    // Если кеша нет
    const response = await fetch(BASE_URL)
    if (!response.ok) {
        throw new Error('Ошибка загрузки данных')
    }
    
    // Сохраняем данные в кеш
    cachedData = await response.json() as Recipe[]
    return cachedData
}

// Экспортируем функцию получения всех рецептов (с фильтрацией)
export async function getMeals(query: string = ''): Promise<Recipe[]> {
    try {
        const data = await loadAllRecipes()
        const q = query.trim().toLowerCase()
        
        // Если запроса нет, возвращаем все
        if (!q) return data

        // Фильтруем
        return data.filter(meal => 
            meal.strMeal.toLowerCase().includes(q) || 
            meal.strCategory.toLowerCase().includes(q)
        )
    } catch (error) {
        console.error('Ошибка при поиске рецептов:', error)
        return []
    }
}

// Экспортируем функцию получения одного рецепта по ID
export async function getMeal(id: string): Promise<Recipe | null> {
    if (!id) return null // Защита, если ID пуст

    try {
        const data = await loadAllRecipes()
        // Ищем рецепт
        return data.find(meal => meal.idMeal === id) || null
    } catch (error) {
        console.error('Ошибка при получении рецепта:', error)
        return null
    }
}
