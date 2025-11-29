// ===================================
// Car Detail Page JavaScript
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Get car ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const carId = parseInt(urlParams.get('id'));

    if (carId) {
        loadCarDetails(carId);
    } else {
        // Redirect to gallery if no ID is provided
        window.location.href = 'gallery.html';
    }
});

async function loadCarDetails(id) {
    try {
        const response = await fetch('../static/data/cars.json');
        if (!response.ok) {
            throw new Error('Failed to load cars data');
        }
        const cars = await response.json();
        const car = cars.find(c => c.id === id);

        if (car) {
            updatePageContent(car);
            loadSimilarCars(car, cars);
        } else {
            // Handle case where car ID is not found
            document.querySelector('.car-info-section .container').innerHTML = `
                <div class="alert alert-warning text-center">
                    <h3>Car Not Found</h3>
                    <p>The car you are looking for does not exist.</p>
                    <a href="gallery.html" class="btn btn-primary">Back to Gallery</a>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading car details:', error);
    }
}

function updatePageContent(car) {
    // Update Title and Basic Info
    document.title = `${car.year} ${car.brand} ${car.model} | CarCrafters`;
    document.getElementById('carTitle').textContent = `${car.year} ${car.brand} ${car.model}`;
    document.getElementById('carBrand').innerHTML = `<i class="bi bi-building me-2"></i>${car.brand}`;
    document.getElementById('carPrice').textContent = car.price;

    // Update Specs
    document.getElementById('specYear').textContent = car.year;
    document.getElementById('specCategory').textContent = car.category;

    // Since the JSON doesn't have all specs, we'll use some placeholders or derive them
    // In a real app, these would come from the database
    document.getElementById('specEngine').textContent = getEngineForCategory(car.category);
    document.getElementById('specTransmission').textContent = "Automatic";
    document.getElementById('specFuel').textContent = car.category === 'Electric' ? 'Electric' : 'Petrol';

    // Update Main Image
    const mainImage = document.getElementById('mainCarImage');
    mainImage.src = car.image;
    mainImage.alt = `${car.brand} ${car.model}`;

    // Handle image error
    mainImage.onerror = function () {
        this.src = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80';
    };

    // Update Description (Generic based on category for now)
    document.getElementById('carDescription').textContent = `Experience the exceptional ${car.year} ${car.brand} ${car.model}. This ${car.category.toLowerCase()} combines style, performance, and comfort in one perfect package.`;
}

function loadSimilarCars(currentCar, allCars) {
    const similarCarsContainer = document.getElementById('similarCarsGrid');

    // Filter cars: same category, excluding current car
    const similarCars = allCars
        .filter(c => c.category === currentCar.category && c.id !== currentCar.id)
        .slice(0, 3); // Take up to 3

    if (similarCars.length > 0) {
        similarCarsContainer.innerHTML = similarCars.map(car => `
            <div class="col-md-6 col-lg-4">
                <div class="gallery-card">
                    <div class="gallery-image">
                        <img src="${car.image}" alt="${car.brand} ${car.model}" class="img-fluid"
                             onerror="this.src='https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80'">
                        <div class="gallery-overlay">
                            <h4 class="fw-bold mb-2">${car.brand} ${car.model}</h4>
                            <p class="mb-3">${car.price}</p>
                            <a href="car_detail.html?id=${car.id}" class="btn btn-gradient btn-sm">View Details</a>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    } else {
        document.querySelector('.similar-cars-section').style.display = 'none';
    }
}

function getEngineForCategory(category) {
    switch (category) {
        case 'Electric': return 'Dual Motor AWD';
        case 'Sports': return '3.0L V6 Turbo';
        case 'SUV': return '3.5L V6';
        default: return '2.0L Inline-4';
    }
}
