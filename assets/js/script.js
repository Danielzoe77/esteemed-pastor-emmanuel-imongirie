// ================================
// BIRTHDAY INVITATION SCRIPT
// ================================

document.addEventListener("DOMContentLoaded", function () {

    // ================================
    // OPEN INVITATION
    // ================================

    const opening = document.getElementById("opening");

    window.openInvitation = function () {
        if (opening) {
            opening.classList.add("hide");
        }

        document.body.style.overflow = "auto";
    };


    // ================================
    // COUNTDOWN
    // 7 NOVEMBER 2026 — 5:00 PM
    // ================================

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");


    // Make sure the countdown elements exist
    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {
        console.error("Countdown elements could not be found.");
        return;
    }


    // November is month 10 in JavaScript
    // because January = 0
    const birthdayDate = new Date(
        2026,
        10,
        7,
        17,
        0,
        0
    );


    function updateCountdown() {

        const now = new Date();

        const difference = birthdayDate.getTime() - now.getTime();


        // If the birthday has arrived
        if (difference <= 0) {

            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            return;
        }


        // Calculate days
        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );


        // Calculate hours
        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );


        // Calculate minutes
        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );


        // Calculate seconds
        const seconds = Math.floor(
            (difference / 1000) % 60
        );


        // Display values
        daysElement.textContent =
            String(days).padStart(2, "0");

        hoursElement.textContent =
            String(hours).padStart(2, "0");

        minutesElement.textContent =
            String(minutes).padStart(2, "0");

        secondsElement.textContent =
            String(seconds).padStart(2, "0");
    }


    // Run immediately
    updateCountdown();


    // Update every second
    setInterval(updateCountdown, 1000);


    // ================================
    // PREVENT SCROLL BEFORE OPENING
    // ================================

    document.body.style.overflow = "hidden";

});