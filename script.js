const button = document.getElementById("contactBtn");

button.addEventListener("click", function () {
  // Opens the default email client
  // The "subject" parameter automatically pre-fills the email subject line
  window.location.href =
    "mailto: guneydalidaa@icloud.com?subject=Hello Dalida, I want to work with you!";
});
