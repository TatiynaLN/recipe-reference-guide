<template>
  <main class="main">
    <div class="container">
      <Search v-model="searchQuery" placeholder="Введите название блюда или продукт" class="test"/>

      <!-- Если идет загрузка, показываем скелетоны -->
      <el-row v-if="isLoading" :gutter="20">
        <el-col :xs="24"
                :sm="12"
                :md="8"
                :lg="8"
                :xl="8" v-for="i in 3" :key="i" class="mb-4">
          <el-card :body-style="{ padding: '0px' }">
            <el-skeleton animated>
              <template #template>
                <el-skeleton-item variant="image" style="width: 100%; height: 200px" />
                <div style="padding: 14px">
                  <el-skeleton-item variant="h3" style="width: 50%" />
                  <el-skeleton-item variant="text" style="width: 100%" />
                </div>
              </template>
            </el-skeleton>
          </el-card>
        </el-col>
      </el-row>

      <!-- Если загрузка закончилась и ничего нет, показываем пустоту -->
      <el-empty
        v-else-if="recipes.length === 0"
        description="Ничего не найдено"
      />

      <!-- Если есть данные, показываем карточки -->
      <el-row v-else :gutter="20" class="card__list">
        <el-col
          :xs="24"
          :sm="12"
          :md="8"
          :lg="8"
          :xl="8"
          v-for="elem in filteredFavorites"
          :key="elem.idMeal"
        >
          <Card
            :id="elem.idMeal"
            :strMealThumb="elem.strMealThumb"
            :strMeal="elem.strMeal"
            :strCategory="elem.strCategory"
            :strArea="elem.strArea"
            @toggle="fav.toggleFavorite(elem)"
          >
            <template #icon-star>
              <el-icon v-if="fav.isFavorite(elem.idMeal)"><StarFilled /></el-icon>
              <el-icon v-else><Star /></el-icon>
            </template>
          </Card>
        </el-col>
      </el-row>
    </div>
  </main>
</template>

<script setup>
  import { onMounted, ref, computed } from 'vue'

  import Search from '@/components/Search.vue'
  import Card from '@/components/Card.vue'
  import { getMeals } from '@/api/meals.js'
  import { favorites } from '@/stores/favorites.js'

  const fav = favorites()
  const searchQuery = ref('')
  const recipes = ref([])
  const isLoading = ref(false)

  const filteredFavorites = computed(() => {
    if (!searchQuery.value.trim()) {
      return recipes.value
    }

    const query = searchQuery.value.toLowerCase()
    return recipes.value.filter(meal =>
      meal.strMeal.toLowerCase().includes(query) ||
      meal.strCategory.toLowerCase().includes(query)
    )
  })

  onMounted(async () => {
    revriteRecipes()
  })

  const revriteRecipes = async () => {
    isLoading.value = true
    recipes.value = await getMeals(searchQuery.value)
    isLoading.value = false
  }
</script>

<style lang="scss" scoped>
  .card{
    &__list {
      gap: 20px 0;
      margin-bottom: 30px;
    }

    &__item {
      width: 100%;
    }

    &__image {
      width: 100%;
      height: 200px;
      object-fit: cover;
      display: block;
    }
  }
</style>
