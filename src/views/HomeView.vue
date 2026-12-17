<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoriteStore } from '../stores/favorite'
import PokemonCard from '../components/PokemonCard.vue'
import SearchInput from '../components/SearchInput.vue'

const router = useRouter()
const fav = useFavoriteStore()

const list = ref([])
const loading = ref(false)
const errorMsg = ref('')
const keyword = ref('')
const selectedType = ref('all')

async function fetchList() {
  loading.value = true
  errorMsg.value = ''
  try {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=24')
    if (!res.ok) throw new Error(`HTTP 錯誤：${res.status}`)
    const data = await res.json()
    list.value = await Promise.all(
      data.results.map(async (item) => {
        const d = await (await fetch(item.url)).json()
        return {
          id: d.id,
          name: d.name,
          image: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
          types: d.types.map((t) => t.type.name)
        }
      })
    )
  } catch (err) {
    errorMsg.value = err.message || '載入失敗，請檢查網路'
  } finally {
    loading.value = false
  }
}

const allTypes = computed(() => [...new Set(list.value.flatMap((p) => p.types))].sort())

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return list.value.filter(
    (p) =>
      (!q || p.name.includes(q) || String(p.id).includes(q)) &&
      (selectedType.value === 'all' || p.types.includes(selectedType.value))
  )
})

onMounted(fetchList)
</script>

<template>
  <section>
    <div class="toolbar">
      <SearchInput v-model="keyword" />
      <select v-model="selectedType">
        <option value="all">全部屬性</option>
        <option v-for="t in allTypes" :key="t" :value="t">{{ t }}</option>
      </select>
    </div>

    <div v-if="loading" class="state-box">載入中...</div>
    <div v-else-if="errorMsg" class="state-box error">
      <p>{{ errorMsg }}</p>
      <button class="btn-primary" @click="fetchList">重新載入</button>
    </div>
    <div v-else-if="filtered.length === 0" class="state-box">
      找不到符合條件的寶可夢
    </div>
    <div v-else class="grid">
      <PokemonCard
        v-for="p in filtered"
        :key="p.id"
        :pokemon="p"
        :is-fav="fav.isFav(p.id)"
        @toggle-fav="fav.toggle"
        @select="(id) => router.push(`/items/${id}`)"
      />
    </div>
  </section>
</template>