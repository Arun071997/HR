document.addEventListener("DOMContentLoaded", () => {

  // ❤️ Partner Name
  const partnerName = "Mosakutty";

  // 💬 Typed Messages
const hrName = "Lata";
const messages = [
  `Good Morning ${hrName} 🌸`,
  "I hope you are doing well.",
  "I kindly request your support and approval.",
  "Please consider accepting my request.",
  "Thank you for your time and understanding 🙏"
];


  const typedText = document.getElementById("typedText");
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");

  // ⌨️ Typing Animation
  let lineIndex = 0;
  let charIndex = 0;

  function typeLine() {
    if (charIndex < messages[lineIndex].length) {
      typedText.innerHTML += messages[lineIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeLine, 30);
    } else {
      typedText.innerHTML += "<br>";
      charIndex = 0;
      lineIndex++;
      if (lineIndex < messages.length) {
        setTimeout(typeLine, 200);
      }
    }
  }

  typeLine();

  // 🏃‍♂️ No Button Escape (SAFE AREA)

noBtn.addEventListener("mouseover", () => {
  noBtn.style.opacity = "0.5";
});


  // 🎉 Yes Button Confetti
  yesBtn.addEventListener("click", () => {
    confetti({
      particleCount: 180,
      spread: 70,
      origin: { y: 0.6 }
    });

    typedText.innerHTML = "Thank you very much, Madam 🙏<br>Your approval means a lot.";
    yesBtn.textContent = "I Love You ❤️";
    yesBtn.disabled = true;
    noBtn.style.display = "none";
  });

});
