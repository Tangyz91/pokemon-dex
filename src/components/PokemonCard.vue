<script setup>
defineProps({
  pokemon: { type: Object, required: true },
  isFav: { type: Boolean, default: false }
})
const emit = defineEmits(['toggle-fav', 'select'])
</script>

<template>
  <article class="card">
    <div class="card-top">
      <span class="muted">#{{ String(pokemon.id).padStart(3, '0') }}</span>
      <button :class="['fav-btn', { active: isFav }]" @click="emit('toggle-fav', pokemon)">
        {{ isFav ? '★ 已收藏' : '☆ 收藏' }}
      </button>
    </div>
    <img :src="pokemon.image" :alt="pokemon.name" @click="emit('select', pokemon.id)" />
    <h3 class="cap" @click="emit('select', pokemon.id)">{{ pokemon.name }}</h3>
    <div class="tags">
      <span v-for="t in pokemon.types" :key="t" class="tag">{{ t }}</span>
    </div>
    <button class="btn-primary" @click="emit('select', pokemon.id)">查看詳情</button>
  </article>
</template>