// ==========================================
// ROME ITINERARY APP - Main Application
// ==========================================

(function() {
    'use strict';

    // ==========================================
    // STATE MANAGEMENT
    // ==========================================

    const state = {
        currentView: 'itinerary',
        highlightedStepId: null,
        isDarkMode: true,
        photos: [],
        selectedPhoto: null,
        map: null,
        mapInitialized: false,
        cameraStream: null,
        facingMode: 'environment'
    };

    // ==========================================
    // DOM ELEMENTS
    // ==========================================

    const elements = {
        // Main containers
        loadingScreen: document.getElementById('loading-screen'),
        itineraryView: document.getElementById('itinerary-view'),
        mapView: document.getElementById('map-view'),
        galleryView: document.getElementById('gallery-view'),
        
        // Header
        appTitle: document.getElementById('app-title'),
        themeToggle: document.getElementById('theme-toggle'),
        infoBtn: document.getElementById('info-btn'),
        
        // Itinerary
        progressIndicator: document.getElementById('progress-indicator'),
        clearProgress: document.getElementById('clear-progress'),
        daysContainer: document.getElementById('days-container'),
        costItems: document.getElementById('cost-items'),
        costOutro: document.getElementById('cost-outro'),
        
        // Map
        mapContainer: document.getElementById('map-container'),
        legendItems: document.getElementById('legend-items'),
        
        // Gallery
        photosGrid: document.getElementById('photos-grid'),
        emptyGallery: document.getElementById('empty-gallery'),
        cameraBtn: document.getElementById('camera-btn'),
        uploadInput: document.getElementById('upload-input'),
        
        // Camera
        cameraView: document.getElementById('camera-view'),
        cameraVideo: document.getElementById('camera-video'),
        cameraCanvas: document.getElementById('camera-canvas'),
        cancelCamera: document.getElementById('cancel-camera'),
        takePhoto: document.getElementById('take-photo'),
        switchCamera: document.getElementById('switch-camera'),
        
        // Lightbox
        lightbox: document.getElementById('lightbox'),
        lightboxImg: document.getElementById('lightbox-img'),
        closeLightbox: document.getElementById('close-lightbox'),
        shareBtn: document.getElementById('share-btn'),
        deleteBtn: document.getElementById('delete-btn'),
        
        // Modal
        infoModal: document.getElementById('info-modal'),
        closeInfo: document.getElementById('close-info'),
        introText: document.getElementById('intro-text'),
        
        // Navigation
        navItems: document.querySelectorAll('.nav-item'),
        
        // Toast
        toast: document.getElementById('toast')
    };

    // ==========================================
    // UTILITY FUNCTIONS
    // ==========================================

    function $(selector) {
        return document.querySelector(selector);
    }

    function $$(selector) {
        return document.querySelectorAll(selector);
    }

    function showToast(message, duration = 3000) {
        elements.toast.textContent = message;
        elements.toast.classList.remove('hidden');
        elements.toast.classList.add('visible');
        
        setTimeout(() => {
            elements.toast.classList.remove('visible');
            setTimeout(() => elements.toast.classList.add('hidden'), 300);
        }, duration);
    }

    // ==========================================
    // LOCAL STORAGE
    // ==========================================

    const storage = {
        get(key, defaultValue = null) {
            try {
                const value = localStorage.getItem(key);
                return value ? JSON.parse(value) : defaultValue;
            } catch {
                return defaultValue;
            }
        },
        
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (e) {
                console.error('Storage error:', e);
            }
        }
    };

    // ==========================================
    // THEME MANAGEMENT
    // ==========================================

    function initTheme() {
        const savedTheme = storage.get('theme', 'dark');
        state.isDarkMode = savedTheme === 'dark';
        applyTheme();
    }

    function applyTheme() {
        document.body.classList.toggle('dark-mode', state.isDarkMode);
        document.body.classList.toggle('light-mode', !state.isDarkMode);
        storage.set('theme', state.isDarkMode ? 'dark' : 'light');
        
        // Update map tiles if map is initialized
        if (state.mapInitialized && state.map) {
            updateMapTiles();
        }
    }

    function toggleTheme() {
        state.isDarkMode = !state.isDarkMode;
        applyTheme();
    }

    // ==========================================
    // VIEW MANAGEMENT
    // ==========================================

    function switchView(viewName) {
        state.currentView = viewName;
        
        // Update nav items
        elements.navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.view === viewName);
        });
        
        // Update views
        elements.itineraryView.classList.toggle('active', viewName === 'itinerary');
        elements.mapView.classList.toggle('active', viewName === 'map');
        elements.galleryView.classList.toggle('active', viewName === 'gallery');
        
        // Initialize map when switching to map view
        if (viewName === 'map' && !state.mapInitialized) {
            initMap();
        }
        
        // Refresh map size
        if (viewName === 'map' && state.map) {
            setTimeout(() => state.map.invalidateSize(), 100);
        }
    }

    // ==========================================
    // ITINERARY RENDERING
    // ==========================================

    function renderItinerary() {
        // Set title
        elements.appTitle.textContent = itineraryData.title;
        
        // Set intro text
        elements.introText.textContent = itineraryData.intro;
        
        // Render days
        elements.daysContainer.innerHTML = '';
        itineraryData.days.forEach(day => {
            elements.daysContainer.appendChild(createDayCard(day));
        });
        
        // Render cost breakdown
        elements.costItems.innerHTML = itineraryData.costBreakdown
            .map(item => `<div class="cost-item">${item}</div>`)
            .join('');
        elements.costOutro.textContent = itineraryData.outro;
        
        // Restore highlighted step
        restoreHighlightedStep();
    }

    function createDayCard(day) {
        const card = document.createElement('div');
        card.className = 'day-card glass-card';
        card.id = day.id;
        
        const totalSteps = day.destinations.reduce((acc, d) => acc + d.steps.length, 0);
        
        card.innerHTML = `
            <button class="day-header" aria-expanded="false">
                <div class="day-number">
                    <span>Day</span>
                    <span>${day.number}</span>
                </div>
                <div class="day-info">
                    <h3 class="day-title">${day.title.replace(/Day \d+:?\s*/, '')}</h3>
                    <p class="day-description">${day.description}</p>
                    <div class="day-meta">
                        <span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            ${day.destinations.length} stops
                        </span>
                        <span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            ${totalSteps} steps
                        </span>
                    </div>
                </div>
                <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            </button>
            <div class="day-content">
                ${day.destinations.map(dest => createDestinationCard(dest)).join('')}
            </div>
        `;
        
        // Add click handler
        const header = card.querySelector('.day-header');
        header.addEventListener('click', () => {
            const isExpanded = card.classList.toggle('expanded');
            header.setAttribute('aria-expanded', isExpanded);
        });
        
        return card;
    }

    function createDestinationCard(destination) {
        const hasTips = destination.tips && destination.tips.length > 0;
        const hasFood = destination.name.toLowerCase().includes('food');
        
        return `
            <div class="destination-card glass-card" id="${destination.id}">
                <button class="destination-header" aria-expanded="false">
                    <div class="destination-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                    </div>
                    <div class="destination-info">
                        <h4 class="destination-name">${destination.name}</h4>
                        <p class="destination-meta">
                            ${destination.steps.length} steps
                            ${hasTips ? ` • ${destination.tips.length} tips` : ''}
                        </p>
                    </div>
                    <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </button>
                <div class="destination-content">
                    <div class="destination-inner">
                        <div class="steps-container">
                            ${destination.steps.map(step => createStepItem(step)).join('')}
                        </div>
                        ${hasTips ? `
                            <div class="section-label">💡 Tips</div>
                            ${destination.tips.map(tip => `<div class="tip-item"><p>${tip}</p></div>`).join('')}
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    function createStepItem(step) {
        const timeClass = timeColors[step.time] || '';
        
        return `
            <div class="step-item" id="${step.id}" data-step-id="${step.id}">
                <span class="step-icon">${step.icon}</span>
                <div class="step-content">
                    ${step.time ? `<span class="step-time ${timeClass}">${step.time}</span>` : ''}
                    <p class="step-text">${step.content}</p>
                </div>
            </div>
        `;
    }

    // ==========================================
    // STEP HIGHLIGHTING
    // ==========================================

    function initStepHighlighting() {
        document.addEventListener('click', (e) => {
            const stepItem = e.target.closest('.step-item');
            if (stepItem) {
                const stepId = stepItem.dataset.stepId;
                toggleHighlight(stepId);
            }
            
            const destHeader = e.target.closest('.destination-header');
            if (destHeader) {
                const card = destHeader.closest('.destination-card');
                const isExpanded = card.classList.toggle('expanded');
                destHeader.setAttribute('aria-expanded', isExpanded);
            }
        });
        
        elements.clearProgress.addEventListener('click', clearHighlight);
    }

    function toggleHighlight(stepId) {
        if (state.highlightedStepId === stepId) {
            clearHighlight();
        } else {
            setHighlight(stepId);
        }
    }

    function setHighlight(stepId) {
        // Remove previous highlight
        clearHighlight(false);
        
        // Set new highlight
        state.highlightedStepId = stepId;
        storage.set('highlighted-step', stepId);
        
        // Update UI
        const stepElement = document.getElementById(stepId);
        if (stepElement) {
            stepElement.classList.add('highlighted');
            
            // Add highlight dot
            if (!stepElement.querySelector('.step-highlight-dot')) {
                const dot = document.createElement('div');
                dot.className = 'step-highlight-dot';
                stepElement.appendChild(dot);
            }
            
            // Expand parent containers
            expandParents(stepElement);
            
            // Scroll to element
            setTimeout(() => {
                stepElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
        
        // Show progress indicator
        elements.progressIndicator.classList.remove('hidden');
        
        // Highlight day card
        const dayCard = stepElement?.closest('.day-card');
        if (dayCard) {
            dayCard.classList.add('has-highlight');
        }
    }

    function clearHighlight(updateStorage = true) {
        if (state.highlightedStepId) {
            const prevElement = document.getElementById(state.highlightedStepId);
            if (prevElement) {
                prevElement.classList.remove('highlighted');
                const dot = prevElement.querySelector('.step-highlight-dot');
                if (dot) dot.remove();
            }
            
            const dayCard = prevElement?.closest('.day-card');
            if (dayCard) {
                dayCard.classList.remove('has-highlight');
            }
        }
        
        state.highlightedStepId = null;
        if (updateStorage) {
            storage.set('highlighted-step', null);
        }
        
        elements.progressIndicator.classList.add('hidden');
    }

    function expandParents(element) {
        // Expand destination card
        const destCard = element.closest('.destination-card');
        if (destCard) {
            destCard.classList.add('expanded');
            const header = destCard.querySelector('.destination-header');
            if (header) header.setAttribute('aria-expanded', 'true');
        }
        
        // Expand day card
        const dayCard = element.closest('.day-card');
        if (dayCard) {
            dayCard.classList.add('expanded');
            const header = dayCard.querySelector('.day-header');
            if (header) header.setAttribute('aria-expanded', 'true');
        }
    }

    function restoreHighlightedStep() {
        const savedStepId = storage.get('highlighted-step');
        if (savedStepId) {
            // Small delay to ensure DOM is ready
            setTimeout(() => setHighlight(savedStepId), 100);
        }
    }

    // ==========================================
    // MAP
    // ==========================================

    function initMap() {
        if (state.mapInitialized) return;
        
        const center = [41.9028, 12.4964]; // Rome center
        const zoom = 13;
        
        state.map = L.map(elements.mapContainer, {
            center,
            zoom,
            zoomControl: false
        });
        
        // Add zoom control to bottom right
        L.control.zoom({ position: 'bottomright' }).addTo(state.map);
        
        // Add tile layer
        updateMapTiles();
        
        // Add markers
        romeLocations.forEach(location => {
            const marker = L.marker([location.lat, location.lng], {
                icon: createMapIcon()
            }).addTo(state.map);
            
            marker.bindPopup(`
                <div class="map-popup">
                    <h3>${location.name}</h3>
                    <p>${location.dayId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
                    <button onclick="window.scrollToDestination('${location.id}')">View in Itinerary</button>
                </div>
            `);
        });
        
        // Render legend
        renderMapLegend();
        
        state.mapInitialized = true;
    }

    function createMapIcon() {
        return L.divIcon({
            className: 'custom-marker',
            html: '<div class="custom-marker-inner"></div>',
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32]
        });
    }

    function updateMapTiles() {
        if (!state.map) return;
        
        // Remove existing tile layers
        state.map.eachLayer(layer => {
            if (layer instanceof L.TileLayer) {
                state.map.removeLayer(layer);
            }
        });
        
        // Add appropriate tile layer
        const tileUrl = state.isDarkMode
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
        
        L.tileLayer(tileUrl, {
            attribution: '&copy; OpenStreetMap, &copy; CARTO',
            maxZoom: 19
        }).addTo(state.map);
    }

    function renderMapLegend() {
        elements.legendItems.innerHTML = romeLocations.slice(0, 6).map(loc => `
            <div class="legend-item" data-location-id="${loc.id}">
                <div class="legend-dot"></div>
                <span class="legend-name">${loc.name}</span>
            </div>
        `).join('');
        
        if (romeLocations.length > 6) {
            elements.legendItems.innerHTML += `
                <p style="font-size: 11px; color: var(--text-secondary); margin-top: 8px;">
                    +${romeLocations.length - 6} more locations
                </p>
            `;
        }
    }

    // Global function for map popup
    window.scrollToDestination = function(locationId) {
        switchView('itinerary');
        const element = document.getElementById(locationId);
        if (element) {
            // Expand and scroll
            expandParents(element);
            setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    };

    // ==========================================
    // GALLERY
    // ==========================================

    const gallery = {
        dbName: 'rome-gallery',
        storeName: 'photos',
        db: null,

        async init() {
            this.db = await this.openDB();
            await this.loadPhotos();
        },

        openDB() {
            return new Promise((resolve, reject) => {
                const request = indexedDB.open(this.dbName, 1);
                request.onerror = () => reject(request.error);
                request.onsuccess = () => resolve(request.result);
                request.onupgradeneeded = (event) => {
                    const db = event.target.result;
                    if (!db.objectStoreNames.contains(this.storeName)) {
                        db.createObjectStore(this.storeName, { keyPath: 'id' });
                    }
                };
            });
        },

        async loadPhotos() {
            const transaction = this.db.transaction(this.storeName, 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.getAll();
            
            request.onsuccess = () => {
                state.photos = request.result.sort((a, b) => b.timestamp - a.timestamp);
                this.render();
            };
        },

        async savePhoto(photo) {
            const transaction = this.db.transaction(this.storeName, 'readwrite');
            const store = transaction.objectStore(this.storeName);
            return new Promise((resolve, reject) => {
                const request = store.put(photo);
                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
        },

        async deletePhoto(id) {
            const transaction = this.db.transaction(this.storeName, 'readwrite');
            const store = transaction.objectStore(this.storeName);
            return new Promise((resolve, reject) => {
                const request = store.delete(id);
                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
        },

        render() {
            if (state.photos.length === 0) {
                elements.photosGrid.innerHTML = '';
                elements.emptyGallery.classList.add('visible');
            } else {
                elements.emptyGallery.classList.remove('visible');
                elements.photosGrid.innerHTML = state.photos.map(photo => `
                    <div class="photo-item" data-photo-id="${photo.id}">
                        <img src="${photo.data}" alt="Rome trip photo" loading="lazy">
                        <div class="photo-overlay">
                            <span class="photo-date">${new Date(photo.timestamp).toLocaleDateString()}</span>
                        </div>
                    </div>
                `).join('');
            }
        },

        showLightbox(photo) {
            state.selectedPhoto = photo;
            elements.lightboxImg.src = photo.data;
            elements.lightbox.classList.remove('hidden');
        },

        hideLightbox() {
            elements.lightbox.classList.add('hidden');
            state.selectedPhoto = null;
        }
    };

    // ==========================================
    // CAMERA
    // ==========================================

    const camera = {
        async start() {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: state.facingMode },
                    audio: false
                });
                state.cameraStream = stream;
                elements.cameraVideo.srcObject = stream;
                elements.cameraView.classList.remove('hidden');
            } catch (error) {
                console.error('Camera error:', error);
                showToast('Could not access camera. Please check permissions.');
            }
        },

        stop() {
            if (state.cameraStream) {
                state.cameraStream.getTracks().forEach(track => track.stop());
                state.cameraStream = null;
            }
            elements.cameraView.classList.add('hidden');
        },

        takePhoto() {
            const video = elements.cameraVideo;
            const canvas = elements.cameraCanvas;
            const context = canvas.getContext('2d');
            
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context.drawImage(video, 0, 0);
            
            const photo = {
                id: `photo-${Date.now()}`,
                data: canvas.toDataURL('image/jpeg', 0.8),
                timestamp: Date.now()
            };
            
            gallery.savePhoto(photo).then(() => {
                state.photos.unshift(photo);
                gallery.render();
                this.stop();
                showToast('Photo saved!');
            });
        },

        async switchCamera() {
            state.facingMode = state.facingMode === 'user' ? 'environment' : 'user';
            this.stop();
            await this.start();
        }
    };

    // ==========================================
    // FILE UPLOAD
    // ==========================================

    function handleFileUpload(event) {
        const files = event.target.files;
        if (!files) return;
        
        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = async (e) => {
                const photo = {
                    id: `photo-${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    data: e.target.result,
                    timestamp: Date.now()
                };
                
                await gallery.savePhoto(photo);
                state.photos.unshift(photo);
                gallery.render();
            };
            reader.readAsDataURL(file);
        });
        
        event.target.value = '';
    }

    // ==========================================
    // SHARE
    // ==========================================

    async function sharePhoto(photo) {
        if (!navigator.share) {
            showToast('Sharing is not supported on this device.');
            return;
        }
        
        try {
            const response = await fetch(photo.data);
            const blob = await response.blob();
            const file = new File([blob], `rome-photo-${photo.timestamp}.jpg`, { type: 'image/jpeg' });
            
            await navigator.share({
                files: [file],
                title: 'Rome Trip Photo',
                text: 'Check out my Rome trip photo!'
            });
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('Share error:', error);
            }
        }
    }

    // ==========================================
    // EVENT LISTENERS
    // ==========================================

    function initEventListeners() {
        // Theme toggle
        elements.themeToggle.addEventListener('click', toggleTheme);
        
        // Navigation
        elements.navItems.forEach(item => {
            item.addEventListener('click', () => switchView(item.dataset.view));
        });
        
        // Info modal
        elements.infoBtn.addEventListener('click', () => {
            elements.infoModal.classList.remove('hidden');
        });
        elements.closeInfo.addEventListener('click', () => {
            elements.infoModal.classList.add('hidden');
        });
        elements.infoModal.addEventListener('click', (e) => {
            if (e.target === elements.infoModal) {
                elements.infoModal.classList.add('hidden');
            }
        });
        
        // Gallery
        elements.cameraBtn.addEventListener('click', () => camera.start());
        elements.uploadInput.addEventListener('change', handleFileUpload);
        
        // Camera controls
        elements.cancelCamera.addEventListener('click', () => camera.stop());
        elements.takePhoto.addEventListener('click', () => camera.takePhoto());
        elements.switchCamera.addEventListener('click', () => camera.switchCamera());
        
        // Lightbox
        elements.closeLightbox.addEventListener('click', () => gallery.hideLightbox());
        elements.lightbox.addEventListener('click', (e) => {
            if (e.target === elements.lightbox) {
                gallery.hideLightbox();
            }
        });
        elements.shareBtn.addEventListener('click', () => {
            if (state.selectedPhoto) sharePhoto(state.selectedPhoto);
        });
        elements.deleteBtn.addEventListener('click', async () => {
            if (state.selectedPhoto && confirm('Delete this photo?')) {
                await gallery.deletePhoto(state.selectedPhoto.id);
                state.photos = state.photos.filter(p => p.id !== state.selectedPhoto.id);
                gallery.render();
                gallery.hideLightbox();
                showToast('Photo deleted');
            }
        });
        
        // Photo grid clicks
        elements.photosGrid.addEventListener('click', (e) => {
            const photoItem = e.target.closest('.photo-item');
            if (photoItem) {
                const photoId = photoItem.dataset.photoId;
                const photo = state.photos.find(p => p.id === photoId);
                if (photo) gallery.showLightbox(photo);
            }
        });
    }

    // ==========================================
    // INITIALIZATION
    // ==========================================

    async function init() {
        // Initialize theme
        initTheme();
        
        // Initialize step highlighting
        initStepHighlighting();
        
        // Render itinerary
        renderItinerary();
        
        // Initialize gallery
        await gallery.init();
        
        // Set up event listeners
        initEventListeners();
        
        // Hide loading screen
        setTimeout(() => {
            elements.loadingScreen.classList.add('hidden');
        }, 500);
    }

    // Start the app
    document.addEventListener('DOMContentLoaded', init);
})();
