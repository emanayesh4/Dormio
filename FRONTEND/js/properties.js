const API_URL = "http://localhost:3000/properties";
let allProperties = [];

document.addEventListener("DOMContentLoaded", function () {
    loadProperties();

    document.getElementById("f-search").addEventListener("input", filterProperties);
    document.getElementById("f-location").addEventListener("change", filterProperties);
    document.getElementById("f-type").addEventListener("change", filterProperties);
    document.getElementById("f-price").addEventListener("change", filterProperties);

    document.getElementById("reset-filters").addEventListener("click", function () {
        document.getElementById("filter-form").reset();
        showProperties(allProperties);
    });
});

async function loadProperties() {
    const container = document.getElementById("properties-grid");

    try {
        const response = await fetch(API_URL);
        allProperties = await response.json();

        console.log("Loaded properties:", allProperties);

        showProperties(allProperties);
    } catch (error) {
        console.error("Error loading properties:", error);
        container.innerHTML = "<div class='empty-state'>Unable to load rooms.</div>";
    }
}

function filterProperties() {
    const search = document.getElementById("f-search").value.toLowerCase();
    const city = document.getElementById("f-location").value;
    const type = document.getElementById("f-type").value;
    const maxPrice = document.getElementById("f-price").value;

    const filtered = allProperties.filter(function (p) {
        const text = `${p.property_name} ${p.location} ${p.city} ${p.room_type}`.toLowerCase();

        return (
            text.includes(search) &&
            (city === "" || p.city === city) &&
            (type === "" || p.room_type === type) &&
            (maxPrice === "" || Number(p.price) <= Number(maxPrice))
        );
    });

    showProperties(filtered);
}

function showProperties(properties) {
    const container = document.getElementById("properties-grid");
    const resultCount = document.getElementById("result-count");

    resultCount.textContent = `Showing ${properties.length} rooms`;

    if (properties.length === 0) {
        container.innerHTML = "<div class='empty-state'>No rooms found.</div>";
        return;
    }

    container.innerHTML = properties.map(function (p) {
        return `
            <article class="card property-card">
                <a href="property-details.html?propertyId=${p.property_id}">
                    <img src="${p.images_url}" alt="${p.property_name}">
                </a>

                <div class="card-body">
                    <span class="keytag">${p.room_type}</span>
                    <h3>${p.property_name}</h3>
                    <p>${p.location}, ${p.city}</p>
                    <p>${p.bedroom} bedroom · ${p.bathroom} bathroom</p>
                    <p><strong>AED ${p.price}/month</strong></p>

                    <a href="property-details.html?propertyId=${p.property_id}" class="btn btn--dark btn--sm">
                        View details
                    </a>
                </div>
            </article>
        `;
    }).join("");
}