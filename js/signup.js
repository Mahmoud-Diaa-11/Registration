let upNameInput = document.getElementById("upNameInput");
let upEmailInput = document.getElementById("upEmailInput");
let upPasswordInput = document.getElementById("upPasswordInput");
let upBtn = document.getElementById("signUp");
let validUp = document.querySelector(".text-success");
let inValidUp = document.querySelector(".text-danger");
let inPage = document.getElementById("inPage");
let upPage = document.getElementById("upPage");
let emailExist = document.getElementById("emailExist");
var registerList;

if (localStorage.getItem("infoContainer") !== null) {
  registerList = JSON.parse(localStorage.getItem("infoContainer"));
} else {
  registerList = [];
}

upBtn.addEventListener("click", function () {
  signUp();
});

inPage.addEventListener("click", function () {
  location.href = "../index.html";
});

function emailCheck() {
  for (let i = 0; i < registerList.length; i++) {
    if (upEmailInput.value === registerList[i].email) {
      return false;
    }
  }
  return true;
}

function signUp() {
  register = {
    name: upNameInput.value,
    email: upEmailInput.value,
    password: upPasswordInput.value,
  };

  if (
    upNameInput.value == "" ||
    upEmailInput.value == "" ||
    upPasswordInput.value == ""
  ) {
    inValidUp.classList.remove("d-none");
    validUp.classList.add("d-none");
    emailExist.classList.add("d-none");
    return;
  }

  if (
    // registerList.length != 0 &&
    signUpValidation(upNameInput) &&
    signUpValidation(upEmailInput) &&
    signUpValidation(upPasswordInput)
  ) {
    if (emailCheck() === false) {
      emailExist.classList.remove("d-none");
      validUp.classList.add("d-none");
      inValidUp.classList.add("d-none");
      return;
    }
    registerList.push(register);
    localStorage.setItem("infoContainer", JSON.stringify(registerList));
    clearInputs();
    emailExist.classList.add("d-none");
  }
}

function clearInputs() {
  upNameInput.value = null;
  upEmailInput.value = null;
  upPasswordInput.value = null;
}

function signUpValidation(element) {
  let text = element.value;
  let id = element.id;

  regex = {
    upNameInput: /^[A-Za-z\u0600-\u06FF]+(?:\s[A-Za-z\u0600-\u06FF]+)*$/,
    upEmailInput: /^\S+@\S+\.\S+$/i,
    upPasswordInput: /^.{3,}$/,
  };

  if (regex[id].test(text)) {
    validUp.classList.remove("d-none");
    inValidUp.classList.add("d-none");
    emailExist.classList.add("d-none");
    return true;
  } else {
    inValidUp.classList.remove("d-none");
    validUp.classList.add("d-none");
    return false;
  }
}
