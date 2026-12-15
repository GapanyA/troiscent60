const navCat = document.querySelector("#navcat");
const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
const cross = document.querySelector("#cross");
const secondMenu = document.querySelector("#secondmenu");
const chevronDown = document.querySelector("#chevrondown");
const chevronUp = document.querySelector("#chevronup");
const mobileLinks = document.querySelector(".mobilelinks");

menu.addEventListener("click", () => {
  console.log("Menu clicked");
  nav.classList.remove("hidden");
  menu.classList.add("hidden");
  cross.classList.remove("hidden");
  if (window.innerWidth < 1080) {
    secondMenu.classList.remove("hidden");
    mobileLinks.classList.remove("hidden");
  }
});

cross.addEventListener("click", () => {
  nav.classList.add("hidden");
  menu.classList.remove("hidden");
  cross.classList.add("hidden");
  secondMenu.classList.add("hidden");
  chevronDown.classList.remove("hidden");
  chevronUp.classList.add("hidden");
  if (window.innerWidth < 1080) {
    secondMenu.classList.add("hidden");
    mobileLinks.classList.add("hidden");
  }
});

navCat.addEventListener("click", () => {
  secondMenu.classList.toggle("hidden");
  chevronDown.classList.toggle("hidden");
  chevronUp.classList.toggle("hidden");
});
