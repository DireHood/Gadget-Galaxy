
/*
    Gadget Galaxy
    Website JavaScript
    COP2822 Web Technologies Project
*/

// Contact Form Functionality

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent the form from refreshing the page
        event.preventDefault();

        // Get the visitor's name
        const visitorName = document.getElementById("name").value;

        // Display a confirmation message
        alert("Thank you, " + visitorName +
              "! Your message has been received.");

        // Clear the form
        contactForm.reset();

    });

}

// Highlight the Current Navigation Page

const currentPage = window.location.pathname.split("/").pop() || "index.html";

const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach(function(link) {

    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }

});

// Contact Form Character Counter

const messageBox = document.getElementById("message");
const characterCount = document.getElementById("characterCount");

if (messageBox && characterCount) {

    messageBox.addEventListener("input", function() {

        const currentLength = messageBox.value.length;

        characterCount.textContent = currentLength + " / 500 characters";

    });

}