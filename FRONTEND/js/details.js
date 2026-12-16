const API_BASE_URL = "http://localhost:3000/properties";

document.addEventListener("DOMContentLoaded", function () {
    loadPropertyDetails();
});

async function loadPropertyDetails() {
    const params = new URLSearchParams(window.location.search);
    const propertyId = params.get("propertyId");

    if (!propertyId) {
        document.getElementById("not-found").style.display = "block";
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${propertyId}`);

        if (!response.ok) {
            throw new Error("Property not found");
        }

        const p = await response.json();
        showPropertyDetails(p);

    } catch (error) {
        console.error(error);
        document.getElementById("not-found").style.display = "block";
    }
}

function showPropertyDetails(p) {
    document.getElementById("detail-content").style.display = "block";

    document.getElementById("d-eyebrow").textContent = p.room_type;
    document.getElementById("d-title").textContent = p.property_name;
    document.getElementById("d-area").textContent = `${p.location}, ${p.city}`;
    document.getElementById("d-badge").textContent = p.available ? "available" : "not available";

    document.getElementById("d-image").src = p.images_url;
    document.getElementById("d-image").alt = p.property_name;

    document.getElementById("d-spec").textContent =
        `${p.bedroom} bedroom · ${p.bathroom} bathroom · ${p.sqft || "—"} sqft`;

    document.getElementById("d-description").textContent =
        p.description || "No description available.";

    document.getElementById("d-price").textContent = `AED ${p.price}`;

    const amenities = p.amenities ? p.amenities.split(",") : [];
    document.getElementById("d-amenities").innerHTML = amenities.map(function (item) {
        return `<li>${item.trim()}</li>`;
    }).join("");

    document.getElementById("d-facts").innerHTML = `
        <li><span>Room type</span><span>${p.room_type}</span></li>
        <li><span>Bedrooms</span><span>${p.bedroom}</span></li>
        <li><span>Bathrooms</span><span>${p.bathroom}</span></li>
        <li><span>Furnished</span><span>${p.furnished ? "Yes" : "No"}</span></li>
        <li><span>University nearby</span><span>${p.university_nearby || "Not listed"}</span></li>
    `;

    document.getElementById("d-transport").innerHTML = `
        <li>${p.transport_info || "Transport information not available."}</li>
    `;

    document.getElementById("d-map").href =
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.location + " " + p.city)}`;

    document.getElementById("d-book-btn").href =
        `booking.html?propertyId=${p.property_id}`;

    document.getElementById("d-broker-name").textContent =
        p.broker_name || "Not available";

    document.getElementById("d-broker-phone").textContent =
        p.broker_phone || "Not available";

    document.getElementById("d-broker-initials").textContent =
        p.broker_name ? p.broker_name.split(" ").map(n => n[0]).join("").slice(0, 2) : "—";

    if (!p.available) {
        document.getElementById("d-book-btn").style.pointerEvents = "none";
        document.getElementById("d-book-btn").style.opacity = "0.6";
        document.getElementById("d-unavailable-note").style.display = "block";
    }
}