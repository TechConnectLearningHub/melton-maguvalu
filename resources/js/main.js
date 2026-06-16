document.addEventListener("sectionsLoaded", function () {
  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Thank you. We will contact you soon.");
      this.reset();
    });
  }

  const eventsTrack = document.querySelector(".events-track");

  if (eventsTrack && !eventsTrack.dataset.cloned) {
    eventsTrack.innerHTML += eventsTrack.innerHTML;
    eventsTrack.dataset.cloned = "true";
  }
});