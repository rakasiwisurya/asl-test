const menuBtn = document.getElementById("menu");
const drawer = document.getElementById("drawer");

menuBtn.addEventListener("click", () => {
  drawer.classList.toggle("active");
});
