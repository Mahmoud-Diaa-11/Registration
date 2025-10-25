let outBtn = document.getElementById("outBtn");
let innerContent = document.querySelector(".main-content .content");
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
  innerContent.innerHTML = `<h1 class="main-color">Welcome ${currentUser.name}</h1>`;
}

outBtn.addEventListener("click", function () {
  location.href = "../index.html";
});
