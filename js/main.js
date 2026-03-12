// Wait for the entire HTML page to load before running any JS
// This makes sure all the elements (header, form, etc.) actually exist
document.addEventListener("DOMContentLoaded", function () {


  // ─────────────────────────────────────────────
  // 1. HEADER SCROLL EFFECT
  // ─────────────────────────────────────────────
  // "grab" the header element from the HTML
  const header = document.querySelector("header");

  // window.onscroll = runs this function every time user scrolls
  window.onscroll = function () {
    // window.scrollY = how many pixels the user has scrolled down
    if (window.scrollY > 50) {
      // If scrolled more than 50px, add a CSS class called "scrolled"
      header.classList.add("scrolled");
    } else {
      // If back near the top, remove that class
      header.classList.remove("scrolled");
    }
  };
  // NOTE: You'll add this to CSS → header.scrolled { box-shadow: ... }


  // ─────────────────────────────────────────────
  // 2. CONTACT FORM SUBMISSION
  // ─────────────────────────────────────────────
  // Grab the form element and the success message paragraph
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("form-success");

  // Only run this if the form actually exists on the page
  if (form) {
    // Listen for the "submit" event (when user clicks Send Message)
    form.addEventListener("submit", function (e) {
      // e.preventDefault() stops the page from refreshing (default browser behavior)
      e.preventDefault();

      // Hide the form so it disappears
      form.classList.add("hidden");

      // Show the success message (it has class="hidden" in HTML by default)
      successMsg.classList.remove("hidden");
    });
  }


  // ─────────────────────────────────────────────
  // 3. MOBILE HAMBURGER MENU
  // ─────────────────────────────────────────────
  // Grab the hamburger button and the nav links list
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");

  // Only run if hamburger exists (it only shows on mobile via CSS)
  if (hamburger) {
    hamburger.addEventListener("click", function () {
      // toggle() adds the class if it's missing, removes it if it's there
      // This opens/closes the menu on each click
      navLinks.classList.toggle("open");
    });
  }

});