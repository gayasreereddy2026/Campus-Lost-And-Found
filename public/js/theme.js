// TrackIT Theme Switch

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("trackitTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

if (themeToggle) {
    themeToggle.innerHTML =
        document.body.classList.contains("light-theme")
            ? "&#9790;"
            : "&#9788;";

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-theme");

        const currentTheme =
            document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

        localStorage.setItem("trackitTheme", currentTheme);

        themeToggle.innerHTML =
            currentTheme === "light" ? "&#9790;" : "&#9788;";
    });
}