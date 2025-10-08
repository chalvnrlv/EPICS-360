# 🌺 Panduan Menambahkan Track Orchid ke EPICS 360

## 📋 Langkah-langkah yang Akan Dilakukan

### 1. **Persiapan Asset** 🖼️
- [ ] Mengidentifikasi lokasi foto 360° orchid
- [ ] Memastikan format asset yang tersedia
- [ ] Mengorganisir tile files jika sudah tersedia

### 2. **Konfigurasi Data** ⚙️
- [ ] Membuat file `data-orchid.js` 
- [ ] Mendefinisikan scenes, hotspots, dan navigasi
- [ ] Mengatur initial view parameters

### 3. **HTML Virtual Tour** 🌐
- [ ] Mengubah `track-orchidarium.html` dari placeholder ke virtual tour
- [ ] Menambahkan scene list dan controls
- [ ] Mengintegrasikan dengan Marzipano.js

### 4. **Asset Integration** 📁
- [ ] Memindahkan tile files ke `src/assets/tiles/`
- [ ] Memastikan struktur folder sesuai
- [ ] Mengupdate path references

### 5. **Landing Page Update** 🏠
- [ ] Mengaktifkan track orchid di landing page
- [ ] Mengganti status dari "Coming Soon" ke aktif
- [ ] Menambahkan preview image

### 6. **Testing & Integration** 🧪
- [ ] Test loading scene pertama
- [ ] Test navigasi antar scene
- [ ] Test kontrol 360°
- [ ] Verifikasi integrasi dengan tracks lainnya

## 🤔 Informasi yang Dibutuhkan

**Sebelum melanjutkan, saya perlu tahu:**

1. **Lokasi Asset**: 
   - Apakah Anda sudah memiliki folder dengan foto 360° orchid?
   - Format apa yang tersedia? (Raw 360° photos atau sudah tile format?)

2. **Spesifikasi Track**:
   - Berapa banyak scene yang akan ada?
   - Apakah ada hotspot khusus yang diinginkan?

3. **Struktur Asset**:
   - Apakah perlu proses konversi dari foto 360° ke tile format?
   - Sudah ada preview images?

## 💡 Rekomendasi Workflow

### Jika Asset Sudah Siap (Tile Format):
1. ✅ Copy tiles ke `src/assets/tiles/`
2. ✅ Buat `data-orchid.js`
3. ✅ Update HTML template
4. ✅ Enable di landing page
5. ✅ Test integration

### Jika Asset Raw 360° Photos:
1. 🔄 Konversi ke tile format (menggunakan Marzipano Tool)
2. ✅ Organize tile structure
3. ✅ Lanjut ke workflow di atas

---

**Silakan bagikan informasi tentang asset orchid yang Anda miliki, maka saya akan melanjutkan dengan langkah yang tepat!** 🚀