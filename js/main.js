// TrackIT - Homepage JavaScript

const itemSearch = document.getElementById("itemSearch");
const statusFilter = document.getElementById("statusFilter");
const locationFilter = document.getElementById("locationFilter");
const clearSearch = document.getElementById("clearSearch");
const searchMessage = document.getElementById("searchMessage");

let databaseItems = [];

async function loadHomepageItems() {
    const container = document.querySelector(".items-grid");

    if (!container) return;

    try {
        const response = await fetch("/api/items");
        const data = await response.json();

        if (!response.ok) {
            searchMessage.textContent = "Unable to load items.";
            return;
        }

        databaseItems = data.items || [];
        displayHomepageItems();

    } catch (error) {
        console.error("Homepage error:", error);
        searchMessage.textContent = "Could not connect to the server.";
    }
}

function displayHomepageItems() {
    const container = document.querySelector(".items-grid");
    if (!container) return;

    container.innerHTML = "";

    const searchText = itemSearch.value.toLowerCase();
    const selectedStatus = statusFilter.value;
    const selectedLocation = locationFilter.value;

    const filteredItems = databaseItems.filter(function(item) {
        const matchesSearch =
            item.itemName.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText);

        const matchesStatus =
            !selectedStatus || item.status === selectedStatus;

        const matchesLocation =
            !selectedLocation || item.location === selectedLocation;

        return matchesSearch && matchesStatus && matchesLocation;
    });

    if (filteredItems.length === 0) {
        searchMessage.textContent = "No matching items found.";
        return;
    }

    searchMessage.textContent = filteredItems.length + " item(s) found.";

    filteredItems.forEach(function(item) {
        const card = document.createElement("div");
        card.className = "item-card";

        const heading = document.createElement("h3");
        heading.textContent = item.itemName;

        const type = document.createElement("p");
        type.textContent = item.status;

        const description = document.createElement("p");
        description.textContent = item.description;

        const location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        card.append(heading, type, description, location);
        container.appendChild(card);
    });
}

if (itemSearch) {
    itemSearch.addEventListener("input", displayHomepageItems);
}

if (statusFilter) {
    statusFilter.addEventListener("change", displayHomepageItems);
}

if (locationFilter) {
    locationFilter.addEventListener("change", displayHomepageItems);
}

if (clearSearch) {
    clearSearch.addEventListener("click", function() {
        itemSearch.value = "";
        statusFilter.value = "";
        locationFilter.value = "";
        displayHomepageItems();
    });
}

loadHomepageItems();