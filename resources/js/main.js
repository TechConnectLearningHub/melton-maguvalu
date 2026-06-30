document.addEventListener("sectionsLoaded", function () {
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Thank you. Your enquiry has been captured in this prototype. Connect this form to email, Formspree, Google Forms or a CRM before launch.");
      this.reset();
    });
  }

  const search = document.getElementById("businessSearch");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".business-card");
  let activeFilter = "all";

  function applyBusinessFilters() {
    const term = (search?.value || "").toLowerCase().trim();
    cards.forEach(card => {
      const category = card.dataset.category || "";
      const text = card.textContent.toLowerCase();
      const matchesFilter = activeFilter === "all" || category === activeFilter;
      const matchesSearch = !term || text.includes(term);
      card.style.display = matchesFilter && matchesSearch ? "block" : "none";
    });
  }

  if (search) search.addEventListener("input", applyBusinessFilters);
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      applyBusinessFilters();
    });
  });

  const countdown = document.querySelector("[data-countdown]");
  if (countdown) {
    const target = new Date(countdown.dataset.countdown).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) { countdown.textContent = "Event date ready to update"; return; }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      countdown.textContent = `${days} days ${hours} hours to go`;
    };
    tick();
    setInterval(tick, 3600000);
  }
});
