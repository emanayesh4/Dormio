const API_URL = "http://localhost:3000/properties";

document.addEventListener("DOMContentLoaded", () => {
    loadFeaturedProperties();
});

async function loadFeaturedProperties() {
    const container = document.getElementById("latest-grid");

    if (!container) return;

    try {
        const response = await fetch(API_URL);
        const properties = await response.json();

        const featured = properties.slice(0, 3);

        container.innerHTML = featured.map((p) => `
            <div class="property-card">
                <img src="${p.images_url}" alt="${p.property_name}">
                <div class="property-card-content">
                    <h3>${p.property_name}</h3>
                    <p>${p.location}, ${p.city}</p>
                    <p>${p.bedroom} bedroom • ${p.bathroom} bathroom</p>
                    <p>AED ${p.price}/month</p>
                    <a href="property-details.html?propertyId=${p.property_id}" class="btn">View Details</a>
                </div>
            </div>
        `).join("");
    } catch (error) {
        console.error("Failed to load featured properties:", error);
        container.innerHTML = "<p>Unable to load featured properties.</p>";
    }
}
