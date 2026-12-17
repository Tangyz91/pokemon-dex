<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useFavoriteStore } from '../stores/favorite'

const route = useRoute()
const router = useRouter()
const fav = useFavoriteStore()

const pokemon = ref(null)
const loading = ref(false)
const errorMsg = ref('')
const currentId = computed(() => Number(route.params.id))

async function fetchDetail(id) {
  loading.value = true
  errorMsg.value = ''
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    if (!res.ok) throw new Error(`找不到編號 #${id} 的寶可夢`)
    const d = await res.json()
    pokemon.value = {
      id: d.id,
      name: d.name,
      image: d.sprites.other['official-artwork'].front_default || d.sprites.front_default,
      types: d.types.map((t) => t.type.name),
      height: d.height / 10,
      weight: d.weight / 10,
      abilities: d.abilities.map((a) => a.ability.name)
    }
  } catch (err) {
    pokemon.value = null
    errorMsg.value = err.message || '載入失敗'
  } finally {
    loading.value = false
  }
}

watch(() => route.params.id, (newId) => fetchDetail(Number(newId)))
onMounted(() => fetchDetail(currentId.value))
</script>

<template>
  <section>
    <div class="detail-nav">
      <button @click="router.push('/')">← 返回列表</button>
      <div class="pager">
        <button :disabled="currentId <= 1" @click="router.push(`/items/${currentId - 1}`)">上一筆</button>
        <button @click="router.push(`/items/${currentId + 1}`)">下一筆</button>
      </div>
    </div>

    <div v-if="loading" class="state-box">載入中...</div>
    <div v-else-if="errorMsg" class="state-box error">{{ errorMsg }}</div>
    <div v-else-if="pokemon" class="detail-card">
      <img :src="pokemon.image" :alt="pokemon.name" />
      <div>
        <span class="muted">#{{ String(pokemon.id).padStart(3, '0') }}</span>
        <h1 class="cap">{{ pokemon.name }}</h1>
        <div class="tags">
          <span v-for="t in pokemon.types" :key="t" class="tag">{{ t }}</span>
        </div>
        <p>身高：{{ pokemon.height }} m｜體重：{{ pokemon.weight }} kg</p>
        <p class="cap">特性：{{ pokemon.abilities.join('、') }}</p>
        <button :class="['fav-btn', { active: fav.isFav(pokemon.id) }]" @click="fav.toggle(pokemon)">
          {{ fav.isFav(pokemon.id) ? '★ 已收藏' : '☆ 加入收藏' }}
        </button>
      </div>
    </div>
  </section>
</template>