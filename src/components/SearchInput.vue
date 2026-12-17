<script setup>
const keyword = defineModel({ type: String, default: '' })
</script>

<template>
  <div class="search-box">
    <input v-model="keyword" placeholder="搜尋寶可夢名稱或編號..." />
    <button v-if="keyword" @click="keyword = ''">清除</button>
  </div>
</template>