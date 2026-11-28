// TrackIT - Dashboard JavaScript

async function loadDashboard() {
    const token = localStorage.getItem("trackitToken");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    const userName = localStorage.getItem("trackitUserName");
    const heading = document.querySelector(".dashboard-welcome h1");

    if (heading && userName) {
        heading.textContent = "Welcome, " + userName + "!";
    }

    try {
        const response = await fetch("/api/items/my-reports", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(data.message);
            return;
        }

        const reports = data.items || [];

        let lostCount = 0;
        let foundCount = 0;
        let returnedCount = 0;

        reports.forEach(function(report) {
            if (report.status === "Lost") lostCount++;
            if (report.status === "Found") foundCount++;
            if (report.itemStatus === "Returned") returnedCount++;
        });

        const statCards = document.querySelectorAll(".dashboard-stat-card");

        if (statCards.length >= 3) {
            statCards[0].querySelector("h2").textContent = lostCount;
            statCards[1].querySelector("h2").textContent = foundCount;
            statCards[2].querySelector("h2").textContent = returnedCount;
        }

    } catch (error) {
        console.error("Dashboard error:", error);
    }
}

loadDashboard();