/**
 * EPICS 360 Service Worker - Clean Cache Management
 * Update this version number whenever you want to force cache refresh
 */

const CACHE_VERSION = 'v3.0.0';
const CACHE_NAME = `epics360-${CACHE_VERSION}`;

// Static assets yang perlu di-cache
const STATIC_ASSETS = [
    '/src/views/landing.html',
    '/src/styles/global.css',
    '/src/styles/landing.css',
    '/src/scripts/landing.js',
    '/src/assets/images/mascot-frame-back.png',
    '/src/assets/images/mascot-frame-front.png',
    '/src/assets/images/orchidarium.png',
    '/src/assets/images/embung.png',
    '/src/assets/images/hutan-paping.png',
    '/src/assets/images/Next-button.png',
    '/src/assets/images/Prev-button.png'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
    console.log('🌟 EPICS 360 Service Worker installing...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('📦 Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => {
                console.log('✅ Service Worker installed successfully');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('❌ Service Worker installation failed:', error);
            })
    );
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
    console.log('🔄 EPICS 360 Service Worker activating...');
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName.startsWith('epics360-') && cacheName !== CACHE_NAME) {
                            console.log('🗑️ Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('✅ Service Worker activated successfully');
                return self.clients.claim();
            })
            .catch((error) => {
                console.error('❌ Service Worker activation failed:', error);
            })
    );
});

// Fetch event - serve from cache or network
self.addEventListener('fetch', (event) => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    // Skip chrome-extension and other schemes
    if (!event.request.url.startsWith('http')) {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                // Return cached version if available
                if (cachedResponse) {
                    return cachedResponse;
                }

                // Clone the request for fetching
                const fetchRequest = event.request.clone();

                return fetch(fetchRequest)
                    .then((response) => {
                        // Check if valid response
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        // Clone response for caching
                        const responseToCache = response.clone();

                        // Cache the response
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });

                        return response;
                    })
                    .catch((error) => {
                        console.error('Fetch failed:', error);
                        // Return offline page or default response
                        throw error;
                    });
            })
    );
});

// Message handler for cache management and updates
self.addEventListener('message', (event) => {
    if (!event.data) return;

    // Handle skip waiting (activate new service worker immediately)
    if (event.data.type === 'SKIP_WAITING') {
        console.log('⏭️ Skipping waiting, activating new service worker');
        self.skipWaiting();
    }

    // Handle clear cache request
    if (event.data.type === 'CLEAR_CACHE') {
        event.waitUntil(
            caches.keys().then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        console.log('🗑️ Clearing cache:', cacheName);
                        return caches.delete(cacheName);
                    })
                );
            }).then(() => {
                console.log('✅ All caches cleared');
                // Notify client that cache is cleared
                event.source.postMessage({ type: 'CACHE_CLEARED' });
                self.registration.update();
            })
        );
    }
});

console.log('🌟 EPICS 360 Service Worker ready!');
console.log('📊 Cache version:', CACHE_VERSION);