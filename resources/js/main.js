const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you. We will contact you soon.");
    this.reset();
  });
}

const eventsTrack = document.querySelector(".events-track");

if (eventsTrack) {
  eventsTrack.innerHTML += eventsTrack.innerHTML;
}