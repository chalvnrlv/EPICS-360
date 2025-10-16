/**
 * EPICS 360 - Service Worker Manager
 * Manages service worker registration and cache clearing
 */

(function() {
    'use strict';

    const SW_PATH = '/sw.js';
    const UPDATE_CHECK_INTERVAL = 60000; // Check for updates every 60 seconds

    class ServiceWorkerManager {
        constructor() {
            this.registration = null;
            this.updateCheckInterval = null;
        }

        /**
         * Initialize and register service worker
         */
        async init() {
            if (!('serviceWorker' in navigator)) {
                console.warn('⚠️ Service Workers not supported in this browser');
                return;
            }

            try {
                console.log('🔄 Registering Service Worker...');
                this.registration = await navigator.serviceWorker.register(SW_PATH);
                
                console.log('✅ Service Worker registered successfully');
                console.log('📍 Scope:', this.registration.scope);

                // Setup update handling
                this.setupUpdateHandling();

                // Check for updates periodically
                this.startUpdateChecks();

                // Listen for messages from service worker
                this.setupMessageListener();

            } catch (error) {
                console.error('❌ Service Worker registration failed:', error);
            }
        }

        /**
         * Setup service worker update handling
         */
        setupUpdateHandling() {
            if (!this.registration) return;

            // Check for updates when page loads
            this.registration.update();

            // Handle waiting service worker
            if (this.registration.waiting) {
                this.showUpdatePrompt();
            }

            // Handle installing service worker
            this.registration.addEventListener('updatefound', () => {
                const newWorker = this.registration.installing;
                
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        // New service worker available
                        console.log('🆕 New version available!');
                        this.showUpdatePrompt();
                    }
                });
            });

            // Handle controller change (new SW activated)
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                console.log('🔄 Service Worker updated, reloading page...');
                window.location.reload();
            });
        }

        /**
         * Show update prompt to user
         */
        showUpdatePrompt() {
            const updateMessage = 'A new version is available! Click OK to update.';
            
            if (confirm(updateMessage)) {
                this.skipWaiting();
            } else {
                console.log('ℹ️ Update postponed - will apply on next visit');
            }
        }

        /**
         * Skip waiting and activate new service worker
         */
        skipWaiting() {
            if (!this.registration || !this.registration.waiting) return;

            this.registration.waiting.postMessage({ type: 'SKIP_WAITING' });
        }

        /**
         * Periodically check for service worker updates
         */
        startUpdateChecks() {
            // Check immediately
            this.checkForUpdates();

            // Then check periodically
            this.updateCheckInterval = setInterval(() => {
                this.checkForUpdates();
            }, UPDATE_CHECK_INTERVAL);
        }

        /**
         * Check for service worker updates
         */
        async checkForUpdates() {
            if (!this.registration) return;

            try {
                await this.registration.update();
                console.log('🔍 Checked for updates');
            } catch (error) {
                console.error('❌ Update check failed:', error);
            }
        }

        /**
         * Setup message listener for service worker messages
         */
        setupMessageListener() {
            navigator.serviceWorker.addEventListener('message', (event) => {
                console.log('📨 Message from Service Worker:', event.data);

                if (event.data.type === 'CACHE_CLEARED') {
                    console.log('✅ Cache cleared successfully');
                }
            });
        }

        /**
         * Clear all caches manually
         */
        async clearAllCaches() {
            try {
                console.log('🗑️ Clearing all caches...');

                // Clear Cache Storage
                const cacheNames = await caches.keys();
                await Promise.all(
                    cacheNames.map(cacheName => {
                        console.log('  - Deleting cache:', cacheName);
                        return caches.delete(cacheName);
                    })
                );

                // Clear localStorage
                localStorage.clear();
                console.log('  - localStorage cleared');

                // Clear sessionStorage
                sessionStorage.clear();
                console.log('  - sessionStorage cleared');

                // Unregister service worker
                if (this.registration) {
                    await this.registration.unregister();
                    console.log('  - Service Worker unregistered');
                }

                console.log('✅ All caches cleared successfully!');
                console.log('🔄 Reloading page in 1 second...');

                setTimeout(() => {
                    window.location.reload(true);
                }, 1000);

            } catch (error) {
                console.error('❌ Error clearing caches:', error);
            }
        }

        /**
         * Get cache status information
         */
        async getCacheStatus() {
            try {
                const cacheNames = await caches.keys();
                const status = {
                    totalCaches: cacheNames.length,
                    cacheNames: cacheNames,
                    serviceWorkerActive: !!navigator.serviceWorker.controller,
                    registration: this.registration ? 'Registered' : 'Not Registered'
                };

                console.log('📊 Cache Status:', status);
                return status;
            } catch (error) {
                console.error('❌ Error getting cache status:', error);
                return null;
            }
        }

        /**
         * Force refresh - bypass cache completely
         */
        forceRefresh() {
            console.log('🔄 Force refreshing page (bypassing cache)...');
            window.location.reload(true);
        }
    }

    // Create global instance
    window.swManager = new ServiceWorkerManager();

    // Auto-initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            window.swManager.init();
        });
    } else {
        window.swManager.init();
    }

    // Add keyboard shortcut for cache clearing (Ctrl+Shift+R or Cmd+Shift+R)
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'R') {
            e.preventDefault();
            console.log('⌨️ Force refresh shortcut detected');
            window.swManager.clearAllCaches();
        }
    });

    // Expose cache management functions to console
    window.clearCache = () => window.swManager.clearAllCaches();
    window.checkCacheStatus = () => window.swManager.getCacheStatus();
    window.forceRefresh = () => window.swManager.forceRefresh();

    console.log('🌟 EPICS 360 Service Worker Manager loaded');
    console.log('💡 Use these console commands:');
    console.log('   - clearCache() - Clear all caches and reload');
    console.log('   - checkCacheStatus() - View cache information');
    console.log('   - forceRefresh() - Force reload bypassing cache');
    console.log('   - Ctrl+Shift+R - Keyboard shortcut to clear cache');

})();
