const yes = document.getElementById("yesBtn");
const questioncard = document.getElementById("questionCard");
const lettercard = document.getElementById("letterCard");

yes.addEventListener("click", () => {
  questioncard.classList.add("hidden");
  lettercard.classList.remove("hidden");

  new Typed("#typedText", {
    strings: [
      "Fauzia...❤,<br><br>^1000" + // ^1000 adds a 1-second pause
        "I just want you to know that you mean soo much to me.<br><br>" +
        "You bring peace, happiness, and warmth into my life.<br><br>" +
        "Everyday, I'm grateful for you.<br><br>" +
        "I don’t need a special day to love you.<br><br>" +
        "You've changed my life in the most beautiful way.<br><br>" +
        "But today I want to ask you in a special way.<br><br>" +
        "Thank you for being you.<br><br>" +
        "Happy Valentine's Day ❤",
    ],
    typeSpeed: 40,
    showCursor: false,
    loop: false,
    contentType: "html", // This allows the <br> to work
  });
});

function createHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "❤";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heart.style.color = "#ff4d6d";
  heart.style.opacity = Math.random();
  heart.style.transition = "transform 5s linear, opacity 5s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.style.transform = `translateY(-110vh) rotate(${
      Math.random() * 360
    }deg)`;
    heart.style.opacity = "0";
  }, 100);

  setTimeout(() => heart.remove(), 6000);
}

// Start hearts when she clicks YES
yes.addEventListener("click", () => {
  setInterval(createHeart, 300); // New heart every 300ms
});
