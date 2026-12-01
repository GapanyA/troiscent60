const navCat = document.querySelector("#navcat");
const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
const cross = document.querySelector("#cross");
const secondMenu = document.querySelector("#secondmenu");
const chevronDown = document.querySelector("#chevrondown");
const chevronUp = document.querySelector("#chevronup");

menu.addEventListener("click", () => {
  nav.classList.remove("hidden");
  menu.classList.add("hidden");
  cross.classList.remove("hidden");
});

cross.addEventListener("click", () => {
  nav.classList.add("hidden");
  menu.classList.remove("hidden");
  cross.classList.add("hidden");
});

navCat.addEventListener("click", () => {
  secondMenu.classList.toggle("hidden");
  chevronDown.classList.toggle("hidden");
  chevronUp.classList.toggle("hidden");
});
