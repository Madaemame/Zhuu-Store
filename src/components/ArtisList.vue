<template>
  <section class="artist-section">
    <h2 class="title">Artists</h2>

    <div class="artist-container">
      <div 
        class="artist-card" 
        v-for="(artist, i) in artists" 
        :key="i"
      >
        <div class="image-wrapper">
          <img :src="artist.img" :alt="artist.name" />
        </div>
        <p class="name">{{ artist.name }}</p>
      </div>
    </div>
    <div class="artist-header">
        <h2>Artists</h2>
         <button class="more-btn" @click="handleMore">
            More →
        </button>
    </div>
  </section>
</template>

<script setup>
const artists = [
  { name: "BTS", img: new URL('@/assets/AL1.jpg', import.meta.url).href },
  { name: "BLACKPINK", img: new URL('@/assets/AL2.jpg', import.meta.url).href },
  { name: "EXO", img: new URL('@/assets/AL3.jpg', import.meta.url).href },
  { name: "CORTIS", img: new URL('@/assets/AL4.jpg', import.meta.url).href },
  { name: "BABYMONSTER", img: new URL('@/assets/AL5.jpg', import.meta.url).href },
  { name: "HEARTS2HEARTS", img: new URL('@/assets/AL6.jpg', import.meta.url).href },
];

function handleMore() {
  console.log("More clicked");
};
</script>

<style scoped>
.artist-section {
  margin: 40px auto;
  padding: 25px 30px;
  max-width: 1100px;

  background: #ffffff;
  border-radius: 18px;

  /* 🔥 INI YANG BIKIN DIA “NGAMBANG” */
  box-shadow: 
    0 10px 30px rgba(0,0,0,0.08),
    0 2px 6px rgba(0,0,0,0.05);

  transition: all 0.3s ease;
}
.title {
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 15px;
}

/* Container scroll horizontal */
.artist-container {
  display: flex;
  gap: 25px;
  overflow-x: auto;
  overflow-y: visible;
  padding: 15px 10px;
}

/* Hilangin scrollbar jelek */
.artist-container::-webkit-scrollbar {
  display: none;
}

/* Card */
.artist-card {
  min-width: 80px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.artist-card:hover {
  transform: translateY(-10px) scale(1.05);
}

/* Circle image */
.image-wrapper img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  background: white;
  transition: transform 0.3s ease;
}

/* Image */
.image-wrapper {
  width: 75px;
  height: 75px;
  border-radius: 50%;
  padding: 3px;

  background: #f3f5f9;

  transition: all 0.3s ease;
}

/* Nama */
.name {
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
}

.artist-card:hover .image-wrapper {
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.2);
}

.artist-card:hover img {
  transform: scale(1.1);
}

.artist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.more-btn {
  background: none;
  border: none;
  color: #1668C9;
  font-weight: 600;
  cursor: pointer;
  font-size: 13px;
  transition: 0.2s;
}

.more-btn:hover {
  opacity: 0.7;
}
</style>