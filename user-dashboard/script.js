let aliceAvailable = true;
let bobAvailable = false;

const aliceToggle = document.getElementById("aliceToggle");
const aliceStatus = document.getElementById("aliceStatus");

const bobToggle = document.getElementById("bobToggle");
const bobStatus = document.getElementById("bobStatus");

aliceToggle.addEventListener("change", function () {
    aliceAvailable = aliceToggle.checked;

    if (aliceAvailable) {
        aliceStatus.textContent = "🟢 Available";
    } else {
        aliceStatus.textContent = "🔴 Not Available";
    }
});

bobToggle.addEventListener("change", function () {
    bobAvailable = bobToggle.checked;

    if (bobAvailable) {
        bobStatus.textContent = "🟢 Available";
    } else {
        bobStatus.textContent = "🔴 Not Available";
    }
});