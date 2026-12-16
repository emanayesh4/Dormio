const ENQUIRY_API_URL = "http://localhost:3000/enquiries";

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", submitEnquiry);
    }
});

async function submitEnquiry(event) {
    event.preventDefault();

    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const subject = document.getElementById("c-subject").value;
    const message = document.getElementById("c-message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill name, email and message.");
        return;
    }

    try {
        const response = await fetch(ENQUIRY_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
    name: name,
    email: email,
    subject: subject,
    message: message
})
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to send message.");
            return;
        }

        alert("Message sent successfully!");
        event.target.reset();

    } catch (error) {
        console.error("Contact form error:", error);
        alert("Something went wrong. Please try again.");
    }
}

// LOAD FAQS
document.addEventListener("DOMContentLoaded", loadFAQs);

async function loadFAQs() {
    const faqContainer = document.getElementById("faq-list");

    if (!faqContainer) return;

    try {
        const response = await fetch("data/faqs.json");
        const faqs = await response.json();

        faqContainer.innerHTML = "";

        faqs.forEach(faq => {
            faqContainer.innerHTML += `
                <div class="faq-item" style="margin-bottom:20px;">
                    <h3>${faq.q}</h3>
                    <p>${faq.a}</p>
                </div>
            `;
        });

    } catch (error) {
        console.error("FAQ loading error:", error);

        faqContainer.innerHTML =
            "<div class='empty-state'>Unable to load FAQs.</div>";
    }
}