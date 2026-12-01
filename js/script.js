/* =========================================================
   Bennett Events - Minimal JavaScript
   ========================================================= */

const STORAGE_KEY = "bu_campus_event_registrations";

const EVENTS = [
  {
    id: "coding-sprint-2026",
    title: "Bennett Coding & Problem Solving Sprint",
    category: "Technical",
    date: "14 Dec 2026",
    time: "10:00 AM - 4:00 PM",
    venue: "A-Block Academic Building, Lab 204",
    organizer: "School of CSET Coding Club",
    seats: "80 Seats",
    image: "assets/images/campus-block.jpg",
    summary: "Competitive coding and algorithm challenge for B.Tech CSE students."
  },
  {
    id: "web-dev-workshop",
    title: "HTML5, CSS3 & JavaScript Web Workshop",
    category: "Workshop",
    date: "18 Dec 2026",
    time: "2:00 PM - 5:00 PM",
    venue: "Orientation & Lecture Hall, Block B",
    organizer: "Department of CSE",
    seats: "120 Seats",
    image: "assets/images/orientation-hall.jpg",
    summary: "Hands-on session on responsive layouts, validation, and browser storage."
  },
  {
    id: "bluemoon-cultural-eve",
    title: "Bluemoon Student Cultural Evening",
    category: "Cultural",
    date: "22 Dec 2026",
    time: "6:00 PM - 9:30 PM",
    venue: "Central Campus Open Courtyard",
    organizer: "Bennett Cultural Committee",
    seats: "350 Seats",
    image: "assets/images/bluemoon-fest.jpg",
    summary: "Live student bands, dance showcases, and campus club performances."
  },
  {
    id: "applied-optics-lab-tour",
    title: "Applied Photonics & Hardware Lab Demo",
    category: "Workshop",
    date: "26 Dec 2026",
    time: "11:00 AM - 1:30 PM",
    venue: "Engineering Research Labs",
    organizer: "School of Engineering & Applied Sciences",
    seats: "40 Seats",
    image: "assets/images/campus-labs.jpg",
    summary: "Live demonstration of laser optics benches and embedded hardware setups."
  },
  {
    id: "tech-career-seminar",
    title: "Industry Readiness & Full-Stack Seminar",
    category: "Seminar",
    date: "04 Jan 2027",
    time: "3:00 PM - 4:45 PM",
    venue: "Academic Block Auditorium",
    organizer: "Career & Placement Cell",
    seats: "200 Seats",
    image: "assets/images/campus-cover.jpg",
    summary: "Talk on building web portfolios, Git workflows, and technical interviews."
  },
  {
    id: "campus-orientation-walk",
    title: "New Club & Innovation Fair",
    category: "Cultural",
    date: "08 Jan 2027",
    time: "10:30 AM - 3:30 PM",
    venue: "Bennett University Main Gate Plaza",
    organizer: "Student Council & Clubs",
    seats: "Open Entry",
    image: "assets/images/campus-building.jpg",
    summary: "Meet Bennett University technical societies, robotics teams, and arts clubs."
  }
];

const CAMPUS_SLIDES = [
  { image: "assets/images/campus-block.jpg", title: "A-Block Academic Building" },
  { image: "assets/images/orientation-hall.jpg", title: "Orientation & Lecture Hall" },
  { image: "assets/images/bluemoon-fest.jpg", title: "Bluemoon Cultural Ground" },
  { image: "assets/images/campus-building.jpg", title: "Bennett University Main Gate" }
];

