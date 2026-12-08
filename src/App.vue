<template>
  <header class="header">
    <div class="container">
      <div class="header__inner">
        <nav class="header__nav">
          <RouterLink class="link header__link" to="/">Главная</RouterLink>
          <RouterLink class="link header__link" to="/shopping">Список покупок</RouterLink>
        </nav>
        <RouterLink to="/favorites" class="header__favorite">
          <el-icon color="white" class="header__favorite-star"><StarFilled /></el-icon>
          <span class="header__favorite-count">{{favoritesList.length}}</span>
        </RouterLink>
      </div>
    </div>
  </header>

  <RouterView />
  <footer class="footer">
    <div class="container">
      <div class="footer__inner">
        <nav class="footer__nav">
          <RouterLink class="link" to="/">Главная</RouterLink>
          <RouterLink class="link" to="/favorites">Избранное</RouterLink>
          <RouterLink class="link" to="/shopping">Список покупок</RouterLink>
        </nav>
      </div>
    </div>
  </footer>
</template>
<script setup lang="ts">
  import { RouterLink, RouterView } from 'vue-router'

  import { favorites } from '@/stores/favorites.js'
  import { storeToRefs } from 'pinia'

  const favList = favorites()
  const { favoritesList } = storeToRefs(favList)
</script>

<style lang="scss" scoped>
  .header {
    width: 100%;
    padding: 24px 0;
    background-color: rgba(255, 165, 0, 0.85);

    &__inner {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 24px;
      width: 100%;
    } 

    &__favorite {
      display: flex;
      align-items: center;
      text-decoration: none;

      &:hover {
        .header__favorite-star {
          transform: scale(1.2);
        }
      }

      &-star {
        width: 24px;
        height: 24px;
        transition: all .3s;

        svg {
          width: 100%;
          height: 100%;
        }
      }

      &-count {
        color: #fff;
      }
    }

    &__nav {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      max-width: max-content;
    }

    &__link {
      transition: all .3s;

      &:hover {
        color: rgba(255, 255, 255, .8);
      }

      &.router-link-active {
        text-decoration: underline;
        text-underline-offset: 4px;
        pointer-events: none;
      }
    }
  }

  .link {
      color: #fff;
      font-size: 16px;
  }

  .footer {
    width: 100%;
    padding: 24px 0;
    background-color: rgba(255, 165, 0, 0.85);
    margin-top: auto;

    &__inner {
      width: 100%;
    } 

    &__nav {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
  }
</style>
