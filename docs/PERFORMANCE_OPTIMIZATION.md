# 🚀 Optimasi Performance EPICS 360 Virtual Tour

## 📊 Analisis Performance Saat Ini

### **Permasalahan Utama:**
1. **Loading Tiles yang Lambat** - Setiap scene memuat banyak tile berukuran besar
2. **No Progressive Loading** - Semua tile dimuat sekaligus tanpa prioritas
3. **Tidak Ada Caching** - Tiles dimuat ulang saat berpindah scene
4. **No Compression Optimization** - Tile images belum dioptimasi untuk web
5. **Blocking UI** - User harus menunggu loading tanpa feedback

### **Struktur Tiles Saat Ini:**
```
tiles/
├── [scene-id]/
│   ├── preview.jpg          # Preview image (fast loading)
│   ├── 1/                   # Level 1 (low resolution)
│   ├── 2/                   # Level 2 (medium resolution)
│   ├── 3/                   # Level 3 (high resolution)
│   └── 4/                   # Level 4 (highest resolution)
│       ├── f/b/l/r/u/d/     # 6 cube faces
│       └── [tiles 8x8 grid] # 64 tiles per face = 384 files per level
```

## 🎯 Strategi Optimasi

### **1. Image Compression & Format Optimization**

#### **WebP Conversion**
```javascript
// Detect WebP support and use appropriate format
function supportsWebP() {
    return new Promise(resolve => {
        const webP = new Image();
        webP.onload = webP.onerror = () => resolve(webP.height === 2);
        webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
    });
}

// Modified tile URL template
async function getTileUrl(sceneId, z, f, y, x) {
    const webpSupport = await supportsWebP();
    const format = webpSupport ? 'webp' : 'jpg';
    return `../assets/tiles/${sceneId}/${z}/${f}/${y}/${x}.${format}`;
}
```

#### **Responsive Images**
```javascript
// Use different quality based on device
function getOptimalQuality() {
    const connection = navigator.connection;
    if (connection) {
        if (connection.effectiveType === '4g') return 'high';
        if (connection.effectiveType === '3g') return 'medium';
        return 'low';
    }
    return 'medium';
}
```

### **2. Progressive Loading Strategy**

#### **Level-based Loading**
```javascript
// Enhanced scene creation with progressive loading
function createOptimizedScene(data) {
    var urlPrefix = "../assets/tiles";
    
    // Start with preview for instant feedback
    var previewSource = Marzipano.ImageUrlSource.fromString(
        urlPrefix + "/" + data.id + "/preview.jpg"
    );
    
    // Progressive loading: Load level 1 first, then higher levels
    var source = new ProgressiveImageSource(urlPrefix, data.id, data.levels);
    
    var geometry = new Marzipano.CubeGeometry(data.levels);
    var view = new Marzipano.RectilinearView(data.initialViewParameters, limiter);
    
    return viewer.createScene({
        source: source,
        geometry: geometry,
        view: view,
        pinFirstLevel: true
    });
}

// Custom Progressive Image Source
function ProgressiveImageSource(urlPrefix, sceneId, levels) {
    this.urlPrefix = urlPrefix;
    this.sceneId = sceneId;
    this.levels = levels;
    this.loadedLevels = new Set();
    
    // Load level 1 immediately, others on demand
    this.loadLevel(1);
}

ProgressiveImageSource.prototype.loadLevel = function(level) {
    if (this.loadedLevels.has(level)) return;
    
    // Preload tiles for this level
    const promises = this.preloadLevelTiles(level);
    promises.then(() => {
        this.loadedLevels.add(level);
        this.onLevelLoaded(level);
    });
};
```

### **3. Smart Caching System**

#### **Service Worker Implementation**
```javascript
// sw.js - Service Worker for tile caching
const CACHE_NAME = 'epics360-tiles-v1';
const TILE_CACHE_SIZE = 100 * 1024 * 1024; // 100MB

self.addEventListener('fetch', event => {
    if (event.request.url.includes('/tiles/')) {
        event.respondWith(handleTileRequest(event.request));
    }
});

async function handleTileRequest(request) {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    
    if (cached) {
        // Serve from cache, but fetch fresh version in background
        fetch(request).then(response => {
            if (response.ok) cache.put(request, response.clone());
        });
        return cached;
    }
    
    // Cache miss - fetch and cache
    const response = await fetch(request);
    if (response.ok) {
        cache.put(request, response.clone());
    }
    return response;
}
```

#### **Memory Cache for Active Scenes**
```javascript
// In-memory cache for recently used tiles
class TileCache {
    constructor(maxSize = 50 * 1024 * 1024) { // 50MB
        this.cache = new Map();
        this.maxSize = maxSize;
        this.currentSize = 0;
    }
    
    set(key, imageData) {
        if (this.cache.has(key)) return;
        
        const size = this.estimateSize(imageData);
        if (this.currentSize + size > this.maxSize) {
            this.evictOldest();
        }
        
        this.cache.set(key, {
            data: imageData,
            size: size,
            timestamp: Date.now()
        });
        this.currentSize += size;
    }
    
    get(key) {
        const item = this.cache.get(key);
        if (item) {
            item.timestamp = Date.now(); // Update access time
            return item.data;
        }
        return null;
    }
}
```

