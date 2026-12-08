<template>
    <main class="main">
        <div class="shop-list">
            <div class="container">
                <div class="shop-list__head">
                    <h1>Список покупок</h1>
                    <div class="shop-list__count">
                        В списке <strong>{{ totalCount }}</strong> {{ countText }}
                    </div>
                </div>
                <div class="shop-list__body">
                    <template v-if="totalCount > 0">
                        <div class="shop-list__list">
                            <div class="shop-list__item" v-for="item in shoppingItems" :key="item.id" :id="item.id">
                                <div class="shop-list__hide-checkbox">
                                    <el-checkbox :model-value="item.isBought"
                                        @change="shopList.toggleBought(item)" class="shop-list__input">
                                        {{item.name}}
                                    </el-checkbox>
                                </div>
                                <el-button type="danger" :icon="Delete" circle @click="shopList.removeItem(item)"/>
                            </div>
                        </div>
                        <el-popover :visible="visible" placement="right-start" :width="280">
                            <p class="popover-text">Очистить список?</p>
                            <div style="text-align: right; margin: 0">
                            <el-button size="small" text @click="visible = false">Отмена</el-button>
                            <el-button size="small" type="warning" plain @click="clearListAndClosePopover">
                                Удалить
                            </el-button>
                            </div>
                            <template #reference>
                                <el-button type="warning" size="large" @click="visible = true" class="remove-list">Очистить список</el-button>
                            </template>
                        </el-popover>
                    </template>
                    <el-empty
                        v-else
                        description="Список покупок пуст"
                    />
                </div>
            </div>
        </div>
    </main>
</template>
<script setup lang="ts">
import { Delete } from '@element-plus/icons-vue'
import { useShoppingList } from '@/stores/shoppingList';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue'

const shopList = useShoppingList()
const { shoppingItems, totalCount } = storeToRefs(shopList)
const visible = ref(false)

const countText = computed(() => {
    if (totalCount.value === 1) return 'покупка'
    if (totalCount.value > 1 && totalCount.value < 5) return 'покупки'
    return 'покупок'
})

const clearListAndClosePopover = () => {
    shopList.clearList()
    visible.value = false
}
</script>
<style lang="scss" scoped>
    .shop-list {
        &__head {
            display: grid;
            gap: 24px;
            margin: 30px 0;
        }

        &__body {
            padding-top: 18px;
            border-top: 1px solid #dcdfe6;
        }

        &__list {
            display: grid;
            gap: 16px;
            width: 100%;
            max-width: max-content;
            margin-bottom: 32px;
        }

        &__item {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 24px;
            padding: 6px 0;
            border-bottom: 1px solid #dcdfe6;
        }

        &__hide-checkbox :deep(.el-checkbox__input) {
            display: none;

            &.is-checked {
                + .el-checkbox__label {
                    text-decoration: line-through;
                    color: #000;
                }
            }

            + .el-checkbox__label {
                color: #000;
                font-size: 16px;
            }
        }
    }
    .crossed {
        text-decoration: line-through;
    }

    .remove-list {
        margin-bottom: 30px;
    }

    .popover-text {
        margin-bottom: 12px;
    }
</style>
