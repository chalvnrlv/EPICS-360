# Marzipano Virtual Tour

Aplikasi virtual tour 360° menggunakan library Marzipano untuk menampilkan foto panorama dari Kebun Raya Balik Papan dengan multiple tracks.

## Fitur

- **Multi-Track System** dengan 3 track berbeda:
  - ✅ **Track Embung** - 51 scene panorama (Tersedia)
  - 🚧 **Track Hutan Paping** - Keanekaragaman hayati eksotis (Coming Soon)  
  - 🚧 **Track Orchidarium** - Koleksi anggrek langka (Coming Soon)
- Landing page untuk memilih track
- Navigasi antar scene menggunakan hotspot
- Info hotspot dengan deskripsi lokasi
- Responsive design untuk desktop dan mobile
- Fullscreen mode dan auto-rotate functionality
- Scene list navigator

## Teknologi

- **Marzipano.js** - Library untuk virtual tour 360°
- **Screenfull.js** - Fullscreen API
- **Bowser.js** - Browser detection
- Vanilla JavaScript, HTML, CSS

## Struktur Project

```
app-files/
├── index.html              # Auto-redirect ke landing page
├── landing.html            # Main landing page dengan track selection
├── landing.js              # Landing page JavaScript
├── landing-style.css       # Landing page styling
├── track-embung.html         # Track Embung (active virtual tour)
├── track-hutan-paping.html # Track Hutan Paping placeholder  
├── track-orchidarium.html  # Track Orchidarium placeholder
├── index.js               # Original Marzipano application
├── data.js                # Scene data dan hotspot configuration
├── style.css              # Original virtual tour styling
├── package.json           # Dependencies configuration
├── img/                   # UI icons
├── tiles/                 # Panorama tiles (51 scenes untuk Track Kebun Raya)
└── vendor/                # Third-party libraries
```

## Cara Menjalankan

### Prerequisites
- Node.js (versi 14 atau lebih tinggi)
- npm

### Installation
```bash
# Install dependencies
npm install
```

### Development Server
```bash
# Jalankan development server (opens landing page)
npm run dev

# Atau menggunakan alternatif lain:
npm run serve
npm start

# Langsung ke track tertentu:
npm run dev-embung        # Track Embung (Aktif - 51 scenes)
npm run dev-hutan-paping  # Track Hutan Paping (Coming Soon)
npm run dev-orchidarium   # Track Orchidarium (Coming Soon)
```

Server akan berjalan di `http://localhost:8080` dan otomatis membuka browser.

## Scripts Available

- `npm run dev` - Menjalankan live-server dengan landing page
- `npm start` - Alias untuk npm run dev  
- `npm run serve` - Menjalankan http-server
- `npm run dev-kebun-raya` - Langsung ke Track Kebun Raya
- `npm run preview` - Preview production build

## Track Information

### 🌿 Track Kebun Raya (Tersedia)
- **51 Scene** panorama 360°
- **Durasi**: ~20 menit
- **Fitur**: Navigation hotspots, info hotspots
- **Status**: ✅ Tersedia

### 🏞️ Track Embung (Coming Soon)  
- **25+ Scene** (planned)
- **Durasi**: ~15 menit
- **Fokus**: Area embung dengan pemandangan air
- **Status**: 🚧 Dalam Pengembangan

### 🌲 Track Hutan Paping (Coming Soon)
- **30+ Scene** (planned)  
- **Durasi**: ~25 menit
- **Fokus**: Keanekaragaman hayati area hutan paping
- **Status**: 🚧 Dalam Pengembangan

### 🌺 Track Orchidarium (Coming Soon)
- **20+ Scene** (planned)
- **Durasi**: ~12 menit  
- **Fokus**: Koleksi anggrek langka di rumah kaca
- **Status**: 🚧 Dalam Pengembangan

## Browser Support

Aplikasi ini memerlukan browser modern yang mendukung:
- WebGL
- Canvas
- Fullscreen API
- Media queries

## Scene Data

Data scene disimpan dalam `data.js` dengan format:
- **scenes**: Array berisi 51 panorama
- **levels**: Tile resolution levels (256px - 4096px)
- **linkHotspots**: Navigasi antar scene
- **infoHotspots**: Information points

## Development Notes

- Aplikasi ini adalah static site, tidak memerlukan backend
- All assets sudah di-include dalam project
- Untuk production deployment, cukup upload seluruh folder ke web server
- CORS policy mungkin mencegah loading file lokal, gunakan development server