let is24HourFormat = true;

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let displayHours = hours;

    if (!is24HourFormat) {
        displayHours = hours % 12 || 12;
    }

    displayHours = displayHours < 10 ? "0" + displayHours : displayHours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("hours").textContent = displayHours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    document.getElementById("date").textContent = `${day}/${month}/${year}`;
}

document.getElementById("toggleFormat").addEventListener("click", () => {
    is24HourFormat = !is24HourFormat;
});

document.getElementById("toggleTheme").addEventListener("click", () => {
    document.body.classList.toggle("light");
});

setInterval(updateClock, 1000);
updateClock();
