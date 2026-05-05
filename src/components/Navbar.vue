<template>
  <header class="navbar">
    <div class="logo-container">
      <img src="@/assets/logo.jpg" class="logo" />
    </div>

    <div class="search-container">
      <div class="search-wrapper">
        <i class="fas fa-search search-icon"></i>
        <input type="text" placeholder="Search K-pop albums..." />
      </div>
    </div>

    <div class="nav-icons">
      <div class="location">
        <i class="fas fa-map-marker-alt"></i>
        <div class="location-text">
          <span class="label">Dikirim ke</span>
          <span class="city">SLEMAN</span>
        </div>
      </div>

      <div class="icon-item">
        <i class="fas fa-shopping-cart"></i>
        <span class="badge">0</span>
      </div>

      <div class="icon-item">
        <i class="fas fa-user-circle"></i>
      </div>
    </div>
  </header>
</template>

<style scoped>
.navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 5%; /* Padding atas-bawah dikurangi dari 10px ke 5px */
    background: #ffffff;
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05); /* Shadow diperhalus */
    gap: 20px;
    height: 30px;
}

/* Logo */
.logo-container {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    min-width: 150px;
}

.logo {
    height: 80px; /* Ukuran logo dikecilkan dari 65px ke 45px */
    width: auto;
    object-fit: contain;
    cursor: pointer;
    display: block;
}
.logo:hover {
    transform: scale(1.05);
}

/* Search Bar */
.search-container {
    flex-grow: 1;
    max-width: 600px;
}

.search-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.search-icon {
    position: absolute;
    left: 15px;
    color: #888;
}

.search-container input {
    width: 100%;
    padding: 12px 15px 12px 45px;
    border-radius: 8px;
    border: 1.5px solid #e0e0e0;
    background-color: #f5f7f9;
    font-size: 14px;
    transition: all 0.3s ease;
}

.search-container input:focus {
    outline: none;
    border-color: #1668C9;
    background-color: #ffffff;
    box-shadow: 0 0 0 4px rgba(22, 104, 201, 0.1);
}

/* Nav Icons & Location */
.nav-icons {
    display: flex;
    align-items: center;
    gap: 25px;
    flex-shrink: 0;
    height: auto;
}

.location {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
}

.location i {
    color: #1668C9;
    font-size: 20px;
}

.location-text .label {
    display: block;
    font-size: 10px;
    color: #777;
}

.location-text .city {
    font-size: 13px;
    font-weight: 800;
    color: #1668C9;
}

.icon-item {
    position: relative;
    font-size: 26px;
    color: #1668C9;
    cursor: pointer;
    transition: transform 0.2s;
    display: flex;
    align-items: center;
}

.icon-item:hover {
    transform: translateY(-2px);
}

.icon-item .badge {
    position: absolute;
    top: -5px;
    right: -8px;
    background: #ff4d4f;
    color: white;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 10px;
    font-weight: bold;
}

/* =========================================
   3. BANNER SLIDER (Weverse Style)
   ========================================= */
.banner {
    padding: 0; /* Full ke samping */
    width: 100%;
}

.slider-container {
    position: relative;
    overflow: hidden;
    /* Tanpa radius besar agar full width terasa modern */
    border-radius: 0; 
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