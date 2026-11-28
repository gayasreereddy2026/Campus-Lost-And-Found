
// TrackIT - Campus Location Reports

const locations = {
    "AB1": {
        image: "images/ab1.jpg",
        description: "Explore lost and found items reported around AB1."
    },
    "AB2": {
        image: "images/ab2.jpg",
        description: "Explore lost and found items reported around AB2."
    },
    "Mess": {
        image: "images/mess.jpg",
        description: "Explore lost and found items reported around the Mess."
    },
    "Classroom": {
        image: "images/classroom.jpg",
        description: "Explore lost and found items reported around Classroom."
    },
    "Sports Club": {
        image: "images/sports-club.jpg",
        description: "Explore lost and found items reported around Sports Club."
    }
};

function normalizeLocation(value) {
    const location = String(value || "")
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, "");

    const locationNames = {
        "ab1": "AB1",
        "ab2": "AB2",
        "mess": "Mess",
        "classroom": "Classroom",
        "sportsclub": "Sports Club"
    };

    return locationNames[location] || "";
}

async function loadLocationPage() {
    const params = new URLSearchParams(window.location.search);
    const place = params.get("place") || "AB1";

    const location = locations[place];

    const title = document.getElementById("locationName");
    const description = document.getElementById("locationDescription");
    const image = document.getElementById("locationImage");
    const reportsContainer = document.getElementById("locationReports");

    if (!location) {
        title.textContent = "Location Not Found";
        reportsContainer.textContent = "Please select a valid campus location.";
        return;
    }

    title.textContent = place;
    description.textContent = location.description;
    image.src = location.image;
    image.alt = place;

    reportsContainer.textContent = "Loading reported items...";

    try {
        const response = await fetch("/api/items", {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Unable to retrieve reports. Status: " + response.status);
        }

        const data = await response.json();

        const allItems = data.items || [];

        const reports = allItems.filter(function(item) {
            return normalizeLocation(item.location) === place;
        });

        reportsContainer.innerHTML = "";

        if (reports.length === 0) {
            const message = document.createElement("p");
            message.className = "empty-reports";
            message.textContent = "No lost or found items have been reported at " + place + " yet.";
            reportsContainer.appendChild(message);
            return;
        }

        reports.forEach(function(item) {
            const card = document.createElement("div");
            card.className = "report-card";

            const heading = document.createElement("h3");
            heading.textContent = item.itemName || "Unnamed Item";

            const type = document.createElement("p");
            type.textContent = "Type: " + (item.status || "Not specified");

            const itemStatus = document.createElement("p");
            itemStatus.textContent = "Item Status: " + (item.itemStatus || "Pending");

            const details = document.createElement("p");
            details.textContent = item.description || "No description available.";

            const locationText = document.createElement("p");
            locationText.textContent = "Location: " + item.location;

            const date = document.createElement("p");
            date.textContent = "Date: " + (
                item.date
                    ? new Date(item.date).toLocaleDateString()
                    : "Not specified"
            );

            card.append(
                heading,
                type,
                itemStatus,
                details,
                locationText,
                date
            );

            if (item.image) {
                const photo = document.createElement("img");
                photo.src = item.image;
                photo.alt = item.itemName || "Reported item";
                photo.style.maxWidth = "180px";
                photo.style.borderRadius = "10px";
                photo.style.marginTop = "10px";
                card.appendChild(photo);
            }

            reportsContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Campus Location Error:", error);
        reportsContainer.textContent =
            "Unable to load items. Please check that the TrackIT server is running.";
    }
}

loadLocationPage();
