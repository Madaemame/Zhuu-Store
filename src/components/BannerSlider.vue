<template>
  <section class="banner">
    <div class="slider-container">
      <button class="nav-btn prev" @click="prevSlide">❮</button>
      <button class="nav-btn next" @click="nextSlide">❯</button>

      <div
        class="slider"
        :style="{ transform: `translateX(-${index * 100}%)` }"
      >
        <div class="slide" v-for="(slide, i) in slides" :key="i">
          <div class="slide-box" :style="{ background: slide.bg }">
            <div class="banner-content">
              <img :src="slide.img" />
              <div class="text">
                <h1>{{ slide.title }}</h1>
                <p>{{ slide.subtitle }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="pagination">
      <span>{{ formattedIndex }}</span>

      <div class="progress-bar">
        <div
          class="progress-fill"
          :style="{ width: progressWidth + '%' }"
        ></div>
      </div>

      <span>{{ formattedTotal }}</span>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

const index = ref(0);

const slides = ref([
  {
    img: new URL('@/assets/banner1.jpg', import.meta.url).href,
    title: "7th YEAR: A Moment of Stillness in the Thorns",
    subtitle: "Pre-order now!",
    bg: "linear-gradient(90deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2)), linear-gradient(90deg, #731037, #731037)"
  },
  {
    img: new URL('@/assets/banner2.jpg', import.meta.url).href,
    title: "BABYMONSTER 3rd MINI ALBUM [춤 (CHOOM)]",
    subtitle: "Shop now!",
    bg: "#161616"
  },
  {
    img: new URL('@/assets/banner3.jpg', import.meta.url).href,
    title: "CORTIS THE 2nd EP [GREENGREEN]",
    subtitle: "Order now!",
    bg: "#36B177"
  },
  {
     img: new URL('@/assets/banner4.jpg', import.meta.url).href,
    title: "KISS OF LIFE 2nd SINGLE ALBUM",
    subtitle: "Order now!",
    bg: "linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2)), linear-gradient(135deg, #E7302F, #86341F)"
  }
]);

const totalSlides = computed(() => slides.value.length);

const formattedIndex = computed(() =>
  String(index.value + 1).padStart(2, "0")
);

const formattedTotal = computed(() =>
  String(totalSlides.value).padStart(2, "0")
);

const progressWidth = computed(() =>
  ((index.value + 1) / totalSlides.value) * 100
);

function nextSlide() {
  index.value = (index.value + 1) % totalSlides.value;
}

function prevSlide() {
  index.value =
    (index.value - 1 + totalSlides.value) % totalSlides.value;
}

let interval;

onMounted(() => {
  interval = setInterval(nextSlide, 5000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<style scoped>
.banner {
    padding: 0; /* Full ke samping */
    width: 100%;
}

.slider-container {
    position: relative;
    overflow: hidden;
    /* Tanpa radius besar agar full width terasa modern */
    border-radius: 0; 
    width: 100%;
}

.slider {
    display: flex;
    transition: transform 0.6s cubic-bezier(0.45, 0, 0.55, 1);
}

.slide {
    min-width: 100%;
}

.slide-box {
    padding: 20px 10%; /* Padding dikurangi agar tidak terlalu tinggi */
    min-height: 250px; /* Tinggi minimal dikurangi dari 350px ke 250px */
    display: flex;
    align-items: center;
    justify-content: center;
}

.banner-content {
    display: flex;
    align-items: center;
    gap: 40px;
    width: 100%;
    max-width: 1000px; /* Max-width diperkecil agar tidak terlalu lebar */
}

.banner-content img {
    width: 200px; /* Gambar diperkecil dari 300px ke 200px agar proporsional */
    height: 200px;
    object-fit: cover;
    border-radius: 12px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}

.text {
    color: #ffffff; /* Default teks putih untuk kontras dengan background warna */
}

.text h1 {
    font-size: 1.6rem; /* Font size dikecilkan */
    line-height: 1.1;
    margin-bottom: 8px;
}

.text p {
    font-size: 1rem;
}

/* Nav Buttons (Panah) */
.nav-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    border: none;
    background: rgba(0, 0, 0, 0.2); /* Transparan gelap agar tidak mengganggu gambar */
    color: #ffffff;
    cursor: pointer;
    font-size: 14px;
    transition: 0.3s;
}

.nav-btn:hover {
    background: rgba(0, 0, 0, 0.5);
    scale: 1.1;
}

.prev { left: 30px; }
.next { right: 30px; }

/* Pagination (Progres Bar) */
.pagination {
    margin-top: -30px; /* Tarik sedikit ke atas agar masuk area banner */
    position: relative;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
    font-weight: bold;
    color: #ffffff;
}

.progress-bar {
    width: 80px;
    height: 4px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 10px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: #ffffff;
    width: 0%;
    transition: width 0.4s ease;
}
</style>