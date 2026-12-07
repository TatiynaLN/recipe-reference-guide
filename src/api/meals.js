const BASE_URL = `${import.meta.env.BASE_URL}recipes.json`

export async function getMeals(query) {
    try {
        const response = await fetch(BASE_URL)

        if (!response.ok) {
            throw new Error('Ошибка загрузки данных')
        }

        const data = await response.json()

        // Если поисковый запрос пустой, возвращаем все рецепты
        if (!query.trim()) return data;

        // Ищем по названию блюда или по категории (например, "Курица" или "Паста")
        const lowerQuery = query.toLowerCase();

        return data.filter(meal =>
            meal.strMeal.toLowerCase().includes(lowerQuery) ||
            meal.strCategory.toLowerCase().includes(lowerQuery)
        );

    } catch (error) {
        console.error('Ошибка при поиске рецептов:', error);
        return [];
    }
}
