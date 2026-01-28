const btn = document.getElementById("btn");
const startScreen = document.querySelector(".start-screen");
const card = document.querySelector(".card");

btn.onclick = function() {
  startScreen.style.display = "none";
  card.style.display = "flex";

  setTimeout(() => {
    card.classList.add("show");
  }, 50);
};