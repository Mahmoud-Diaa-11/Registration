let inEmailInput = document.getElementById("inEmailInput");
let inPasswordInput = document.getElementById("inPasswordInput");
let inBtn = document.getElementById("signIn");
let inPage = document.getElementById("inPage");
let upPage = document.getElementById("upPage");
let required = document.querySelector(".required");
let incorrect = document.querySelector(".incorrect");
registerList = [];

if (localStorage.getItem("infoContainer") !== null) {
  registerList = JSON.parse(localStorage.getItem("infoContainer"));
}
upPage.addEventListener("click", function () {
  location.href = "./pages/signup.html";
});

inBtn.addEventListener("click", function () {
  signIn();
});

function signIn() {
  for (let i = 0; i < registerList.length; i++) {
    if (
      inEmailInput.value.toLowerCase() ===
        registerList[i].email.toLowerCase() &&
      inPasswordInput.value.toLowerCase() ===
        registerList[i].password.toLowerCase()
    ) {
      localStorage.setItem("currentUser", JSON.stringify(registerList[i]));
      location.href = "./pages/welcome.html";
      clearInputs();
    } else if (inEmailInput.value === "" || inPasswordInput.value === "") {
      required.classList.remove("d-none");
      incorrect.classList.add("d-none");
    } else {
      incorrect.classList.remove("d-none");
      required.classList.add("d-none");
    }
  }
}

function clearInputs() {
  inEmailInput.value = null;
  inPasswordInput.value = null;
}
