
// TrackIT - My Reports

const reportsContainer = document.getElementById("myReportsList");
const filterButtons = document.querySelectorAll(".report-filter");

let allReports = [];
let selectedFilter = "All";

// Load reports belonging to the logged-in user
async function loadMyReports() {
    const token = localStorage.getItem("trackitToken");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    if (!reportsContainer) {
        console.error("My Reports container not found.");
        return;
    }

    reportsContainer.textContent = "Loading your reports...";

    try {
        const response = await fetch("/api/items/my-reports", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token,
                "Accept": "application/json"
            }
        });

        const data = await response.json();

        if (response.status === 401) {
            localStorage.removeItem("trackitToken");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            reportsContainer.textContent =
                data.message || "Unable to load your reports.";
            return;
        }

        allReports = data.items || [];
        displayReports();

    } catch (error) {
        console.error("My Reports Error:", error);

        reportsContainer.textContent =
            "Could not connect to the server. Please make sure TrackIT is running at http://localhost:5000.";
    }
}

// Display reports and apply filters
function displayReports() {
    if (!reportsContainer) return;

    reportsContainer.innerHTML = "";

    const filteredReports = allReports.filter(function(report) {
        return selectedFilter === "All" ||
            report.status === selectedFilter;
    });

    if (filteredReports.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-reports";
        message.textContent = allReports.length === 0
            ? "You have not submitted any reports yet."
            : "No reports found for this filter.";

        reportsContainer.appendChild(message);
        return;
    }

    filteredReports.forEach(function(report) {
        const card = document.createElement("div");
        card.className = "report-card";

        const heading = document.createElement("h3");
        heading.textContent = report.itemName || "Unnamed Item";

        const type = document.createElement("p");
        type.textContent = "Type: " + (report.status || "Not specified");

        const status = document.createElement("p");
        status.textContent =
            "Item Status: " + (report.itemStatus || "Pending");

        const description = document.createElement("p");
        description.textContent =
            report.description || "No description available.";

        const location = document.createElement("p");
        location.textContent =
            "Location: " + (report.location || "Not specified");

        const date = document.createElement("p");
        date.textContent = "Date: " +
            (report.date
                ? new Date(report.date).toLocaleDateString()
                : "Not specified");

        card.append(
            heading,
            type,
            status,
            description,
            location,
            date
        );

        if (report.image) {
            const photo = document.createElement("img");
            photo.src = report.image;
            photo.alt = report.itemName || "Reported item";
            photo.style.maxWidth = "180px";
            photo.style.borderRadius = "10px";
            card.appendChild(photo);
        }

        reportsContainer.appendChild(card);
    });
}

// Filter buttons
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedFilter = button.dataset.filter || "All";

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayReports();
    });
});

// Start loading reports
loadMyReports();
