function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }

  setInterval(createHeart, 500);


let noClickCount = 0;

function handleyesclick() {
//   alert("Yayyy! 💖 You just made me the happiest person ever! 🥰❤️");
//   document.querySelector("h2").innerText = "I knew you'd say YES 💌";
//   document.body.style.backgroundColor = "#ffe6f2";
window.location.href="yes.html";

}

function handlenoclick() {
  const yesButton = document.querySelector("button[onclick='handleyesclick()']");
  const h2 = document.querySelector("h2");

  // Messages to show each time "No" is clicked
  const messages = [
    "Please 🥺",
    "Don't say no 😢",
    "Think again... 💔",
    "You're breaking my heart 💘",
    "Give me a chance 😭",
    "Come on, pookiee ❤️",
    "Say yes, I’ll love you forever 💞"
  ];

  // Change the text
  h2.innerText = messages[noClickCount % messages.length];

  // Increase size of Yes button
  let currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = (currentSize + 50) + "px";
  yesButton.style.padding = "15px 30px";

  noClickCount++;
}
