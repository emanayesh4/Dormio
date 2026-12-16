const PROPERTY_API_URL = "http://localhost:3000/properties";
const BOOKING_API_URL = "http://localhost:3000/bookings";
const USER_API_URL = "http://localhost:3000/users/register";

let selectedProperty = null;

document.addEventListener("DOMContentLoaded", function () {
    loadBookingProperty();

    const bookingForm = document.getElementById("booking-form");

    if (bookingForm) {
        bookingForm.addEventListener("submit", submitBooking);
    }
});

async function loadBookingProperty() {
    const params = new URLSearchParams(window.location.search);
    const propertyId = params.get("propertyId");

    if (!propertyId) return;

    try {
        const response = await fetch(`${PROPERTY_API_URL}/${propertyId}`);
        selectedProperty = await response.json();

        document.getElementById("summary-empty").style.display = "none";
        document.getElementById("summary-content").style.display = "block";

        document.getElementById("s-image").src = selectedProperty.images_url;
        document.getElementById("s-image").alt = selectedProperty.property_name;
        document.getElementById("s-title").textContent = selectedProperty.property_name;
        document.getElementById("s-area").textContent = `${selectedProperty.location}, ${selectedProperty.city}`;
        document.getElementById("s-spec").textContent =
            `${selectedProperty.bedroom} bedroom · ${selectedProperty.bathroom} bathroom`;
        document.getElementById("s-price").textContent = `AED ${selectedProperty.price}/month`;

    } catch (error) {
        console.error("Failed to load booking property:", error);
    }
}

async function submitBooking(event) {
    event.preventDefault();

    if (!selectedProperty) {
        alert("Please select a property first.");
        return;
    }

    const firstName = document.getElementById("b-first").value.trim();
    const lastName = document.getElementById("b-last").value.trim();
    const email = document.getElementById("b-email").value.trim();
    const gender = document.getElementById("b-gender").value;
    const nationality = document.getElementById("b-nationality").value.trim();
    const university = document.getElementById("b-university").value.trim();
    const passport = document.getElementById("b-passport").value.trim();

    const checkIn = document.getElementById("b-checkin").value;
    const checkOut = document.getElementById("b-checkout").value;
    if (new Date(checkOut) <= new Date(checkIn)) {
    alert("Check-out date must be after check-in date");
    return;
}

    const roommateOption =
        document.querySelector("input[name='room-mode']:checked")?.value || "solo";

    const roommateCount =
        roommateOption === "roommate"
            ? Number(document.getElementById("b-roommates").value)
            : 0;

    if (!firstName || !lastName || !email || !checkIn || !checkOut) {
        alert("Please fill first name, last name, email, check-in and check-out.");
        return;
    }

    try {
        const userResponse = await fetch(USER_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                first_name: firstName,
                last_name: lastName,
                email: email,
                password: null,
                gender: gender,
                nationality: nationality,
                university_name: university,
                passport_number: passport
            })
        });

        const userData = await userResponse.json();

        if (!userResponse.ok) {
            alert(userData.message || "User registration failed.");
            return;
        }

        const bookingResponse = await fetch(BOOKING_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                user_id: userData.user_id,
                property_id: selectedProperty.property_id,
                check_in: checkIn,
                check_out: checkOut,
                roommate_option: roommateOption,
                roommate_count: roommateCount
            })
        });

        const bookingData = await bookingResponse.json();

        if (!bookingResponse.ok) {
            alert(bookingData.message || "Booking failed.");
            return;
        }

        alert("Booking submitted successfully!");
        window.location.href = "index.html";

    } catch (error) {
        console.error("Booking error:", error);
        alert("Something went wrong. Please try again.");
    }
}