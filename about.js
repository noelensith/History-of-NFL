
"use strict";

let timelineEvents = document.querySelectorAll(".timeline article");


function revealTimeline() {
    for (let i = 0; i < timelineEvents.length; i++) {
        let eventPosition = timelineEvents[i].getBoundingClientRect().top;
        let windowHeight = window.innerHeight;

        if (eventPosition < windowHeight - 50) {
            timelineEvents[i].classList.add("visible");
        }
    }
}

window.addEventListener("scroll", revealTimeline);

revealTimeline();
