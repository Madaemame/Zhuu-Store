<template>
  <Navbar />
  <Slider />
  <AL />
</template>

<script setup>
import Navbar from "./components/Navbar.vue"
import Slider from "./components/BannerSlider.vue"
import AL from "./components/ArtisList.vue"
</script>

<!-- GLOBAL STYLE -->
<style>
/* GLOBAL (tanpa scoped!) */
body {
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: #f5f7fa;
  overflow-x: hidden;
}
</style>