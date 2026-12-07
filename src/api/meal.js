const BASE_URL = `${import.meta.env.BASE_URL}recipes.json`

export async function meal(mealId) {
    try {
        const response = await fetch(BASE_URL)

        if (!response.ok) {
            throw new Error('Ошибка загрузки')
        }

        const data = await response.json()

        if (!mealId) {
            throw new Error('Ошибка id пуст')
        }

        return data.filter(el => el.idMeal === mealId)[0]

    } catch (error) {
        console.error('Ошибка при поиске рецептов:', error);
        return [];
    }
}