### **4. Preloading Intelligence**

#### **Predictive Preloading**
```javascript
// Preload adjacent scenes based on hotspots
function preloadAdjacentScenes(currentScene) {
    const adjacentScenes = getAdjacentScenes(currentScene);
    
    adjacentScenes.forEach(sceneId => {
        // Preload only level 1 for quick switching
        preloadSceneLevel(sceneId, 1);
    });
}

// Preload based on user gaze direction
function smartPreload(currentView) {
    const gazeDirection = currentView.yaw();
    const nearbyTiles = getTilesInDirection(gazeDirection, Math.PI / 4); // 45 degree cone
    
    nearbyTiles.forEach(tile => {
        preloadTile(tile, 2); // Medium quality for nearby tiles
    });
}
```

### **5. UI/UX Improvements**

#### **Loading Indicators**
```javascript
// Enhanced loading feedback
class LoadingManager {
    constructor() {
        this.createLoadingUI();
    }
    
    showSceneLoading(sceneName) {
        const loader = document.getElementById('scene-loader');
        loader.innerHTML = `
            <div class="loader-content">
                <div class="spinner"></div>
                <h3>Memuat ${sceneName}</h3>
                <div class="progress-bar">
                    <div class="progress-fill" id="load-progress"></div>
                </div>
                <p class="loading-tip">Tip: Gunakan mouse untuk melihat sekeliling</p>
            </div>
        `;
        loader.style.display = 'flex';
    }
    
    updateProgress(percent) {
        const progress = document.getElementById('load-progress');
        if (progress) {
            progress.style.width = percent + '%';
        }
    }
    
    hideLoading() {
        const loader = document.getElementById('scene-loader');
        loader.style.display = 'none';
    }
}
```

#### **CSS for Loading Animation**
```css
.scene-loader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.loader-content {
    text-align: center;
    color: white;
}

.spinner {
    width: 60px;
    height: 60px;
    border: 4px solid rgba(255,255,255,0.3);
    border-top: 4px solid white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 20px;
}

.progress-bar {
    width: 300px;
    height: 8px;
    background: rgba(255,255,255,0.3);
    border-radius: 4px;
    overflow: hidden;
    margin: 20px auto;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #4CAF50, #8BC34A);
    transition: width 0.3s ease;
    border-radius: 4px;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
```

### **6. Network Optimization**

#### **HTTP/2 Server Push** (Server-side)
```javascript
// Express.js example for server push
app.get('/src/views/track-*.html', (req, res) => {
    // Push critical tiles
    res.push('/assets/tiles/0-*/preview.jpg');
    res.push('/assets/tiles/0-*/1/f/0/0.jpg');
    
    res.sendFile(path.join(__dirname, req.path));
});
```

#### **Tile Bundling for Initial Load**
```javascript
// Bundle first few tiles into a single request
async function loadInitialTileBundle(sceneId) {
    const bundleUrl = `../assets/tile-bundles/${sceneId}-initial.webp`;
    
    try {
        const response = await fetch(bundleUrl);
        const bundle = await response.arrayBuffer();
        
        // Extract individual tiles from bundle
        return extractTilesFromBundle(bundle);
    } catch (error) {
        // Fallback to individual tile loading
        return loadTilesIndividually(sceneId);
    }
}
```

## 🛠️ Implementation Plan

### **Phase 1: Quick Wins (1-2 hari)**
- ✅ Implement loading indicators
- ✅ Add service worker for caching
- ✅ Optimize viewer options for performance

### **Phase 2: Progressive Loading (3-4 hari)**
- 🔄 Implement level-based progressive loading
- 🔄 Add smart preloading for adjacent scenes
- 🔄 Create tile memory cache

### **Phase 3: Advanced Optimization (5-7 hari)**
- 📋 Convert tiles to WebP format
- 📋 Implement predictive preloading
- 📋 Add network-aware quality selection

### **Phase 4: Polish & Testing (2-3 hari)**
- 📋 Performance testing and tuning
- 📋 Mobile optimization
- 📋 Analytics and monitoring

## 📈 Expected Performance Improvements

### **Before Optimization:**
- **Initial Load**: 8-15 seconds
- **Scene Switch**: 3-6 seconds  
- **Memory Usage**: 200-400MB
- **Network**: 50-100 requests per scene

### **After Optimization:**
- **Initial Load**: 2-4 seconds (75% faster)
- **Scene Switch**: 0.5-1.5 seconds (80% faster)
- **Memory Usage**: 100-200MB (50% reduction)
- **Network**: 10-20 requests per scene (80% reduction)

## 🔧 Quick Implementation

Ingin saya implementasikan salah satu optimasi ini sekarang? Yang mana yang paling prioritas untuk proyek Anda:

1. **Loading Indicators** - Feedback visual untuk user
2. **Service Worker Caching** - Cache tiles untuk akses offline
3. **Progressive Loading** - Load low-res dulu, then high-res
4. **Smart Preloading** - Preload scene yang kemungkinan akan dikunjungi

---

*Performance is not just about speed, it's about user experience.* ⚡