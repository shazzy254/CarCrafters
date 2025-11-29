console.log('gallery.js started');
// ===================================
// Gallery Page JavaScript (Static Version)
// ===================================

// DOM Elements
const carsGrid = document.getElementById('carsGrid');
const noResults = document.getElementById('noResults');
const resultsCount = document.getElementById('resultsCount');
const searchInput = document.getElementById('searchInput');
const brandFilter = document.getElementById('brandFilter');
const yearFilter = document.getElementById('yearFilter');
const categoryFilter = document.getElementById('categoryFilter');
const sortBy = document.getElementById('sortBy');
const clearFiltersBtn = document.getElementById('clearFilters');

// Get all car items from DOM
const carItems = Array.from(document.querySelectorAll('.car-item'));

// ===================================
// Initialize Page
// ===================================
function initGallery() {
    console.log(`✅ Found ${carItems.length} static car items`);

    // Populate filter dropdowns based on static data
    populateFilters();

    // Initial count update
    updateResultsCount(carItems.length);
}

// ===================================
// Populate Filter Dropdowns
// ===================================
function populateFilters() {
    // Extract data from DOM attributes
    const brands = [...new Set(carItems.map(item => item.dataset.brand))].sort();
    const years = [...new Set(carItems.map(item => item.dataset.year))].sort((a, b) => b - a);
    const categories = [...new Set(carItems.map(item => item.dataset.category))].sort();

    // Populate Brand Filter
    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });

    // Populate Year Filter
    years.forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearFilter.appendChild(option);
    });

    // Populate Category Filter
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

// ===================================
// Filter and Search Functions
// ===================================
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedBrand = brandFilter.value;
    const selectedYear = yearFilter.value;
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    carItems.forEach(item => {
        const brand = item.dataset.brand;
        const model = item.dataset.model;
        const year = item.dataset.year;
        const category = item.dataset.category;
        const price = item.dataset.price;

        // Search filter
        const matchesSearch = searchTerm === '' ||
            brand.toLowerCase().includes(searchTerm) ||
            model.toLowerCase().includes(searchTerm) ||
            category.toLowerCase().includes(searchTerm) ||
            year.includes(searchTerm) ||
            price.toLowerCase().includes(searchTerm);

        // Dropdown filters
        const matchesBrand = selectedBrand === '' || brand === selectedBrand;
        const matchesYear = selectedYear === '' || year === selectedYear;
        const matchesCategory = selectedCategory === '' || category === selectedCategory;

        const isVisible = matchesSearch && matchesBrand && matchesYear && matchesCategory;

        if (isVisible) {
            item.classList.remove('d-none');
            visibleCount++;
        } else {
            item.classList.add('d-none');
        }
    });

    // Update UI
    updateResultsCount(visibleCount);

    // Show/hide no results message
    if (visibleCount === 0) {
        noResults.classList.remove('d-none');
    } else {
        noResults.classList.add('d-none');
    }

    // Apply sorting if needed (re-appending elements)
    if (sortBy.value !== 'default') {
        applySorting();
    }
}

// ===================================
// Sorting Function
// ===================================
function applySorting() {
    const sortValue = sortBy.value;

    // Get currently visible items
    const visibleItems = carItems.filter(item => !item.classList.contains('d-none'));

    visibleItems.sort((a, b) => {
        const priceA = parseInt(a.dataset.price.replace(/[^\d]/g, ''));
        const priceB = parseInt(b.dataset.price.replace(/[^\d]/g, ''));
        const yearA = parseInt(a.dataset.year);
        const yearB = parseInt(b.dataset.year);
        const brandA = a.dataset.brand;
        const brandB = b.dataset.brand;

        switch (sortValue) {
            case 'price-low': return priceA - priceB;
            case 'price-high': return priceB - priceA;
            case 'year-new': return yearB - yearA;
            case 'year-old': return yearA - yearB;
            case 'brand': return brandA.localeCompare(brandB);
            default: return 0; // Keep original order
        }
    });

    // Re-append sorted items to grid
    visibleItems.forEach(item => carsGrid.appendChild(item));
}

// ===================================
// Helper Functions
// ===================================
function updateResultsCount(count) {
    resultsCount.textContent = `${count} car${count !== 1 ? 's' : ''} found`;
    resultsCount.style.animation = 'none';
    setTimeout(() => {
        resultsCount.style.animation = 'pulse 0.3s ease-out';
    }, 10);
}

function clearFilters() {
    searchInput.value = '';
    brandFilter.value = '';
    yearFilter.value = '';
    categoryFilter.value = '';
    sortBy.value = 'default';

    // Reset all items
    carItems.forEach(item => item.classList.remove('d-none'));

    // Reset sort order (by ID essentially, which is DOM order)
    carItems.sort((a, b) => {
        // We can't easily restore original ID order without an ID data attribute, 
        // but re-appending in original array order works
        return carItems.indexOf(a) - carItems.indexOf(b);
    });
    carItems.forEach(item => carsGrid.appendChild(item));

    updateResultsCount(carItems.length);
    noResults.classList.add('d-none');
}

// ===================================
// Event Listeners
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initGallery();

    // Search input
    searchInput.addEventListener('input', applyFilters);

    // Filter dropdowns
    brandFilter.addEventListener('change', applyFilters);
    yearFilter.addEventListener('change', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);

    // Sort dropdown
    sortBy.addEventListener('change', applyFilters);

    // Clear filters button
    clearFiltersBtn.addEventListener('click', clearFilters);

    // Keyboard shortcut
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
    });

    // Add scroll animation observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelector('.car-card').style.opacity = '1';
                entry.target.querySelector('.car-card').style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    carItems.forEach(item => {
        const card = item.querySelector('.car-card');
        // Set initial state for animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        cardObserver.observe(item);
    });
});

// ===================================
// Modal Functionality
// ===================================
let carDetailModal;

document.addEventListener('DOMContentLoaded', () => {
    carDetailModal = new bootstrap.Modal(document.getElementById('carDetailModal'));
});

function openCarModal(element) {
    // Find the parent .car-item to get data attributes
    const carItem = element.closest('.car-item');

    if (!carItem) return;

    // Get data from attributes
    const brand = carItem.dataset.brand;
    const model = carItem.dataset.model;
    const year = carItem.dataset.year;
    const category = carItem.dataset.category;
    const price = carItem.dataset.price;

    // Get image source
    const imageSrc = carItem.querySelector('.car-image').src;

    // Populate Modal
    document.getElementById('modalBrand').textContent = brand;
    document.getElementById('modalModel').textContent = model;
    document.getElementById('modalYear').textContent = year;
    document.getElementById('modalCategory').textContent = category;
    document.getElementById('modalPrice').textContent = price;
    document.getElementById('modalImage').src = imageSrc;

    // Show Modal
    carDetailModal.show();
}

// Expose function globally
window.openCarModal = openCarModal;

console.log('%c🚗 Gallery Page Loaded (Static Mode)! 🚗', 'color: #00d4ff; font-size: 18px; font-weight: bold;');