function getSavedRegistrations() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  /* Mobile Nav */
  const toggleBtn = document.getElementById("navToggle");
  const navMenu = document.getElementById("siteNav");
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(open));
    });
  }

  /* Home Campus Photo Slider */
  const sliderImg = document.getElementById("sliderImage");
  const sliderTitle = document.getElementById("sliderTitle");
  if (sliderImg && sliderTitle) {
    let idx = 0;
    const updateSlide = (step) => {
      idx = (idx + step + CAMPUS_SLIDES.length) % CAMPUS_SLIDES.length;
      sliderImg.src = CAMPUS_SLIDES[idx].image;
      sliderImg.alt = `${CAMPUS_SLIDES[idx].title} - Bennett University`;
      sliderTitle.textContent = CAMPUS_SLIDES[idx].title;
    };
    document.getElementById("sliderPrev")?.addEventListener("click", () => updateSlide(-1));
    document.getElementById("sliderNext")?.addEventListener("click", () => updateSlide(1));
  }

  /* Event Grid & Filtering (Home + Events Page) */
  const grid = document.getElementById("eventsGrid");
  if (grid) {
    const searchInput = document.getElementById("eventSearch");
    const tabs = document.querySelectorAll(".filter-tab");
    const countLabel = document.getElementById("resultsCount");
    let category = "All";

    const render = () => {
      const query = (searchInput?.value || "").trim().toLowerCase();
      const list = EVENTS.filter((ev) => {
        const catMatch = category === "All" || ev.category === category;
        const textMatch =
          !query ||
          ev.title.toLowerCase().includes(query) ||
          ev.summary.toLowerCase().includes(query) ||
          ev.venue.toLowerCase().includes(query);
        return catMatch && textMatch;
      });

      if (countLabel) countLabel.textContent = `${list.length} of ${EVENTS.length} events`;

      grid.innerHTML = list.length
        ? list
            .map(
              (ev) => `
          <article class="event-card">
            <img class="event-image" src="${ev.image}" alt="${ev.title}" loading="lazy">
            <div class="event-body">
              <div class="event-meta-top">${ev.category} &middot; ${ev.date}</div>
              <h3 class="event-title">${ev.title}</h3>
              <p class="event-meta">${ev.venue}</p>
              <p class="event-summary">${ev.summary}</p>
              <div class="event-actions">
                <button type="button" class="btn btn-secondary btn-small js-view-details" data-id="${ev.id}">Details</button>
                <a class="btn btn-primary btn-small" href="registration.html?event=${encodeURIComponent(ev.id)}">Register</a>
              </div>
            </div>
          </article>`
            )
            .join("")
        : `<div class="empty-state">No matching Bennett University events found.</div>`;
    };

    searchInput?.addEventListener("input", render);
    tabs.forEach((tab) =>
      tab.addEventListener("click", () => {
        category = tab.dataset.category;
        tabs.forEach((t) => t.classList.toggle("active", t === tab));
        render();
      })
    );
    render();
  }

  /* Event Details Modal */
  const modal = document.getElementById("eventModal");
  if (modal) {
    const closeModal = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };
    document.getElementById("modalClose")?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-view-details");
      if (!btn) return;
      const ev = EVENTS.find((item) => item.id === btn.dataset.id);
      if (!ev) return;
      document.getElementById("modalImage").src = ev.image;
      document.getElementById("modalImage").alt = ev.title;
      document.getElementById("modalCategory").textContent = ev.category;
      document.getElementById("modalTitle").textContent = ev.title;
      document.getElementById("modalDate").textContent = `${ev.date} (${ev.time})`;
      document.getElementById("modalVenue").textContent = ev.venue;
      document.getElementById("modalOrganizer").textContent = ev.organizer;
      document.getElementById("modalSeats").textContent = ev.seats;
      document.getElementById("modalDescription").textContent = ev.summary;
      document.getElementById("modalRegisterLink").href = `registration.html?event=${encodeURIComponent(ev.id)}`;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  }

  /* Registration Form & LocalStorage */
  const regForm = document.getElementById("registrationForm");
  if (regForm) {
    regForm.setAttribute("novalidate", "true");
    const eventSelect = document.getElementById("eventSelect");
    const savedListEl = document.getElementById("savedRegistrationsList");
    const clearBtn = document.getElementById("clearRegistrations");
    const statusBanner = document.getElementById("formStatus");

    eventSelect.innerHTML =
      '<option value="">-- Choose an Event --</option>' +
      EVENTS.map((ev) => `<option value="${ev.id}">${ev.title} (${ev.date})</option>`).join("");

    const preselected = new URLSearchParams(window.location.search).get("event");
    if (preselected && EVENTS.some((ev) => ev.id === preselected)) {
      eventSelect.value = preselected;
    }

    const renderSaved = () => {
      const records = getSavedRegistrations();
      if (clearBtn) clearBtn.style.display = records.length ? "inline-block" : "none";
      savedListEl.innerHTML = records.length
        ? records
            .map(
              (r) => `
          <li class="saved-item">
            <div>
              <h3>${r.eventTitle}</h3>
              <p><strong>${r.fullName}</strong> (${r.enrollmentNo}) &middot; ${r.program}</p>
              <p>${r.email} &middot; ${r.mode}</p>
            </div>
            <button type="button" class="btn btn-secondary btn-small js-remove-reg" data-id="${r.id}">Remove</button>
          </li>`
            )
            .join("")
        : '<li class="empty-state">No registrations saved in this browser yet.</li>';
    };

    savedListEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-remove-reg");
      if (!btn) return;
      const updated = getSavedRegistrations().filter((item) => item.id !== btn.dataset.id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      renderSaved();
    });

    clearBtn?.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      renderSaved();
    });

    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = [
        { el: document.getElementById("fullName"), err: "fullNameError", ok: (v) => v.length >= 3, msg: "Enter your full name." },
        { el: document.getElementById("enrollmentNo"), err: "enrollmentError", ok: (v) => v.length >= 4, msg: "Enter your enrollment number." },
        { el: document.getElementById("email"), err: "emailError", ok: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: "Enter a valid email address." },
        { el: document.getElementById("program"), err: "programError", ok: (v) => v !== "", msg: "Select your program." },
        { el: eventSelect, err: "eventError", ok: (v) => v !== "", msg: "Select an event." }
      ];

      let valid = true;
      fields.forEach(({ el, err, ok, msg }) => {
        const pass = ok(el.value.trim());
        document.getElementById(err).textContent = pass ? "" : msg;
        el.classList.toggle("input-invalid", !pass);
        if (!pass) valid = false;
      });

      if (!valid) {
        statusBanner.className = "alert alert-error";
        statusBanner.textContent = "Please complete all required fields.";
        statusBanner.hidden = false;
        return;
      }

      const ev = EVENTS.find((item) => item.id === eventSelect.value);
      const list = getSavedRegistrations();
      list.unshift({
        id: "reg-" + Date.now(),
        fullName: document.getElementById("fullName").value.trim(),
        enrollmentNo: document.getElementById("enrollmentNo").value.trim(),
        email: document.getElementById("email").value.trim(),
        program: `${document.getElementById("program").value} (${document.getElementById("studyYear").value})`,
        eventTitle: ev ? ev.title : eventSelect.value,
        mode: document.getElementById("participationMode").value
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

      statusBanner.className = "alert alert-success";
      statusBanner.textContent = `Registration saved for ${ev.title}.`;
      statusBanner.hidden = false;
      regForm.reset();
      renderSaved();
    });

    renderSaved();
  }

  /* About Contact Form */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.setAttribute("novalidate", "true");
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const msg = document.getElementById("contactMessage").value.trim();
      const status = document.getElementById("contactStatus");
      const valid = name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && msg.length >= 10;

      status.className = valid ? "alert alert-success" : "alert alert-error";
      status.textContent = valid
        ? "Thank you. Your inquiry has been recorded."
        : "Enter your name, a valid email, and at least 10 characters.";
      status.hidden = false;
      if (valid) contactForm.reset();
    });
  }
});
