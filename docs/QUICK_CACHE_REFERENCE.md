# Quick Cache Clear Reference Card

## 🚀 Fastest Methods

### 1. Console Command (Recommended)
```javascript
clearCache()
```
Open browser console (F12), type above, press Enter.

### 2. Keyboard Shortcut
**Windows/Linux**: `Ctrl + Shift + R`  
**Mac**: `Cmd + Shift + R`

### 3. Browser Hard Refresh
Same as keyboard shortcut above.

---

## 👨‍💻 For Developers

### Force Update for All Users
1. Open `sw.js`
2. Change version:
   ```javascript
   const CACHE_VERSION = 'v3.1.0'; // Increment!
   ```
3. Save and deploy

### Debug Cache Issues
```javascript
// Check status
checkCacheStatus()

// View all caches
caches.keys().then(console.log)

// Force refresh
forceRefresh()
```

---

## 👥 For Users

### Chrome/Edge
1. Three dots menu → Settings
2. Privacy → Clear browsing data
3. Check "Cached images and files"
4. Click "Clear data"

### Firefox
1. Menu → Settings
2. Privacy & Security
3. Clear Data → Check "Cached Web Content"
4. Click "Clear"

### Safari
1. Develop menu → Empty Caches
2. (Enable Develop menu in Preferences → Advanced)

---

## 🆘 Emergency Clear

Open console (F12) and run:
```javascript
// Nuclear option - clears everything
navigator.serviceWorker.getRegistrations()
    .then(r => r.forEach(reg => reg.unregister()));
caches.keys().then(k => k.forEach(c => caches.delete(c)));
localStorage.clear();
sessionStorage.clear();
location.reload(true);
```

---

## ✅ Update Checklist

When deploying changes:
- [ ] Increment version in `sw.js`
- [ ] Test in incognito mode
- [ ] Clear your own cache
- [ ] Verify changes load

---

**Quick Tip**: Always use `clearCache()` after pulling updates! 🎯
