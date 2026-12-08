<template>
    <div class="search-panel">
        <el-input v-model="searchModel" :placeholder="props.placeholder" clearable/>
    </div>
</template>

<script setup lang="ts">
    const props = defineProps<{
        placeholder: string
    }>()

    const searchModel = defineModel<string>()
</script>

<style lang="scss" scoped>
    .search-panel {
        display: flex;
        gap: 10px;
        margin: 30px 0;
    }
</style>
