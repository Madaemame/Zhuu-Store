<script setup>
import { ref, onMounted } from 'vue'

const banners = ref([
  { 
    id: 1, 
    image: 'banner1.png', 
    title: '7th YEAR: A Moment of Stillness in the Thorns',
    bg: 'linear-gradient(90deg, #FE4BB7 0%, #731037 100%)' 
  },
  { 
    id: 2, 
    image: 'banner2.png', 
    title: 'BABYMONSTER 3rd MINI ALBUM [춤 (CHOOM)]',
    bg: '#161616' 
  },
  { 
    id: 3, 
    image: 'banner3.png', 
    title: 'CORTIS THE 2nd EP [GREENGREEN]',
    bg: '#36B177' 
  },
  { 
    id: 4, 
    image: 'banner4.png', 
    title: 'KISS OF LIFE 2nd SINGLE ALBUM',
    bg: 'linear-gradient(90deg, #E7302F 0%, #86341F 100%)' 
  },
])

const currentIndex = ref(0)

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % banners.value.length
}
const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + banners.value.length) % banners.value.length
}

onMounted(() => {
  setInterval(nextSlide, 5000)
})

// Fungsi bantu untuk memanggil gambar agar tidak error (opsional jika path sudah benar)
const getImageUrl = (name) => {
  return new URL(`../assets/${name}`, import.meta.url).href
}
</script>

<template>
  <div class="home-container">
    <div class="slider-wrapper" :style="{ background: banners[currentIndex].bg }">
      <button class="slider-btn prev" @click="prevSlide">
        <i class="fa-solid fa-chevron-left"></i>
      </button>

      <div class="slider-content">
        <div class="banner-card">
          <div class="banner-text">
            <h2>{{ banners[currentIndex].title }}</h2>
            <p>Order now!</p>
          </div>
          <div class="banner-img">
             <img :src="getImageUrl(banners[currentIndex].image)" alt="Banner">
          </div>
        </div>
      </div>

      <button class="slider-btn next" @click="nextSlide">
        <i class="fa-solid fa-chevron-right"></i>
      </button>

      <div class="slider-number">
        {{ currentIndex + 1 }} / {{ banners.length }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container { 
  width: 100%;
  margin: 0;
  padding: 0;
  /* Memastikan tidak ada sisa ruang di atas container */
  display: flex;
  flex-direction: column;
}

.slider-wrapper { 
  position: relative; 
  /* Trik untuk menembus max-width App.vue */
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  margin-right: calc(-50vw + 50%);

  /* JANGAN GANTI BAGIAN INI BEB */
  /* Kita tarik ke atas 20px karena di App.vue margin-top nya 90px (90-70=20) */
  margin-top: -20px; 
  
  height: 350px; 
  display: flex; 
  align-items: center; 
  color: white; 
  transition: background 0.5s ease;
  
  /* Hilangkan radius agar tidak ada celah putih di pojok */
  border-radius: 0; 
}

/* Biar lebih aman, kita paksa main-content di App.vue tidak punya padding tambahan */
:deep(.main-content) {
  padding-top: 0 !important;
}

.slider-content { 
  width: 100%; 
  max-width: 1300px; 
  margin: 0 auto;
  padding: 0 40px; 
}

/* CSS banner-card, text, dan img tetap sama seperti sebelumnya */
.banner-card { display: flex; justify-content: space-between; align-items: center; }
.banner-text h2 { font-size: 36px; font-weight: 800; line-height: 1.2; }
.banner-img img { height: 280px; border-radius: 10px; object-fit: contain; }
</style>