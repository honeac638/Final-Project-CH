console.log("script.js connected!");


const Events = [
  {
    id: 1,
    title: "Hornet Late-Night Study & Finals Lounge",
    category: "Academic",
    date: "2026-12-14",
    time: "7:00 PM – 11:00 PM",
    location: "Knight-Capron Library",
    details: "Quiet study rooms, peer tutoring tables, and complimentary coffee for finals week."
  },
  {
    id: 2,
    title: "Winter Club Showcase & Intramural Sign-Ups",
    category: "Social",
    date: "2026-12-15",
    time: "12:00 PM – 2:30 PM",
    location: "Student Center",
    details: "Meet student organizations and register spring intramural basketball and volleyball teams."
  },
  {
    id: 3,
    title: "Faculty Research & Capstone Lightning Talks",
    category: "Academic",
    date: "2026-12-16",
    time: "4:00 PM – 5:30 PM",
    location: "Hundley Hall",
    details: "Short student and faculty presentations highlighting research and senior capstone projects."
  },
  {
    id: 4,
    title: "Campus Lawn Holiday Cocoa & Movie Night",
    category: "Social",
    date: "2026-12-17",
    time: "7:30 PM – 9:30 PM",
    location: "Campus Lawn",
    details: "Outdoor screening with hot cocoa and snacks before winter break."
  },
  {
    id: 5,
    title: "Spring Registration & Advising Drop-In",
    category: "Academic",
    date: "2026-12-18",
    time: "1:00 PM – 4:00 PM",
    location: "Academic Advising Center",
    details: "Get help finalizing spring class schedules and degree audit questions."
  },
  {
    id: 6,
    title: "End-of-Semester Wellness & Rec Open Gym",
    category: "Social",
    date: "2026-12-19",
    time: "2:00 PM – 6:00 PM",
    location: "Campus Gym",
    details: "Unwind with open court play, stretching sessions, and stress-relief activities."
  }
];

function getUpcomingEvents(events) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return events.filter((event) => {
    const eventDate = new Date(`${event.date}T00:00:00`);
    return eventDate >= today;
  });
}

