
document.addEventListener("DOMContentLoaded", function () {

  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

});

//モーダル
const orderBtn = document.getElementById("orderBtn");
const modal = document.getElementById("orderModal");
const closeBtn = document.querySelector(".close");

orderBtn.addEventListener("click", () => {
  modal.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
});

window.addEventListener("click", (e) => {
  if(e.target === modal){
    modal.classList.remove("active");
  }
});

