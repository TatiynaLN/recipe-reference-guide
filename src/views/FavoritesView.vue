<template>
  <main class="main">
    <div class="container">
      <Search v-model="searchQuery" placeholder="Поиск по избранному"/>
      <!-- Если отфильтрованный список пуст (либо ничего нет в избранном, либо поиск не дал результатов) -->
      <el-empty
        v-if="filteredFavorites.length === 0"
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
              <el-icon><StarFilled /></el-icon>
            </template>
          </Card>
        </el-col>
      </el-row>
    </div>
  </main>
</template>

<script setup>
  import { ref, computed } from 'vue'
  import { storeToRefs } from 'pinia'

  import Search from '@/components/Search.vue'
  import Card from '@/components/Card.vue'
  import { favorites } from '@/stores/favorites.js'

  const fav = favorites()
  const { favoritesList } = storeToRefs(fav)

  // Состояние поиска
  const searchQuery = ref('')

  // Единый computed, который фильтрует избранное
  const filteredFavorites = computed(() => {
    if (!searchQuery.value.trim()) {
      return favoritesList.value // Если поиска нет — отдаем весь список
    }

    const query = searchQuery.value.toLowerCase()
    return favoritesList.value.filter(meal =>
      meal.strMeal.toLowerCase().includes(query) ||
      meal.strCategory.toLowerCase().includes(query)
    )
  })
</script>

<style lang="scss" scoped>
  .card{
    &__list {
      gap: 20px 0;
      margin-bottom: 30px;
    }
  }
</style>
