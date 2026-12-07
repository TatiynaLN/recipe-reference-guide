<template>
    <div class="search-panel">
        <el-input v-model="searchModel" :placeholder="props.placeholder" clearable/>
    </div>
</template>

<script setup>
    const props = defineProps(
        {
            placeholder: String
        }
    )

    const searchModel = defineModel()
</script>

<style lang="scss" scoped>
    .search-panel {
        display: flex;
        gap: 10px;
        margin: 30px 0;
    }
</style>
