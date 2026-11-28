
// TrackIT - Lost and Found Reports

const API_URL = "http://localhost:5000/api/items";

async function submitItemReport(form, status) {

    const messageId = status === "Lost"
        ? "lostMessage"
        : "foundMessage";

    const message = document.getElementById(messageId);

    if (!message) {
        console.error("Message element not found:", messageId);
        return;
    }

    const token = localStorage.getItem("trackitToken");

    if (!token) {
        message.textContent = "Please log in before submitting a report.";
        return;
    }

    const formData = new FormData(form);
    formData.set("status", status);

    message.textContent = "Submitting your report...";

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + token
            },
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent =
                data.message || "Report submission failed.";
            return;
        }

        message.textContent =
            status + " report submitted successfully!";

        form.reset();

    } catch (error) {

        console.error("Report error:", error);

        message.textContent =
            "Unable to connect to the server. Please check your connection.";

    }
}


// Lost Item Form
const lostForm = document.getElementById("lostForm");

if (lostForm) {
    lostForm.addEventListener("submit", function(event) {
        event.preventDefault();
        submitItemReport(lostForm, "Lost");
    });
}


// Found Item Form
const foundForm = document.getElementById("foundForm");

if (foundForm) {
    foundForm.addEventListener("submit", function(event) {
        event.preventDefault();
        submitItemReport(foundForm, "Found");
    });
}
