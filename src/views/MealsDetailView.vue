<template>
  <div class="detail" v-if="elem && elem.strMeal">
    <div class="container">
      <RouterLink to="/" class="back-link">← Назад к списку</RouterLink>
      <div class="detail__inner">
        <h1 class="detail__title">{{elem.strMeal}}</h1>
        <div class="detail__row">
          <el-button type="warning" plain @click="favoriteList.toggleFavorite(elem)">
            <el-icon v-if="favoriteList.isFavorite(elem.idMeal)"><StarFilled /></el-icon>
            <el-icon v-else><Star /></el-icon>
          </el-button>
          <el-button type="warning" plain @click="shopList.addIngredients(elem)">
            <el-icon><ShoppingCartFull /></el-icon>
          </el-button>
        </div>
        <div class="detail__recipe">
          <div class="detail__img">
            <img :src="elem.strMealThumb" :alt="elem.strMeal" loading="lazy">
        </div>
          <div class="detail__info">
            <div class="detail__cont">
              <p class="detail__txt">{{ elem.strCategory }}</p>
              /
              <p class="detail__txt">{{ elem.strArea }}</p>
            </div>
            <div class="detail__ingredients">
              <h3 class="detail__subtitle">Ингредиенты:</h3>
              <ul class="detail__ingredients-list">
                <li class="detail__ingredients-item"
                  v-for="ing in elem.ingredients"
                  :key="ing"
                >
                  {{ ing }}
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="detail__instructions" v-html="elem.strInstructions"></div>
      </div>
    </div>

  </div>
  <div  v-else class="container">
    Загрузка...
  </div>
</template>

<script setup lang="ts">
  import { useRoute } from 'vue-router'
  import { ref, watch } from 'vue'
  import { getMeal } from '@/api/recipes'
  import { favorites } from '@/stores/favorites'
  import { useShoppingList } from '@/stores/shoppingList'
  import type { Recipe } from '@/types'

  const favoriteList = favorites()
  const route = useRoute()
  const elem = ref<Recipe | null>(null)
  const shopList = useShoppingList()

  watch(
    () => route.params.id,
    async (newId) => {
      elem.value = await getMeal(newId as string)
    }, { immediate: true }
  )
</script>

<style lang="scss" scoped>
  .back-link {
    color: #e6a23c;
  }

  .detail {
    padding: 30px 0;

    &__inner {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-top: 30px;
    }

    &__recipe {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 24px;
      padding-bottom: 20px;
      border-bottom: 1px solid #dcdfe6;
    }

    &__img {
      max-width: max-content;
      border-radius: 12px;
      overflow: hidden;

      @media all and (min-width: 768px){
        max-width: 40%;
      }
    }

    &__info {
      display: grid;
      gap: 24px;
    }

    &__cont {
      display: flex;
      gap: 12px;
    }

    &__ingredients {
      display: grid;
      gap: 18px;

      &-list {
        display: grid;
        gap: 12px;
        margin-left: 24px;
      }
    }

    &__instructions {
      margin-top: 24px;
    }
  }
</style>
