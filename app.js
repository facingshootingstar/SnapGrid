// SnapGrid — Gallery Application
// Uses picsum.photos for demo images

const PHOTOS = [
    { id: 1, title: "Mountain Sunrise", desc: "Golden light over alpine peaks", cat: "nature", w: 400, h: 600 },
    { id: 2, title: "Urban Grid", desc: "Geometric patterns in modern architecture", cat: "architecture", w: 400, h: 300 },
    { id: 3, title: "Studio Portrait", desc: "Professional headshot with soft lighting", cat: "portrait", w: 400, h: 500 },
    { id: 4, title: "Neon Abstract", desc: "Vibrant neon gradients and shapes", cat: "abstract", w: 400, h: 400 },
    { id: 5, title: "Code Setup", desc: "Developer workspace with multiple monitors", cat: "technology", w: 400, h: 267 },
    { id: 6, title: "Tokyo Streets", desc: "Rainy night in Shibuya crossing", cat: "travel", w: 400, h: 600 },
    { id: 7, title: "Forest Mist", desc: "Morning fog through ancient redwoods", cat: "nature", w: 400, h: 550 },
    { id: 8, title: "Glass Tower", desc: "Reflections in a skyscraper facade", cat: "architecture", w: 400, h: 600 },
    { id: 9, title: "Street Portrait", desc: "Candid moment in the golden hour", cat: "portrait", w: 400, h: 400 },
    { id: 10, title: "Data Flow", desc: "Abstract visualization of network data", cat: "abstract", w: 400, h: 300 },
    { id: 11, title: "Server Room", desc: "Rows of blinking server racks", cat: "technology", w: 400, h: 267 },
    { id: 12, title: "Venice Canal", desc: "Gondola gliding through morning light", cat: "travel", w: 400, h: 500 },
    { id: 13, title: "Ocean Wave", desc: "Crystal blue wave curling at sunset", cat: "nature", w: 400, h: 300 },
    { id: 14, title: "Spiral Stairs", desc: "Fibonacci spiral in marble staircase", cat: "architecture", w: 400, h: 500 },
    { id: 15, title: "Silhouette", desc: "Dramatic backlit figure at dusk", cat: "portrait", w: 400, h: 600 },
    { id: 16, title: "Fluid Art", desc: "Acrylic pour painting macro shot", cat: "abstract", w: 400, h: 400 },
    { id: 17, title: "Drone Shot", desc: "Aerial view of circuit board landscape", cat: "technology", w: 400, h: 300 },
    { id: 18, title: "Santorini", desc: "White and blue domes over the Aegean", cat: "travel", w: 400, h: 500 },
    { id: 19, title: "Autumn Path", desc: "Fallen leaves on a forest trail", cat: "nature", w: 400, h: 600 },
    { id: 20, title: "Brutalism", desc: "Raw concrete forms in urban landscape", cat: "architecture", w: 400, h: 400 },
    { id: 21, title: "Reflection", desc: "Double exposure portrait experiment", cat: "portrait", w: 400, h: 500 },
    { id: 22, title: "Color Burst", desc: "Exploding pigment powder in air", cat: "abstract", w: 400, h: 350 },
    { id: 23, title: "Robot Arm", desc: "Industrial automation in action", cat: "technology", w: 400, h: 267 },
    { id: 24, title: "Machu Picchu", desc: "Lost city above the clouds", cat: "travel", w: 400, h: 600 },
];

let currentCategory = 'all';
let currentSearch = '';
let lightboxIndex = -1;
let filteredPhotos = [...PHOTOS];

function getImageUrl(id, w, h) {
    return `https://picsum.photos/seed/snap${id}/${w}/${h}`;
}

function renderGallery() {
    filteredPhotos = PHOTOS.filter(p => {
        const matchCat = currentCategory === 'all' || p.cat === currentCategory;
        const matchSearch = !currentSearch || p.title.toLowerCase().includes(currentSearch) || p.desc.toLowerCase().includes(currentSearch);
        return matchCat && matchSearch;
    });

    const gallery = document.getElementById('gallery');
    gallery.innerHTML = filteredPhotos.map((p, i) => `
        <div class="photo-card" onclick="openLightbox(${i})" style="animation-delay:${i * 0.04}s">
            <img src="${getImageUrl(p.id, p.w, p.h)}" alt="${p.title}" loading="lazy" width="${p.w}" height="${p.h}">
            <div class="photo-overlay">
                <div>
                    <div class="photo-title">${p.title}</div>
                    <div class="photo-cat">${p.cat}</div>
                </div>
            </div>
        </div>
    `).join('');

    document.getElementById('photo-count').textContent = `${filteredPhotos.length} photo${filteredPhotos.length !== 1 ? 's' : ''} · SnapGrid`;
}

function filterCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === cat);
    });
    renderGallery();
}

function filterPhotos() {
    currentSearch = document.getElementById('search-input').value.toLowerCase();
    renderGallery();
}

function changeLayout() {
    const layout = document.getElementById('layout-toggle').value;
    const gallery = document.getElementById('gallery');
    gallery.className = `gallery ${layout}`;
}

// Lightbox
function openLightbox(index) {
    lightboxIndex = index;
    const photo = filteredPhotos[index];
    document.getElementById('lb-image').src = getImageUrl(photo.id, 800, Math.round(800 * photo.h / photo.w));
    document.getElementById('lb-title').textContent = photo.title;
    document.getElementById('lb-desc').textContent = photo.desc;
    document.getElementById('lb-category').textContent = photo.cat;
    document.getElementById('lb-size').textContent = `${photo.w}×${photo.h}`;
    document.getElementById('lightbox').classList.add('visible');
    document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
    if (e && e.target !== e.currentTarget && !e.target.classList.contains('lb-close')) return;
    document.getElementById('lightbox').classList.remove('visible');
    document.body.style.overflow = '';
}

function navigateLightbox(dir) {
    event.stopPropagation();
    lightboxIndex = (lightboxIndex + dir + filteredPhotos.length) % filteredPhotos.length;
    openLightbox(lightboxIndex);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('visible')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
});

// Init
document.addEventListener('DOMContentLoaded', renderGallery);
