
function scanURL() {

    let url = document.getElementById("url").value.trim();
    let result = document.getElementById("result");

    if (url === "") {

        result.innerHTML = "Please enter a URL";
        result.style.color = "orange";

    }

    else if (url.toLowerCase().startsWith("https://")) {

        result.innerHTML = "HTTPS DETECTED - SECURE CONNECTION";
        result.style.color = "#00ff99";

    }

    else if (url.toLowerCase().startsWith("http://")) {

        result.innerHTML = "HTTP DETECTED - NOT SECURE";
        result.style.color = "red";

    }

    else {

        result.innerHTML = "Invalid URL format";
        result.style.color = "orange";

    }
}


// MATRIX BACKGROUND ANIMATION

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%";

const size = 18;

let drops = [];

function resize() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    drops = Array(Math.floor(canvas.width / size)).fill(1);

}

function draw() {

    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff66";
    ctx.font = size + "px monospace";

    drops.forEach((y, i) => {

        let char = chars[Math.floor(Math.random() * chars.length)];

        ctx.fillText(char, i * size, y * size);

        if (y * size > canvas.height && Math.random() > 0.975) {

            drops[i] = 0;

        }

        drops[i]++;

    });

}

window.addEventListener("resize", resize);

resize();

setInterval(draw, 40);
