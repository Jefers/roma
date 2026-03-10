# 🇮🇹 Rome Itinerary App

A beautiful mobile-first Progressive Web App for planning a 5-day Rome sightseeing adventure. Features a pink glassmorphism theme with dark/light mode, interactive map, and photo gallery.

## ✨ Features

- **📋 Interactive Itinerary** - Multi-day accordion with expandable destinations and steps
- **📍 Step Highlighting** - Tap any step to mark your current position (persisted in localStorage)
- **🗺️ Interactive Map** - Leaflet map with all Rome locations
- **📸 Photo Gallery** - Camera capture, upload, and IndexedDB storage
- **🌓 Dark/Light Mode** - Animated theme toggle with localStorage persistence
- **📱 PWA Ready** - Install as standalone app on mobile devices

## 🚀 Deploy to GitHub Pages

### Option 1: Simple Upload (Recommended)

1. Create a new repository on GitHub named `rome`
2. Upload all files from this folder:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `data.js`
   - `manifest.json`
   - `icon-192.png`
   - `icon-512.png`
   - `README.md`

3. Go to repository **Settings** → **Pages**
4. Set Source to **Deploy from a branch**
5. Select **main** branch and **/ (root)** folder
6. Click **Save**

Your app will be live at: `https://jefers.github.io/rome/`

### Option 2: Using Git Command Line

```bash
# Navigate to the app folder
cd rome-app

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Rome Itinerary App"

# Add your GitHub repository as remote
git remote add origin https://github.com/jefers/rome.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then enable GitHub Pages in repository settings.

## 📱 Installation

### On iPhone/iPad:
1. Open the app in Safari
2. Tap the Share button
3. Select "Add to Home Screen"
4. Tap "Add"

### On Android:
1. Open the app in Chrome
2. Tap the menu (three dots)
3. Select "Add to Home Screen"

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Glassmorphism, Animations
- **Vanilla JavaScript** - No frameworks required
- **Leaflet** - Interactive maps
- **IndexedDB** - Photo storage
- **Web Share API** - Native sharing

## 📄 License

MIT License - Feel free to use and modify for your own projects.

---

Made with 💖 for Rome travelers
