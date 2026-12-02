
"use strict";

let canvas = document.getElementById("footballCanvas");
let ctx = canvas.getContext("2d");

let throwButton = document.getElementById("throwButton");
let resetButton = document.getElementById("resetButton");
let ballX = 100;
let ballY = 300;
let rotation = 0;
let progress = 0;

let animationFrame;

function drawField() {

    ctx.fillStyle = "#276B38";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let x = 0; x < canvas.width; x += 80) {

        if (x % 160 === 0) {
            ctx.fillStyle = "#2F7841";
        } else {
            ctx.fillStyle = "#276B38";
        }

        ctx.fillRect(x, 0, 80, canvas.height);
    }

    ctx.fillStyle = "#013369";
    ctx.fillRect(0, 0, 60, canvas.height);

    ctx.fillStyle = "#D50A0A";
    ctx.fillRect(740, 0, 60, canvas.height);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 2;

    for (let x = 80; x < canvas.width; x += 80) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    ctx.fillStyle = "white";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";

    for (let i = 1; i <= 9; i++) {

        let yardNumber = Math.min(i, 10 - i) * 10;

        ctx.fillText(yardNumber, i * 80, 35);
        ctx.fillText(yardNumber, i * 80, 380);
    }

    for (let x = 80; x < 740; x += 16) {

        ctx.fillRect(x, 143, 2, 10);
        ctx.fillRect(x, 247, 2, 10);
    }

    ctx.save();
    ctx.translate(30, 200);
    ctx.rotate(-Math.PI / 2);
    ctx.font = "bold 24px Arial";
    ctx.fillText("NFL HISTORY", 0, 8);
    ctx.restore();

    ctx.save();
    ctx.translate(770, 200);
    ctx.rotate(Math.PI / 2);
    ctx.font = "bold 24px Arial";
    ctx.fillText("TOUCHDOWN", 0, 8);
    ctx.restore();
}

function drawFootball() {
    ctx.save();

    ctx.translate(ballX, ballY);
    ctx.rotate(rotation);

    ctx.fillStyle = "#8B4513";
    ctx.beginPath();
    ctx.ellipse(0, 0, 27, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#50270D";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.lineTo(12, 0);
    ctx.stroke();

    for (let i = -9; i <= 9; i += 6) {

        ctx.beginPath();
        ctx.moveTo(i, -5);
        ctx.lineTo(i, 5);
        ctx.stroke();
    }

    ctx.restore();
}

function animateFootball() {
    progress += 0.012;

    if (progress > 1) {
        progress = 1;
    }

    ballX = 100 + 600 * progress;

    ballY = 300 - 800 * progress * (1 - progress);

    rotation += 0.15;

    drawField();
    drawFootball();

    if (progress < 1) {

        animationFrame = requestAnimationFrame(animateFootball);

    } else {

        ctx.fillStyle = "white";
        ctx.font = "bold 32px Arial";
        ctx.textAlign = "center";
        ctx.fillText("PASS COMPLETE!", 400, 100);
    }
}

function throwFootball() {
    cancelAnimationFrame(animationFrame);

    progress = 0;
    rotation = 0;
    animateFootball();
}

function resetFootball() {
    cancelAnimationFrame(animationFrame);

    ballX = 100;
    ballY = 300;
    rotation = 0;
    progress = 0;
    drawField();
    drawFootball();
}


throwButton.addEventListener("click", throwFootball);
resetButton.addEventListener("click", resetFootball);


drawField();
drawFootball();
