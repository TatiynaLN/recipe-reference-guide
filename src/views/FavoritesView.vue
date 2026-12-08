<template>
  <main class="main">
    <div class="container">
      <Search v-model="searchQuery" placeholder="Поиск по избранному"/>
      <!-- Если отфильтрованный список пуст (либо ничего нет в избранном, либо поиск не дал результатов) -->
      <el-empty
        v-if="filteredRecipes.length === 0"
        description="Ничего не найдено"
      />

      <!-- Вывод карточек -->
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
            @toggle="fav.toggleFavorite(elem)"
          >
            <template #icon-star>
              <el-icon><StarFilled /></el-icon>
            </template>
          </Card>
        </el-col>
      </el-row>
    </div>
  </main>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { storeToRefs } from 'pinia'

  import Search from '@/components/Search.vue'
  import Card from '@/components/Card.vue'
  import { favorites } from '@/stores/favorites'
  import { useRecipeSearch } from '@/composables/useRecipeSearch'

  const fav = favorites()
  const { favoritesList } = storeToRefs(fav)

  // Состояние поиска
  const searchQuery = ref('')

  const filteredRecipes = useRecipeSearch(favoritesList, searchQuery)
</script>

<style lang="scss" scoped>
  .card{
    &__list {
      gap: 20px 0;
      margin-bottom: 30px;
    }
  }
</style>
