// TrackIT - Admin Dashboard

async function loadAdminDashboard() {
    const token = localStorage.getItem("trackitToken");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch("/api/admin/stats", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Admin access required.");
            return;
        }

        document.getElementById("totalReports").textContent =
            data.stats.totalReports;

        document.getElementById("lostReports").textContent =
            data.stats.lostReports;

        document.getElementById("foundReports").textContent =
            data.stats.foundReports;

    } catch (error) {
        console.error("Admin dashboard error:", error);
        alert("Unable to connect to the server.");
    }
}

loadAdminDashboard();