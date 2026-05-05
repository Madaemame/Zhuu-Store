<template>
  <section class="artist-section">
    <!-- Tombol More & Search yang 'Mengambang' -->
    <div class="floating-header-container">
      <div 
        class="search-pill" 
        :class="{ 'is-active': isSearchOpen }"
      >
        <div class="pill-content">
          <input 
            v-if="isSearchOpen"
            ref="searchInput"
            v-model="searchQuery"
            type="text" 
            placeholder="Search artist..." 
            class="search-input-field"
          />
          <button class="more-btn" @click="toggleSearch">
            <span v-if="!isSearchOpen" class="btn-text">
              <svg class="search-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
              MORE
            </span>
            <span v-else>✕</span>
          </button>
        </div>

        <!-- Dropdown Hasil Pencarian -->
        <transition name="slide-fade">
          <div v-if="isSearchOpen && searchQuery" class="search-results-dropdown">
            <ul class="res-list">
              <li v-for="artist in filteredArtists" :key="artist.name">
                {{ artist.name }}
              </li>
            </ul>
          </div>
        </transition>
      </div>
    </div>

    <!-- Konten Artis -->
    <div class="main-body">
      <h2 class="title-text">Artists</h2>
      <div class="artist-scroller">
        <div class="artist-card" v-for="(artist, i) in artists" :key="i">
          <div class="img-circle">
            <img :src="artist.img" :alt="artist.name" />
          </div>
          <p class="name-label">{{ artist.name }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'

const artists = [
  { name: "BTS", img: new URL('@/assets/AL1.jpg', import.meta.url).href },
  { name: "BLACKPINK", img: new URL('@/assets/AL2.jpg', import.meta.url).href },
  { name: "EXO", img: new URL('@/assets/AL3.jpg', import.meta.url).href },
  { name: "CORTIS", img: new URL('@/assets/AL4.jpg', import.meta.url).href },
  { name: "BABYMONSTER", img: new URL('@/assets/AL5.jpg', import.meta.url).href },
  { name: "HEARTS2HEARTS", img: new URL('@/assets/AL6.jpg', import.meta.url).href },
  { name: "AESPA", img: new URL('@/assets/AL7.jpg', import.meta.url).href },
  { name: "ENHYPEN", img: new URL('@/assets/AL8.jpg', import.meta.url).href },
  { name: "IVE", img: new URL('@/assets/AL9.jpg', import.meta.url).href },
  { name: "ATEEZ", img: new URL('@/assets/AL10.jpg', import.meta.url).href },
];

const isSearchOpen = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value
  if (isSearchOpen.value) {
    nextTick(() => searchInput.value.focus())
  } else {
    searchQuery.value = ''
  }
}

const filteredArtists = computed(() => {
  return artists.filter(a => a.name.toLowerCase().includes(searchQuery.value.toLowerCase()))
})
</script>

<style scoped>
.artist-section {
  position: relative;
  max-width: 1100px;
  margin: 40px auto;
  background: rgb(255, 255, 255);
  border-radius: 24px; /* Lebih bulat biar elegan */
  /* box-shadow: 0 15px 45px rgba(0,0,0,0.08); */
  /* Ganti box-shadow kamu dengan ini */
  box-shadow: 
  0 2px 4px rgba(0, 0, 0, 0.08),   /* Ambient occlusion: bayangan tajam di garis objek */
  0 10px 20px rgba(0, 0, 0, 0.08),  /* Middle shadow: untuk volume */
  0 30px 60px rgba(0, 0, 0, 0.1),
  /* Tambahkan ini di dalam box-shadow tadi (pisahkan dengan koma) */
  inset 0 1px 1px rgba(255, 255, 255, 0.8); /* Outer shadow: biar kerasa ngambang jauh */
  padding: 25px;
}

/* CONTAINER FLOATING (INI KUNCINYA) */
.floating-header-container {
  position: absolute;
  top: -15px; /* Biar dia 'nangkring' di garis atas */
  right: 30px;
  z-index: 100;
}

.search-pill {
  background: #f0f4f9; /* Warna abu-abu soft */
  padding: 8px 15px;
  border-radius: 50px; /* Bentuk Pill */
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  min-width: 100px;
}

/* Saat search terbuka, lebarkan pill nya */
.search-pill.is-active {
  min-width: 300px;
  background: white;
  border: 1px solid #eef2f6;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.pill-content {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.search-input-field {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 14px;
  color: #333; /* Ganti jadi warna gelap biar kelihatan pas diketik */
}

.more-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #1668C9;
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
}

.btn-text {
  display: flex;
  align-items: center;
  gap: 5px;
}

.search-icon {
  width: 18px;
  height: 18px;
}

/* Dropdown melayang di bawah pill */
.search-results-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  left: 0;
  background: white;
  border-radius: 16px;
  /* box-shadow: 0 15px 35px rgba(0,0,0,0.15); */
  overflow: hidden;
  border: 1px solid #f0f0f0;
}

.res-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.res-list li {
  padding: 12px 20px;
  font-size: 14px;
  cursor: pointer;
}

.res-list li:hover {
  background: #f0f7ff;
  color: #1668C9;
}

/* Body Content */
.main-body {
  margin-top: 10px;
}

.title-text {
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 20px;
  color: #1a1a1a;
}

.artist-scroller {
  display: flex;
  gap: 25px;
  overflow-x: auto;
  padding: 10px 0;
}

.artist-scroller::-webkit-scrollbar { display: none; }

.img-circle {
  width: 75px;
  height: 75px;
  border-radius: 50%;
  background: #ffffff;
  margin-bottom: 10px;
  
  /* Stroke tipis biar nggak nyatu sama background */
  border: 1px solid #f0f0f0; 
  
  /* Transisi biar pas hover halus gerakannya */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.img-circle img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.artist-card:hover .img-circle {
  transform: translateY(-5px); /* Ngangkat dikit */
  border-color: #e0e0e0; /* Stroke jadi lebih tegas dikit */
  
  /* Shadow tipis biar kelihatan nyata mengambang */
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.08); 
}

.name-label {
  font-size: 12px;
  font-weight: 700;
  text-align: center;
}

/* Animasi */
.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.3s ease-out;
}
.slide-fade-enter-from, .slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>