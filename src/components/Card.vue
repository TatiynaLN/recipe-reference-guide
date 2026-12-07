<template>
  <el-card :body-style="{ padding: '0px', display: 'grid' }" shadow="hover" class="card__item">
    <img :src="strMealThumb" :alt="props.strMeal" class="card__image" loading="lazy" />
    <div class="card__cont">
      <h3 class="card__title">{{ props.strMeal }}</h3>
      <p class="card__category">{{ props.strCategory }} | {{ props.strArea }}</p>

      <div class="card__cont-foot">
        <RouterLink :to="`/wish/${props.id}`">
            <el-button type="warning" plain>Подробнее</el-button>
        </RouterLink>
        <!-- Иконка всегда красная, так как мы в избранном -->
        <el-button type="warning" plain @click="$emit('toggle')">
            <slot name="icon-star">
                <el-icon ><Star /></el-icon>
            </slot>
        </el-button>
      </div>
    </div>
  </el-card>
</template>

<script setup>
    import { Star } from '@element-plus/icons-vue'
    const props = defineProps({
        id: [String, Number],
        strMealThumb: String,
        strMeal: String,
        strCategory: String,
        strArea: String
    })

    defineEmits('toggle')
</script>

<style lang="scss" scoped>
  .card{
    &__item {
      width: 100%;
      height: 100%;
      display: grid;
    }

    &__image {
      width: 100%;
      height: 200px;
      object-fit: cover;
      display: block;
    }

    &__cont {
        display: grid;
        padding: 14px;

        &-foot {
            display: flex;
            justify-content: space-between;
            gap: 8px;
            margin-top: auto;
        }
    }

    &__title {
        margin-bottom: 14px;
    }

    &__category {
        margin-bottom: 16px;
    }
  }
</style>
