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
        v-else-if="filteredRecipes.length === 0"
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
          v-for="elem in filteredRecipes"
          :key="elem.idMeal"
        >
          <Card
            :id="elem.idMeal"
            :strMealThumb="elem.strMealThumb"
            :strMeal="elem.strMeal"
            :strCategory="elem.strCategory"
            :strArea="elem.strArea"
            @toggle="favoriteList.toggleFavorite(elem)"
          >
            <template #icon-star>
              <el-icon v-if="favoriteList.isFavorite(elem.idMeal)"><StarFilled /></el-icon>
              <el-icon v-else><Star /></el-icon>
            </template>
          </Card>
        </el-col>
      </el-row>
    </div>
  </main>
</template>

<script setup lang="ts">
  import { onMounted, ref } from 'vue'

  import Search from '@/components/Search.vue'
  import Card from '@/components/Card.vue'
  import { getMeals } from '@/api/recipes'
  import { favorites } from '@/stores/favorites'
  import { useRecipeSearch } from '@/composables/useRecipeSearch'
  import type { Recipe } from '@/types'

  const favoriteList = favorites()
  const searchQuery = ref('')
  const recipes = ref<Recipe[]>([]) 
  const isLoading = ref(false)

  const filteredRecipes = useRecipeSearch(recipes, searchQuery)

  onMounted(async () => {
    loadRecipes()
  })
  
  const loadRecipes = async () => {
    isLoading.value = true
    recipes.value = await getMeals('')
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
