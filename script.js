const welcome = document.getElementById("welcome");
const letter = document.getElementById("letter");

const openBtn = document.getElementById("openBtn");
const backBtn = document.getElementById("backBtn");

const snow = document.getElementById("snow");

// Open Christmas Letter

openBtn.addEventListener("click", function () {

    welcome.hidden = true;
    letter.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Back to Welcome Page

backBtn.addEventListener("click", function () {

    letter.hidden = true;
    welcome.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Falling Snow Animation

for (let i = 0; i < 50; i++) {

    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");

    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        (Math.random() * 15 + 10) + "px";

    snowflake.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    snowflake.style.animationDelay =
        (Math.random() * 5) + "s";

    snow.appendChild(snowflake);

}