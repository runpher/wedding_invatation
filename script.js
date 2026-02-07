const openBtn = document.getElementById("openBtn");
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

/* 🎵 Open Invitation */
openBtn.addEventListener("click", () => {
  intro.style.opacity = "0";
  setTimeout(() => {
    intro.style.display = "none";
    invitation.classList.remove("hidden");
    music.play();
  }, 1000);
});

/* 🎵 Music Toggle */
musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "🔊";
  } else {
    music.pause();
    musicBtn.textContent = "🔈";
  }
});

/* ✨ Scroll Reveal */
const revealItems = document.querySelectorAll(".parent-box");

window.addEventListener("scroll", () => {
  revealItems.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      item.classList.add("show");
    }
  });
});
const weddingDate = new Date("December 07, 2026 18:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = weddingDate - now;

  document.getElementById("days").innerText =
    Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("hours").innerText =
    Math.floor((diff / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").innerText =
    Math.floor((diff / (1000 * 60)) % 60);
  document.getElementById("seconds").innerText =
    Math.floor((diff / 1000) % 60);
}, 1000);

const rsvpForm = document.getElementById("rsvpForm");
const wishList = document.getElementById("wishList");

rsvpForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const wish = document.getElementById("guestWish").value.trim();
  const status = document.getElementById("guestStatus").value;

  if (!name) return;

  const wishItem = document.createElement("div");
  wishItem.className = "wish-item";

  wishItem.innerHTML = `
    <h4>${name} <span style="opacity:0.7;font-size:13px;">(${status})</span></h4>
    <p>${wish || "💐 សូមជូនពរឲ្យមានសុភមង្គលជានិច្ច 💍"}</p>
  `;

  wishList.prepend(wishItem);

  rsvpForm.reset();
});
