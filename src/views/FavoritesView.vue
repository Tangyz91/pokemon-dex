<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoriteStore } from '../stores/favorite'
import PokemonCard from '../components/PokemonCard.vue'
import BaseModal from '../components/BaseModal.vue'

const router = useRouter()
const fav = useFavoriteStore()
const showModal = ref(false)

function confirmClear() {
  fav.clear()
  showModal.value = false
}
</script>

<template>
  <section>
    <div class="detail-nav">
      <h2>我的收藏（{{ fav.count }}）</h2>
      <button v-if="fav.count" class="btn-danger" @click="showModal = true">清空收藏</button>
    </div>

    <div v-if="fav.count === 0" class="state-box">目前還沒有收藏任何寶可夢</div>
    <div v-else class="grid">
      <PokemonCard
        v-for="p in fav.items"
        :key="p.id"
        :pokemon="p"
        :is-fav="true"
        @toggle-fav="fav.toggle"
        @select="(id) => router.push(`/items/${id}`)"
      />
    </div>

    <BaseModal :open="showModal" @close="showModal = false">
      <template #header><h3>確認清空</h3></template>
      <p>確定要移除全部 {{ fav.count }} 隻收藏嗎？</p>
      <template #footer>
        <button @click="showModal = false">取消</button>
        <button class="btn-danger" @click="confirmClear">確定清空</button>
      </template>
    </BaseModal>
  </section>
</template>