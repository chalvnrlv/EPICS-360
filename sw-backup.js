/**
 * EPICS 360 Service Worker
 * Advanced caching strategy for 360° virtual tour tiles and assets
 */

const CACHE_VERSION = 'v1.2.0';
const CACHE_PREFIX = 'epics360';
const STATIC_CACHE = `${CACHE_PREFIX}-static-${CACHE_VERSION}`;
const TILES_CACHE = `${CACHE_PREFIX}-tiles-${CACHE_VERSION}`;
const RUNTIME_CACHE = `${CACHE_PREFIX}-runtime-${CACHE_VERSION}`;

// Cache size limits (in bytes)
const MAX_TILES_CACHE_SIZE = 150 * 1024 * 1024; // 150MB for tiles
const MAX_RUNTIME_CACHE_SIZE = 50 * 1024 * 1024; // 50MB for runtime
const MAX_ENTRIES = 1000; // Maximum cache entries

// Static assets to cache immediately
const STATIC_ASSETS = [
    // Core scripts
    '/src/scripts/loading-manager.js',
    '/src/scripts/index.js',
    
    // Styles
    '/src/styles/style.css',
    '/src/styles/loading.css',
    '/src/styles/landing-style.css',
    
    // Vendor libraries
    '/src/assets/vendor/marzipano.js',
    '/src/assets/vendor/bowser.min.js',
    '/src/assets/vendor/screenfull.min.js',
    '/src/assets/vendor/reset.min.css',
    
    // Icons
    '/src/assets/icons/play.png',
    '/src/assets/icons/pause.png',
    '/src/assets/icons/fullscreen.png',
    '/src/assets/icons/windowed.png',
    '/src/assets/icons/info.png',
    '/src/assets/icons/close.png',
    '/src/assets/icons/left.png',
    '/src/assets/icons/right.png',
    '/src/assets/icons/up.png',
    '/src/assets/icons/down.png',
    '/src/assets/icons/plus.png',
    '/src/assets/icons/minus.png',
    
    // Main pages
    '/src/views/landing.html'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
    console.log('🔧 Service Worker installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then((cache) => {
                console.log('📦 Caching static assets...');
                return cache.addAll(STATIC_ASSETS.map(url => new Request(url, { cache: 'reload' })));
            })
            .then(() => {
                console.log('✅ Static assets cached successfully');
                self.skipWaiting();
            })
            .catch((error) => {
                console.error('❌ Failed to cache static assets:', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('🚀 Service Worker activating...');
    
    event.waitUntil(
        Promise.all([
            // Clean up old caches
            caches.keys().then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName.startsWith(CACHE_PREFIX) && 
                            cacheName !== STATIC_CACHE && 
                            cacheName !== TILES_CACHE && 
                            cacheName !== RUNTIME_CACHE) {
                            console.log('🗑️ Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            }),
            // Take control of all clients
            self.clients.claim()
        ])
    );
});

// Fetch event - handle all network requests
self.addEventListener('fetch', (event) => {
    const request = event.request;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Route different types of requests
    if (isTileRequest(url)) {
        event.respondWith(handleTileRequest(request));
    } else if (isStaticAsset(url)) {
        event.respondWith(handleStaticRequest(request));
    } else if (isAPIRequest(url)) {
        event.respondWith(handleAPIRequest(request));
    } else {
        event.respondWith(handleOtherRequest(request));
    }
});

// Check if request is for a tile
function isTileRequest(url) {
    return url.pathname.includes('/tiles/') && 
           (url.pathname.endsWith('.jpg') || url.pathname.endsWith('.webp'));
}

// Check if request is for static asset
function isStaticAsset(url) {
    return STATIC_ASSETS.some(asset => url.pathname.endsWith(asset)) ||
           url.pathname.includes('/src/assets/') ||
           url.pathname.includes('/src/styles/') ||
           url.pathname.includes('/src/scripts/');
}

// Check if request is for API
function isAPIRequest(url) {
    return url.pathname.includes('/api/') || url.pathname.includes('/data/');
}

// Handle tile requests with smart caching
async function handleTileRequest(request) {
    const cache = await caches.open(TILES_CACHE);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
        console.log('🎯 Tile cache HIT:', request.url);
        
        // Update cache in background (stale-while-revalidate)
        fetch(request).then((response) => {
            if (response.ok) {
                cache.put(request, response.clone());
            }
        }).catch(() => {
            // Ignore network errors for background updates
        });
        
        return cachedResponse;
    }
    
    console.log('🔍 Tile cache MISS:', request.url);
    
    try {
        const response = await fetch(request);
        
        if (response.ok) {
            // Check cache size before adding
            await manageCacheSize(cache, MAX_TILES_CACHE_SIZE);
            cache.put(request, response.clone());
            console.log('💾 Tile cached:', request.url);
        }
        
        return response;
    } catch (error) {
        console.error('❌ Tile fetch failed:', error);
        
        // Return cached version if available, otherwise generic error
        return cachedResponse || new Response('Tile not available offline', { 
            status: 503,
            statusText: 'Service Unavailable' 
        });
    }
}

// Handle static asset requests
async function handleStaticRequest(request) {
    const cache = await caches.open(STATIC_CACHE);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
        return cachedResponse;
    }
    
    try {
        const response = await fetch(request);
        if (response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    } catch (error) {
        return new Response('Asset not available offline', { 
            status: 503,
            statusText: 'Service Unavailable' 
        });
    }
}

// Handle API requests with network-first strategy
async function handleAPIRequest(request) {
    try {
        const response = await fetch(request);
        
        if (response.ok) {
            const cache = await caches.open(RUNTIME_CACHE);
            cache.put(request, response.clone());
        }
        
        return response;
    } catch (error) {
        // Fallback to cache
        const cache = await caches.open(RUNTIME_CACHE);
        const cachedResponse = await cache.match(request);
        
        if (cachedResponse) {
            return cachedResponse;
        }
        
        return new Response('API not available offline', { 
            status: 503,
            statusText: 'Service Unavailable' 
        });
    }
}

// Handle other requests
async function handleOtherRequest(request) {
    try {
        const response = await fetch(request);
        
        // Cache successful responses
        if (response.ok) {
            const cache = await caches.open(RUNTIME_CACHE);
            await manageCacheSize(cache, MAX_RUNTIME_CACHE_SIZE);
            cache.put(request, response.clone());
        }
        
        return response;
    } catch (error) {
        // Try to serve from cache
        const cache = await caches.open(RUNTIME_CACHE);
        const cachedResponse = await cache.match(request);
        
        return cachedResponse || new Response('Content not available offline', { 
            status: 503,
            statusText: 'Service Unavailable' 
        });
    }
}

// Manage cache size by removing old entries
async function manageCacheSize(cache, maxSize) {
    const keys = await cache.keys();
    
    if (keys.length > MAX_ENTRIES) {
        // Remove oldest entries (FIFO)
        const entriesToDelete = keys.slice(0, keys.length - MAX_ENTRIES + 10);
        await Promise.all(entriesToDelete.map(key => cache.delete(key)));
        console.log('🧹 Cleaned up', entriesToDelete.length, 'old cache entries');
    }
    
    // Note: Actual size management would require storing metadata
    // For now, we rely on entry count as a proxy for cache size
}

// Listen for cache management messages from main thread
self.addEventListener('message', (event) => {
    const { type, data } = event.data;
    
    switch (type) {
        case 'CACHE_TILES':
            cacheTilesInBackground(data.sceneId, data.tileUrls);
            break;
            
        case 'CLEAR_CACHE':
            clearCache(data.cacheType);
            break;
            
        case 'GET_CACHE_SIZE':
            getCacheSize().then(size => {
                event.ports[0].postMessage({ type: 'CACHE_SIZE', size });
            });
            break;
            
        case 'PRELOAD_SCENE':
            preloadScene(data.sceneId);
            break;
    }
});

// Cache tiles in background
async function cacheTilesInBackground(sceneId, tileUrls) {
    console.log('🔄 Background caching tiles for scene:', sceneId);
    
    const cache = await caches.open(TILES_CACHE);
    const promises = tileUrls.map(async (url) => {
        try {
            const response = await fetch(url);
            if (response.ok) {
                await cache.put(url, response);
            }
        } catch (error) {
            console.warn('Failed to cache tile:', url, error);
        }
    });
    
    await Promise.all(promises);
    console.log('✅ Background caching completed for scene:', sceneId);
}

// Clear specific cache
async function clearCache(cacheType) {
    let cacheName;
    
    switch (cacheType) {
        case 'tiles':
            cacheName = TILES_CACHE;
            break;
        case 'static':
            cacheName = STATIC_CACHE;
            break;
        case 'runtime':
            cacheName = RUNTIME_CACHE;
            break;
        case 'all':
            const cacheNames = await caches.keys();
            await Promise.all(
                cacheNames
                    .filter(name => name.startsWith(CACHE_PREFIX))
                    .map(name => caches.delete(name))
            );
            console.log('🗑️ All caches cleared');
            return;
    }
    
    if (cacheName) {
        await caches.delete(cacheName);
        console.log('🗑️ Cache cleared:', cacheName);
    }
}

// Get cache size information
async function getCacheSize() {
    const cacheNames = await caches.keys();
    const sizes = {};
    
    for (const cacheName of cacheNames) {
        if (cacheName.startsWith(CACHE_PREFIX)) {
            const cache = await caches.open(cacheName);
            const keys = await cache.keys();
            sizes[cacheName] = keys.length;
        }
    }
    
    return sizes;
}

// Preload scene assets
async function preloadScene(sceneId) {
    const previewUrl = `/src/assets/tiles/${sceneId}/preview.jpg`;
    const level1Tiles = generateLevel1TileUrls(sceneId);
    
    const cache = await caches.open(TILES_CACHE);
    
    try {
        // Cache preview image first
        const previewResponse = await fetch(previewUrl);
        if (previewResponse.ok) {
            await cache.put(previewUrl, previewResponse);
        }
        
        // Cache level 1 tiles
        const tilePromises = level1Tiles.map(async (url) => {
            try {
                const response = await fetch(url);
                if (response.ok) {
                    await cache.put(url, response);
                }
            } catch (error) {
                // Ignore individual tile failures
            }
        });
        
        await Promise.all(tilePromises);
        console.log('🎯 Scene preloaded:', sceneId);
    } catch (error) {
        console.warn('Failed to preload scene:', sceneId, error);
    }
}

// Generate level 1 tile URLs for a scene
function generateLevel1TileUrls(sceneId) {
    const faces = ['f', 'b', 'l', 'r', 'u', 'd'];
    const urls = [];
    
    faces.forEach(face => {
        for (let y = 0; y < 2; y++) {
            for (let x = 0; x < 2; x++) {
                urls.push(`/src/assets/tiles/${sceneId}/1/${face}/${y}/${x}.jpg`);
            }
        }
    });
    
    return urls;
}

console.log('🌟 EPICS 360 Service Worker ready!');
console.log('📊 Cache version:', CACHE_VERSION);
console.log('💾 Max tiles cache:', (MAX_TILES_CACHE_SIZE / 1024 / 1024).toFixed(1), 'MB');
console.log('🔄 Max runtime cache:', (MAX_RUNTIME_CACHE_SIZE / 1024 / 1024).toFixed(1), 'MB');