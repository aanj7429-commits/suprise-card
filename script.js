
const surpriseBtn = document.getElementById("surpriseBtn");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");
const message = document.getElementById("message");

const surpriseText = "You are truly special ✨";

surpriseBtn.addEventListener("click", () => {

    popup.classList.add("show");

    message.textContent = "";

    let i = 0;

    function typeMessage() {

        if (i < surpriseText.length) {

            message.textContent += surpriseText.charAt(i);

            i++;

            setTimeout(typeMessage, 70);
        }
    }

    typeMessage();

    createHearts();
});

closeBtn.addEventListener("click", () => {

    popup.classList.remove("show");
});

popup.addEventListener("click", (event) => {

    if (event.target === popup) {

        popup.classList.remove("show");
    }
});


/* Floating Hearts */

function createHearts() {

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "-30px";
        heart.style.fontSize =
            Math.random() * 15 + 15 + "px";

        heart.style.zIndex = "50";

        heart.style.transition =
            "transform 3s ease, opacity 3s ease";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.style.transform =
                `translateY(-${window.innerHeight + 100}px)`;

            heart.style.opacity = "0";

        }, 100);

        setTimeout(() => {

            heart.remove();

        }, 3200);
    }
}