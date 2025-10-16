# Cache Management & Update Guide

## 🎯 How to Clear Cache & Ensure Web is Up-to-Date

This guide explains multiple methods to clear cache and ensure users always see the latest version of your EPICS 360 web application.

---

## 📋 Table of Contents

1. [Quick Methods](#quick-methods)
2. [Developer Methods](#developer-methods)
3. [User Methods](#user-methods)
4. [Automatic Update System](#automatic-update-system)
5. [Cache Strategy](#cache-strategy)
6. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Methods

### Method 1: Browser Console Commands

Open browser console (F12) and run:

```javascript
// Clear all caches and reload
clearCache()

// Check current cache status
checkCacheStatus()

// Force reload bypassing cache
forceRefresh()
```

### Method 2: Keyboard Shortcut

Press **Ctrl + Shift + R** (Windows/Linux) or **Cmd + Shift + R** (Mac)
- This will clear all caches and reload the page

### Method 3: Browser Hard Refresh

**Chrome/Edge/Firefox:**
- Windows/Linux: `Ctrl + Shift + R` or `Ctrl + F5`
- Mac: `Cmd + Shift + R`

**Safari:**
- `Cmd + Option + R`

---

## 🛠️ Developer Methods

### Method 1: Update Service Worker Version

**When to use**: When you make changes to the code and want to force cache update

**Steps**:
1. Open `sw.js` file
2. Find this line:
   ```javascript
   const CACHE_VERSION = 'v3.0.0';
   ```
3. Increment the version number:
   ```javascript
   const CACHE_VERSION = 'v3.1.0';  // or v4.0.0, etc.
   ```
4. Save the file
5. Users will be prompted to update on next visit

**Example**:
```javascript
// Before
const CACHE_VERSION = 'v3.0.0';

// After (any change to force update)
const CACHE_VERSION = 'v3.1.0';  // Minor update
const CACHE_VERSION = 'v4.0.0';  // Major update
```

### Method 2: Update Query Parameters in HTML

**When to use**: For CSS/JS file updates

**Current implementation**: Already added in files
```html
<link rel="stylesheet" href="../styles/landing.css?v=3.0.0">
<script src="../scripts/landing-new.js?v=3.0.0"></script>
```

**To force update**: Change the version number
```html
<link rel="stylesheet" href="../styles/landing.css?v=3.1.0">
<script src="../scripts/landing-new.js?v=3.1.0"></script>
```

### Method 3: Programmatic Cache Clear

Add this to your code when needed:
```javascript
// Clear all caches programmatically
async function clearAllCaches() {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map(cache => caches.delete(cache)));
    console.log('All caches cleared');
    location.reload(true);
}
```

### Method 4: Unregister Service Worker

**Chrome DevTools Method**:
1. Open DevTools (F12)
2. Go to **Application** tab
3. Click **Service Workers** in left sidebar
4. Click **Unregister** next to your service worker
5. Click **Clear storage** → **Clear site data**
6. Refresh the page

**Programmatic Method**:
```javascript
// Unregister all service workers
navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(registration => {
        registration.unregister();
    });
});
```

---

## 👥 User Methods

### For End Users (Non-Technical)

**Method 1: Simple Refresh**
1. Press `Ctrl + R` (Windows) or `Cmd + R` (Mac)
2. If update prompt appears, click "OK"

**Method 2: Clear Browser Cache**

**Chrome:**
1. Click three dots menu (⋮) → Settings
2. Privacy and security → Clear browsing data
3. Select "Cached images and files"
4. Click "Clear data"

**Firefox:**
1. Click menu (☰) → Settings
2. Privacy & Security → Cookies and Site Data
3. Click "Clear Data"
4. Check "Cached Web Content"
5. Click "Clear"

**Safari:**
1. Safari menu → Preferences
2. Advanced tab → Check "Show Develop menu"
3. Develop → Empty Caches

**Edge:**
1. Three dots menu (…) → Settings
2. Privacy, search, and services
3. Choose what to clear → Clear now
4. Select "Cached images and files"
5. Click "Clear now"

### Method 3: Incognito/Private Mode

Open the site in Incognito/Private browsing mode:
- **Chrome**: `Ctrl + Shift + N`
- **Firefox**: `Ctrl + Shift + P`
- **Safari**: `Cmd + Shift + N`
- **Edge**: `Ctrl + Shift + N`

This bypasses all cache and shows the latest version.

---

## 🔄 Automatic Update System

### How It Works

The EPICS 360 app now includes automatic update detection:

1. **Service Worker Manager** (`sw-manager.js`) checks for updates every 60 seconds
2. When a new version is detected, user sees a prompt:
   ```
   "A new version is available! Click OK to update."
   ```
3. Clicking "OK" activates the new version and reloads the page
4. Old caches are automatically deleted

### Update Flow Diagram

```
User visits page
       ↓
Service Worker Manager loads
       ↓
Checks for updates every 60s
       ↓
New version detected? → NO → Continue normal operation
       ↓ YES
Show update prompt
       ↓
User clicks OK
       ↓
Activate new Service Worker
       ↓
Delete old caches
       ↓
Reload page with new version
```

### Customize Update Behavior

Edit `src/scripts/sw-manager.js`:

```javascript
// Change update check interval (default: 60 seconds)
const UPDATE_CHECK_INTERVAL = 60000; // milliseconds

// Change to 5 minutes:
const UPDATE_CHECK_INTERVAL = 300000;

// Change to 30 seconds:
const UPDATE_CHECK_INTERVAL = 30000;
```

---

## 🗂️ Cache Strategy

### What Gets Cached

The service worker caches these files:

**Static Assets** (Always cached):
- Landing page HTML
- CSS files
- JavaScript files
- Images (mascot, track images, buttons)

**Dynamic Content** (Cached after first load):
- 360° panorama tiles
- Data files

### Cache Hierarchy

```
Priority 1: Network First (if available)
   ↓
Priority 2: Cache (if offline or network fails)
   ↓
Priority 3: Show error
```

### Cache Naming

Caches use versioned names:
```
epics360-v3.0.0
epics360-v3.1.0
epics360-v4.0.0
```

Old caches are automatically deleted when new version activates.

---

## 🐛 Troubleshooting

### Problem: Changes Not Showing Up

**Solution 1**: Hard refresh
```
Ctrl + Shift + R (Windows/Linux)
Cmd + Shift + R (Mac)
```

**Solution 2**: Clear cache via console
```javascript
clearCache()
```

**Solution 3**: Check Service Worker version
1. Open DevTools → Application → Service Workers
2. Check the version number
3. If old version, click "Update" button

**Solution 4**: Unregister and reload
1. DevTools → Application → Service Workers
2. Click "Unregister"
3. DevTools → Application → Storage → Clear site data
4. Refresh page

### Problem: "Service Worker registration failed"

**Causes**:
- Not using HTTPS (required for Service Workers)
- Browser doesn't support Service Workers
- Service Worker file path incorrect

**Solutions**:
1. Ensure you're using HTTPS or localhost
2. Check browser compatibility
3. Verify `sw.js` is in root directory

### Problem: Old version keeps loading

**Solution**:
1. Increment version in `sw.js`:
   ```javascript
   const CACHE_VERSION = 'v3.1.0'; // Was v3.0.0
   ```
2. Clear cache manually:
   ```javascript
   clearCache()
   ```
3. Close all tabs of the site
4. Open in new tab

### Problem: "Update available" prompt doesn't show

**Solution**:
1. Check if Service Worker is registered:
   ```javascript
   navigator.serviceWorker.controller
   ```
2. Check console for errors
3. Manually trigger update:
   ```javascript
   navigator.serviceWorker.getRegistration().then(reg => {
       reg.update();
   });
   ```

---

## 📝 Best Practices

### For Developers

1. **Version Everything**: Always increment versions when making changes
   ```javascript
   const CACHE_VERSION = 'v3.1.0'; // Increment this
   ```

2. **Use Query Strings**: Add version to CSS/JS links
   ```html
   <link href="style.css?v=3.1.0" rel="stylesheet">
   ```

3. **Test Updates**: Always test in incognito mode first

4. **Clear Cache During Development**: Use `clearCache()` frequently

5. **Document Changes**: Update version numbers in multiple places:
   - `sw.js` (CACHE_VERSION)
   - HTML files (query parameters)
   - Documentation

### For Deployment

1. **Before deploying**:
   - Increment version in `sw.js`
   - Update query parameters in HTML
   - Test in incognito mode
   - Clear your own cache

2. **After deploying**:
   - Verify new version loads
   - Check console for errors
   - Test update prompt appears for existing users

3. **Monitor**:
   - Check user reports of caching issues
   - Monitor service worker activation rate
   - Track version adoption

---

## 🎯 Quick Reference Commands

### Browser Console Commands

```javascript
// Clear all caches and reload
clearCache()

// Check cache status
checkCacheStatus()

// Force refresh (bypass cache)
forceRefresh()

// Check service worker registration
navigator.serviceWorker.getRegistration()

// Manually trigger update check
navigator.serviceWorker.getRegistration().then(r => r.update())

// Unregister service worker
navigator.serviceWorker.getRegistrations().then(rs => 
    rs.forEach(r => r.unregister())
)

// View all cache names
caches.keys().then(console.log)

// Delete specific cache
caches.delete('epics360-v3.0.0')

// Delete all caches
caches.keys().then(names => 
    Promise.all(names.map(name => caches.delete(name)))
)
```

### Keyboard Shortcuts

| Action | Windows/Linux | Mac |
|--------|--------------|-----|
| Hard refresh | `Ctrl + Shift + R` | `Cmd + Shift + R` |
| Hard refresh (alt) | `Ctrl + F5` | - |
| Clear cache & reload | `Ctrl + Shift + R` | `Cmd + Shift + R` |
| Open DevTools | `F12` or `Ctrl + Shift + I` | `Cmd + Option + I` |
| Incognito mode | `Ctrl + Shift + N` | `Cmd + Shift + N` |

---

## 📊 Cache Status Monitoring

### Check Current Cache

Open console and run:
```javascript
checkCacheStatus()
```

**Example output**:
```javascript
{
    totalCaches: 1,
    cacheNames: ["epics360-v3.0.0"],
    serviceWorkerActive: true,
    registration: "Registered"
}
```

### View Cached Files

```javascript
caches.open('epics360-v3.0.0').then(cache => {
    cache.keys().then(keys => {
        console.log('Cached files:', keys.map(k => k.url));
    });
});
```

---

## 🔐 Security Notes

- Service Workers only work on HTTPS or localhost
- Cache can be cleared by users at any time
- Don't cache sensitive data
- Always validate data from cache

---

## 📚 Additional Resources

- [MDN: Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Google: Service Worker Lifecycle](https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle)
- [Chrome DevTools: Service Workers](https://developer.chrome.com/docs/devtools/progressive-web-apps/)

---

## ✅ Checklist for Updates

When you make changes to the code:

- [ ] Increment `CACHE_VERSION` in `sw.js`
- [ ] Update query parameters in HTML files (`?v=3.x.x`)
- [ ] Test in incognito mode
- [ ] Run `clearCache()` in your browser
- [ ] Check console for errors
- [ ] Verify new version loads correctly
- [ ] Test update prompt for existing users
- [ ] Document changes in this file

---

**Remember**: When in doubt, use `clearCache()` in the console or `Ctrl + Shift + R` keyboard shortcut! 🚀
