<script setup>
import { useFavoriteStore } from './stores/favorite'
const fav = useFavoriteStore()
</script>

<template>
  <header class="navbar">
    <div class="nav-inner">
      <router-link to="/" class="brand">
        <!-- 純 CSS 畫的寶貝球 LOGO，不用另外載圖 -->
        <span class="pokeball-logo" aria-hidden="true"></span>
        <div class="brand-text">
          <span class="title-main">PokéDex</span>
          <span class="title-sub">GO</span>
        </div>
      </router-link>

      <nav class="nav-pills">
        <router-link to="/" class="pill">寶可夢圖鑑</router-link>
        <router-link to="/favorites" class="pill fav-pill">
          我的收藏 <span class="badge">{{ fav.count }}</span>
        </router-link>
      </nav>
    </div>
  </header>

  <main class="container">
    <router-view />
  </main>
</template>