
"use strict";

// Array containing the banner messages
let messages = [
    "Over a Century of Football",
    "The Birth of a League",
    "Legends of the Gridiron",
    "The Road to the Super Bowl"
];

let animatedText = document.getElementById("animatedText");

let index = 0;

function changeText() {
    animatedText.style.opacity = 0;
     setTimeout(function() {
        index++;
        if (index >= messages.length) {
            index = 0;
        }
        animatedText.textContent = messages[index];
        animatedText.style.opacity = 1;
    }, 600);
}

setInterval(changeText, 4000);
