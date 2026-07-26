function showWelcomeMessage() {
  var welcomeBox = document.getElementById("welcomeMsg");
  if (welcomeBox) {
    var userName = prompt("Welcome to Greenfield Library! What is your name?");
    if (userName === null || userName.trim() === "") {
      userName = "Guest";
    }
    welcomeBox.innerHTML = "Hello, " + userName + "! We're glad you're here.";
  }
}

function toggleAbout() {
  var extraText = document.getElementById("aboutExtra");
  var btn = document.getElementById("aboutBtn");
  extraText.classList.toggle("hidden");
  if (extraText.classList.contains("hidden")) {
    btn.innerHTML = "Read More";
  } else {
    btn.innerHTML = "Read Less";
  }
}

function highlightAvailable() {
  var cells = document.getElementsByClassName("available");
  var btn = document.getElementById("highlightBtn");
  for (var i = 0; i < cells.length; i++) {
    cells[i].classList.toggle("highlight");
  }
  if (btn.innerHTML === "Highlight Available Books") {
    btn.innerHTML = "Remove Highlight";
  } else {
    btn.innerHTML = "Highlight Available Books";
  }
}

function validateForm() {
  var fullname = document.getElementById("fullname").value;
  var dob = document.getElementById("dob").value;
  var idNumber = document.getElementById("id_number").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var memberType = document.getElementById("member_type").value;
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  var confirmPassword = document.getElementById("confirm_password").value;
  var terms = document.getElementById("terms").checked;
  var ageConfirm = document.getElementById("age_confirm").checked;
  var errorBox = document.getElementById("formError");

  var genderRadios = document.getElementsByName("gender");
  var genderChosen = false;
  for (var i = 0; i < genderRadios.length; i++) {
    if (genderRadios[i].checked) {
      genderChosen = true;
    }
  }

  if (fullname.trim() === "" || dob === "" || idNumber.trim() === "" || email.trim() === "" || phone.trim() === "" || memberType === "" || username.trim() === "" || password === "" || confirmPassword === "") {
    errorBox.innerHTML = "Please fill in all required fields marked with *.";
    return false;
  }

  if (genderChosen === false) {
    errorBox.innerHTML = "Please select a gender option.";
    return false;
  }

  if (password !== confirmPassword) {
    errorBox.innerHTML = "Passwords do not match.";
    return false;
  }

  if (terms === false || ageConfirm === false) {
    errorBox.innerHTML = "Please accept both agreement checkboxes.";
    return false;
  }

  errorBox.innerHTML = "";
  alert("Thank you " + fullname + "! Your registration was submitted.");
  return true;
}

showWelcomeMessage();
