const scene = document.getElementById("scene");
const subText = document.getElementById("subText");
const phrases = [
  "Мяу! Самый лучший котик 💖",
  "Обнимашки отправлены 🤗",
  "Ты у меня самый любимый ✨",
  "Ещё одно сердечко для тебя ❤️"
];
let index = 0;

scene.addEventListener("click", (e) => {
  subText.textContent = phrases[index % phrases.length];
  index++;

  const icons = ["💖", "💕", "✨", "🐾"];
  for (let i = 0; i < 6; i++) {
    const el = document.createElement("div");
    el.className = "sparkle";
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = (e.clientX || window.innerWidth / 2) + "px";
    el.style.top = (e.clientY || window.innerHeight / 2) + "px";
    el.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
});