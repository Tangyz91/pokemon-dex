import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useFavoriteStore = defineStore('favorite', () => {
  const items = ref(JSON.parse(localStorage.getItem('poke_favs') || '[]'))
  const count = computed(() => items.value.length)

  watch(items, (val) => localStorage.setItem('poke_favs', JSON.stringify(val)), { deep: true })

  const isFav = (id) => items.value.some((item) => item.id === Number(id))

  function toggle(pokemon) {
    const idx = items.value.findIndex((item) => item.id === pokemon.id)
    if (idx === -1) items.value.push(pokemon)
    else items.value.splice(idx, 1)
  }

  function clear() {
    items.value = []
  }

  return { items, count, isFav, toggle, clear }
})