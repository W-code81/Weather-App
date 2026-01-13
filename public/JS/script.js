// Vanilla Version Preloader and content
// window.addEventListener("load", function () {
//   const preloader = document.getElementById("preloader");
//   const content = document.getElementById("content");

//   this.setTimeout(() => {
//     preloader.style.display = "none"; // Hide loader
//     content.style.display = "block"; // Show your site
//   }, 1000);
// });

// document.getElementById("WeatherForm").addEventListener("submit", (event) => {
//   const cityInput = document.getElementById("cityName");
//   const cityName = cityInput.value.trim();
//   const errorMessage = document.getElementById("form-message");

// clear previous messages
// errorMessage.textContent = "";
// errorMessage.classList.remove("red");

// function flashInput(input) {
//   input.classList.remove("input-error");
// force reflow to restart animation
//   void input.offsetWidth;
//   input.classList.add("input-error");
// }

// Rule 1 : Empty Input
// if (cityName === "") {
//   event.preventDefault();
//   errorMessage.textContent = "City must be filled out";
//   errorMessage.classList.add("red");
//   flashInput(cityInput);
//   cityInput.focus();
//   return;
// }

// Rule 2: Not starting with a capital letter
//   if (!/^[A-Z]/.test(cityName)) {
//     event.preventDefault();
//     errorMessage.textContent = "City must begin with a capital letter.";
//     errorMessage.classList.add("red");
//     flashInput(cityInput);
//     cityInput.focus();
//     return;
//   }
// });

/* Form Validation Requirements
1. if the form is empty it'll send a message saying "City must be filled out" to the empty paragraph and add a class of red from styles and wont send the form 
2. if the city does not start with capital letter it says "City must begin with capital a letter" to the empty paragraph and add a class of red from styles and doesn't send the form*/

// Preloader and content Jquery version
// $(window).load( () => {
//   const preloader = $("#preloader");
//   const content = $("#content");

//   $(this).setTimeout(() => {
//     preloader.css("display", "none");
//     content.css("display", "block");
//   }, 1000);
// });

// FormValidation

// Jquery Version 1
// $("WeatherForm").submit((event) => {
//   const cityInput = $("#cityName");
//   const cityName = cityInput.val().trim();
//   const errorMessage = $("#form-message");

// clear previous messages
// errorMessage.text("");
// errorMessage.removeClass("red");

// $(function flashInput(input) {
//   input.removeClass("input-error");
// force reflow to restart animation
//   void input.offsetWidth;
//   input.addClass("input-error");
// });

// Rule 1 : Empty Input
// if (cityName === "") {
//   event.preventDefault();
//   errorMessage.text("City must be filled out");
//   errorMessage.addClass("red");
//   flashInput(cityInput);
//   cityInput.focus();
//   return;
// }

// Rule 2: Not starting with a capital letter
//   if (!/^[A-Z]/.test(cityName)) {
//     event.preventDefault();
//     errorMessage.text("City must begin with a capital letter.");
//     errorMessage.addClass("red");
//     flashInput(cityInput);
//     cityInput.focus();
//     return;
//   }
// });

// form validation jquery version 2
$(window).on("load", function () {
  $("#preloader").hide();
  $("#content").show();
});

$("#WeatherForm").submit(function (event) {
  const cityName = $("#cityName").val().trim();
  const error = $("#form-message");
  error.text("").removeClass("red");
  $("#cityName").removeClass("input-error");

  if (cityName === "") {
    event.preventDefault();
    error.text("City must be filled out").addClass("red");
    $("#cityName").addClass("input-error").focus();
    return;
  }
  if (!/^[A-Z]/.test(cityName)) {
    event.preventDefault();
    error.text("City must begin with a capital letter").addClass("red");
    $("#cityName").addClass("input-error").focus();
    return;
  }
});