function FeatureEvents() {
  const container = document.getElementById("featured-events");
  if (!container){
    return;
  }
  container.innerHTML = "";
  Events.slice(0, 3).forEach((event) => {
    const col = document.createElement("div");
    col.className = "col-md-4";

    const className = event.category === "Social" ? "text-bg-success" : "text-bg-primary";
    col.innerHTML = `<div class="card h-100 bg-transparent text-light border-secondary">
        <div class="card-body d-flex flex-column">
          <div class="badge ${badgeClass} align-self-start mb-2">${eventItem.category}</div>
          <h3 class="h5 card-title">${eventItem.title}</h3>
          <p class="card-text text-secondary small mb-2">${eventItem.details}</p>
          <p class="text-secondary small flex-grow-1 mb-2">${formatDisplayDate(eventItem.date)} · ${eventItem.time} · ${eventItem.location}</p>
          <a href="event.html" class="btn btn-outline-light btn-sm mt-2">View Event</a>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

function renderEvents(category = "All") {
  const upcoming = getUpcomingEvents(Events);
  const featuredContainer = document.getElementById("featured-events-list");
  const eventsList = document.getElementById("events-list");

  if (featuredContainer) {
    featuredContainer.innerHTML = "";

    upcoming.slice(0, 3).forEach((event) => {
      const col = document.createElement("div");
      col.className = "col-md-4";

      const className = event.category === "Social" ? "text-bg-success" : "text-bg-primary";

      col.innerHTML = `
        <div class="card h-100 bg-transparent text-light border-secondary">
          <div class="card-body d-flex flex-column">
            <div class="badge ${className} align-self-start mb-2">${event.category}</div>
            <h3 class="h5 card-title">${event.title}</h3>
            <p class="card-text text-secondary small mb-2">${event.details}</p>
            <p class="text-secondary small flex-grow-1 mb-2">${formatDisplayDate(event.date)} · ${event.time} · ${event.location}</p>
            <a href="event.html" class="btn btn-outline-light btn-sm mt-2">View Event</a>
          </div>
        </div>
      `;

      featuredContainer.appendChild(col);
    });
  }

  if (eventsList) {
    eventsList.innerHTML = "";

    upcoming
      .filter((event) => category === "All" || event.category === category)
      .forEach((event) => {
        const col = document.createElement("div");
        col.className = "p-3 border border-secondary rounded event-item";
        col.dataset.category = event.category;

        const className = event.category === "Social" ? "text-bg-success" : "text-bg-primary";

        col.innerHTML = `
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div>
              <div class="badge ${className} mb-1">${event.category}</div>
              <h3 class="h6 mb-1">${event.title}</h3>
              <p class="text-secondary small mb-1">${event.details}</p>
              <p class="text-secondary small mb-0">Location: ${event.location}</p>
            </div>
            <p class="text-secondary small text-nowrap mb-0">${formatDisplayDate(event.date)}<br>${event.time}</p>
          </div>
        `;

        eventsList.appendChild(col);
      });
  }
}



function renderCalendar(container, events) {
  if (!container) {
    return;
  }
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const monthname = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(
    new Date(currentYear, currentMonth, 1)
  );
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const eventday = new Set(
    events
      .map((event) => new Date(`${event.date}T12:00:00`))
      .filter((d) => d.getFullYear() === currentYear && d.getMonth() === currentMonth)
      .map((d) => d.getDate())
  );
  const dayHeader = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    .map((day) => `<div>${day}</div>`)
    .join("");
  let cellshtml = "";
  for (let i = 0; i < firstDay; i++) {
    cellshtml += `<div class="calendar-day"></div>`;
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const classes = ["calendar-day"];
    if (eventday.has(day)) {
      classes.push("has-event");
    }
    if (day === now.getDate()) {
      classes.push("is-today");
    }
    cellshtml += `<div class="${classes.join(" ")}">${day}</div>`;
  }
  container.innerHTML = `
    <div class="fw-semibold mb-2">${monthname}</div>
    <div class="calendar-grid small text-secondary mb-1">${dayHeader}</div>
    <div class="calendar-grid small">${cellshtml}</div>
    <p class="text-secondary small mt-2 mb-0">Highlighted dates indicate scheduled campus events.</p>
  `;
} 

//api call to get dining spots in Lynchburg, VA
const DINING_API_URL = "https://nominatim.openstreetmap.org/search";
let diningMap = null;
let diningMarkers = null;

function DiningMap() {
  const mapElement = document.getElementById("food-map-canvas");
  if (!mapElement || typeof L === "undefined") {
    return;
  }
  if (!diningMap) {
    diningMap = L.map("food-map-canvas").setView([37.4137, -79.1422], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(diningMap);
    diningMarkers = L.layerGroup().addTo(diningMap);
  }
}

function updateDiningMap(places) {
  DiningMap();
  if (!diningMap || !diningMarkers) {
    return;
  }

  diningMarkers.clearLayers();
  const bounds = [];

  places.forEach((place) => {
    const lat = parseFloat(place.lat);
    const lon = parseFloat(place.lon);
    if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
      const marker = L.circleMarker([lat, lon], {
        radius: 9,
        color: "#ffffff",
        weight: 2,
        fillColor: "#d8b4fe",
        fillOpacity: 0.95
      })
        .bindPopup(place.display_name)
        .addTo(diningMarkers);
      bounds.push([lat, lon]);
    }
  });

  diningMap.invalidateSize();

  if (bounds.length === 1) {
    diningMap.setView(bounds[0], 15);
    const firstLayer = diningMarkers.getLayers()[0];
    if (firstLayer) {
      firstLayer.openPopup();
    }
  } else if (bounds.length > 1) {
    diningMap.fitBounds(bounds, { padding: [25, 25], maxZoom: 15 });
  } else {
    diningMap.setView([37.4137, -79.1422], 13);
  }
}

async function fetchDiningSpots(query = "food") {
  const container = document.getElementById("dining-api-list");
  if (!container) {
    return;
  }
  const cleaner = query.trim() || "food";
  container.innerHTML = `<p class="text-secondary small mb-0">Searching Lynchburg spots for "${cleaner}"...</p>`;

  try {
    const url = `${DINING_API_URL}?format=json&limit=3&q=${encodeURIComponent(cleaner + " Lynchburg VA")}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`API request failed with status ${res.status}`);
    }
    const data = await res.json();
    container.innerHTML = "";

    if (!Array.isArray(data) || data.length === 0) {
      container.innerHTML = `<p class="text-secondary small mb-0">No exact match for "${cleaner}" in Lynchburg. Try a full restaurant name or "pizza" / "coffee".</p>`;
      updateDiningMap([]);
      return;
    }

    data.forEach((place) => {
      const item = document.createElement("p");
      item.className = "small mb-1";
      item.style.cursor = "pointer";
      item.textContent = place.display_name;
      item.addEventListener("click", () => {
        const lat = parseFloat(place.lat);
        const lon = parseFloat(place.lon);
        if (diningMap && !Number.isNaN(lat) && !Number.isNaN(lon)) {
          diningMap.setView([lat, lon], 16);
        }
      });
      container.appendChild(item);
    });

    updateDiningMap(data);
  } catch (err) {
    console.log("API lookup issue:", err);
    container.innerHTML = `<p class="text-secondary small mb-0">Could not load live map pins right now (check Console F12 for details).</p>`;
    updateDiningMap([]);
  }
}

function DinningPage() {
  const searchInput = document.getElementById("dining-search");
  const dinningCards = document.querySelectorAll(".dining-card");
  const apiContainer = document.getElementById("dining-api-list");
  if (!searchInput && !apiContainer) {
    return;
  }
  DiningMap();
  let timer = null;
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const term = searchInput.value.trim().toLowerCase();
      dinningCards.forEach((card) => {
        const searchable = (card.dataset.search || "").toLowerCase();
        const matches = !term || searchable.includes(term);
        card.classList.toggle("d-none", !matches);
      });
      clearTimeout(timer);
      timer = setTimeout(() => {
        fetchDiningSpots(searchInput.value);
      }, 800);
    });
  }

  fetchDiningSpots("food");
}
function formatDisplayDate(dateString) {
  const options = { month: "short", day: "numeric", year: "numeric" };
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", options);
}
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const calendarContainer = document.getElementById("calendar-container");
  let selectedCategory = "All";

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.filter;
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderEvents(selectedCategory);
    });
  });

  renderEvents(selectedCategory);
  renderCalendar(calendarContainer, getUpcomingEvents(Events));
  DinningPage();
});
