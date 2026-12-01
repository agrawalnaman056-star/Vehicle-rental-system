/* =========================================================
   VeloCity — Smart Vehicle Rental System (Vanilla JavaScript)
   Beginner-friendly, readable code for 2nd Year B.Tech CSE Viva
   ========================================================= */

// 1. Array of vehicle objects (our frontend fleet data)
const vehicles = [
  {
    id: 1,
    name: "Hyundai Creta",
    brand: "Hyundai",
    type: "SUV",
    price: 2500,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
    mileage: "17 km/l",
    rating: 4.8,
    available: true,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    description: "A comfortable and versatile SUV, ideal for city drives and weekend road trips."
  },
  {
    id: 2,
    name: "Maruti Swift",
    brand: "Maruti Suzuki",
    type: "Car",
    price: 1500,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 5,
    mileage: "22 km/l",
    rating: 4.6,
    available: true,
    badge: "Budget Friendly",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
    description: "Compact, fuel-efficient, and easy to park. A smart choice for daily city travel."
  },
  {
    id: 3,
    name: "Kia Seltos",
    brand: "Kia",
    type: "SUV",
    price: 2800,
    fuel: "Diesel",
    transmission: "Automatic",
    seats: 5,
    mileage: "20 km/l",
    rating: 4.7,
    available: true,
    badge: "Best Value",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
    description: "A stylish mid-size SUV with a spacious cabin and smooth highway performance."
  },
  {
    id: 4,
    name: "Royal Enfield Classic 350",
    brand: "Royal Enfield",
    type: "Bike",
    price: 900,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 2,
    mileage: "35 km/l",
    rating: 4.9,
    available: true,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
    description: "An iconic cruiser motorcycle built for relaxed rides and memorable open-road journeys."
  },
  {
    id: 5,
    name: "Honda City",
    brand: "Honda",
    type: "Car",
    price: 2200,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
    mileage: "18 km/l",
    rating: 4.7,
    available: false,
    badge: "Best Value",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
    description: "A refined family sedan offering quiet cabin comfort and smooth automatic driving."
  },
  {
    id: 6,
    name: "Mahindra Thar",
    brand: "Mahindra",
    type: "SUV",
    price: 3200,
    fuel: "Diesel",
    transmission: "Manual",
    seats: 4,
    mileage: "15 km/l",
    rating: 4.8,
    available: true,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=900&q=80",
    description: "A rugged 4x4 SUV made for mountain adventures and off-road weekend escapes."
  },
  {
    id: 7,
    name: "BMW 3 Series",
    brand: "BMW",
    type: "Premium",
    price: 6500,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
    mileage: "16 km/l",
    rating: 4.9,
    available: true,
    badge: "Premium Choice",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
    description: "A luxury sport sedan combining thrilling performance, executive comfort, and bold style."
  },
  {
    id: 8,
    name: "KTM Duke 250",
    brand: "KTM",
    type: "Bike",
    price: 1200,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 2,
    mileage: "30 km/l",
    rating: 4.6,
    available: true,
    badge: "Budget Friendly",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80",
    description: "A lightweight street bike with sharp handling, great for quick city commutes."
  },
  {
    id: 9,
    name: "Tesla Model 3",
    brand: "Tesla",
    type: "Premium",
    price: 5800,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    mileage: "500 km/charge",
    rating: 4.9,
    available: true,
    badge: "Premium Choice",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80",
    description: "A sleek all-electric sedan with instant torque, minimalist interior, and zero emissions."
  }
];

// 2. Load saved bookings and wishlist from localStorage
let bookings = JSON.parse(localStorage.getItem("velocityBookings") || "[]");
let wishlist = JSON.parse(localStorage.getItem("velocityWishlist") || "[]");

// Keep track of today's date in YYYY-MM-DD format
const todayDate = new Date().toISOString().split("T")[0];

// Helper function to format prices cleanly in Indian Rupees
function formatPrice(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

// Save bookings and wishlist arrays into localStorage
function saveUserData() {
  localStorage.setItem("velocityBookings", JSON.stringify(bookings));
  localStorage.setItem("velocityWishlist", JSON.stringify(wishlist));
}

// Show a small temporary message at the bottom of the screen
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(function () {
    toast.classList.remove("show");
  }, 2600);
}

// Build HTML markup for a single vehicle card
function createVehicleCardHTML(vehicle) {
  const isSaved = wishlist.includes(vehicle.id);
  const statusClass = vehicle.available ? "available" : "booked";
  const statusText = vehicle.available ? "Available" : "Currently Booked";
  const heartSymbol = isSaved ? "♥" : "♡";
  const heartClass = isSaved ? "wishlist-btn active" : "wishlist-btn";

  return `
    <article class="vehicle-card">
      <div class="vehicle-image-wrap">
        <img
          src="${vehicle.image}"
          alt="${vehicle.name}"
          loading="lazy"
          onerror="this.src='assets/images/vehicle-fallback.svg'"
        >
        <span class="vehicle-badge">${vehicle.badge}</span>
        <button
          class="${heartClass}"
          data-wishlist-id="${vehicle.id}"
          type="button"
          aria-label="Save ${vehicle.name} to wishlist"
        >
          ${heartSymbol}
        </button>
      </div>

      <div class="vehicle-body">
        <div class="vehicle-top-meta">
          <span class="category-tag">${vehicle.type} · ★ ${vehicle.rating}</span>
          <span class="status-pill ${statusClass}">${statusText}</span>
        </div>

        <h3>${vehicle.name}</h3>
        <p class="vehicle-brand">${vehicle.brand}</p>

        <div class="vehicle-specs">
          <span>⛽ ${vehicle.fuel}</span>
          <span>⚙ ${vehicle.transmission}</span>
          <span>👤 ${vehicle.seats} Seats</span>
        </div>

        <div class="vehicle-footer">
          <div class="vehicle-price">
            <strong>${formatPrice(vehicle.price)}</strong>
            <span>/ day</span>
          </div>
          <button class="btn btn-secondary" data-details-id="${vehicle.id}" type="button">
            View Details
          </button>
        </div>
      </div>
    </article>
  `;
}

// =========================================================
// Function 1: Displaying vehicles
// =========================================================
function displayVehicles(vehicleList, containerId) {
  const grid = document.getElementById(containerId);
  let cardsHTML = "";

  // Loop through each vehicle and append its card HTML
  vehicleList.forEach(function (vehicle) {
    cardsHTML += createVehicleCardHTML(vehicle);
  });

  grid.innerHTML = cardsHTML;

  // Attach click listeners to "View Details" buttons
  const detailButtons = grid.querySelectorAll("[data-details-id]");
  detailButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const vehicleId = Number(button.getAttribute("data-details-id"));
      openVehicleDetails(vehicleId);
    });
  });

  // Attach click listeners to Wishlist heart buttons
  const wishButtons = grid.querySelectorAll("[data-wishlist-id]");
  wishButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const vehicleId = Number(button.getAttribute("data-wishlist-id"));
      toggleWishlist(vehicleId);
    });
  });
}

// =========================================================
// Function 2: Searching vehicles
// =========================================================
function searchVehicles(vehicleList, searchText) {
  const cleanQuery = searchText.toLowerCase().trim();

  if (cleanQuery === "") {
    return vehicleList;
  }

  return vehicleList.filter(function (vehicle) {
    const matchesName = vehicle.name.toLowerCase().includes(cleanQuery);
    const matchesBrand = vehicle.brand.toLowerCase().includes(cleanQuery);
    return matchesName || matchesBrand;
  });
}

// =========================================================
// Function 3: Filtering vehicles
// =========================================================
function filterVehicles(vehicleList, category, onlyAvailable) {
  let result = vehicleList;

  if (category !== "all") {
    result = result.filter(function (vehicle) {
      return vehicle.type === category;
    });
  }

  if (onlyAvailable === true) {
    result = result.filter(function (vehicle) {
      return vehicle.available === true;
    });
  }

  return result;
}

// =========================================================
// Function 4: Sorting vehicles
// =========================================================
function sortVehicles(vehicleList, sortOption) {
  // Make a shallow copy so we do not change the original array order
  const sortedList = vehicleList.slice();

  if (sortOption === "low") {
    sortedList.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortOption === "high") {
    sortedList.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  return sortedList;
}

// Combine search, filter, and sort whenever user changes any control
function applyVehicleFilters() {
  const query = document.getElementById("vehicleSearch").value;
  const category = document.getElementById("categoryFilter").value;
  const onlyAvailable = document.getElementById("availableFilter").checked;
  const sortOption = document.getElementById("sortFilter").value;

  let filtered = searchVehicles(vehicles, query);
  filtered = filterVehicles(filtered, category, onlyAvailable);
  filtered = sortVehicles(filtered, sortOption);

  displayVehicles(filtered, "vehicleGrid");

  const emptyMessage = document.getElementById("emptyVehicles");
  if (filtered.length === 0) {
    emptyMessage.classList.remove("hidden");
  } else {
    emptyMessage.classList.add("hidden");
  }
}

// Modal Open / Close Helpers
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// =========================================================
// Function 5: Opening vehicle details
// =========================================================
function openVehicleDetails(vehicleId) {
  const vehicle = vehicles.find(function (item) {
    return item.id === vehicleId;
  });

  if (!vehicle) {
    return;
  }

  const availabilityText = vehicle.available ? "Available Now" : "Currently Booked";
  const bookButtonLabel = vehicle.available ? "Book Now →" : "Currently Unavailable";
  const disabledAttribute = vehicle.available ? "" : "disabled";

  const detailsContainer = document.getElementById("detailsContent");
  detailsContainer.innerHTML = `
    <div class="details-layout">
      <img
        class="details-image"
        src="${vehicle.image}"
        alt="${vehicle.name}"
        onerror="this.src='assets/images/vehicle-fallback.svg'"
      >
      <div class="details-copy">
        <p class="eyebrow">${vehicle.type} · ${vehicle.brand} · ★ ${vehicle.rating}</p>
        <h2 id="detailsTitle">${vehicle.name}</h2>
        <p class="details-desc">${vehicle.description}</p>

        <div class="details-specs">
          <div class="spec-box">
            <small>PRICE PER DAY</small>
            <strong>${formatPrice(vehicle.price)}</strong>
          </div>
          <div class="spec-box">
            <small>FUEL TYPE</small>
            <strong>${vehicle.fuel}</strong>
          </div>
          <div class="spec-box">
            <small>TRANSMISSION</small>
            <strong>${vehicle.transmission}</strong>
          </div>
          <div class="spec-box">
            <small>SEATING CAPACITY</small>
            <strong>${vehicle.seats} Seats</strong>
          </div>
          <div class="spec-box">
            <small>MILEAGE / RANGE</small>
            <strong>${vehicle.mileage}</strong>
          </div>
          <div class="spec-box">
            <small>STATUS</small>
            <strong>${availabilityText}</strong>
          </div>
        </div>

        <button class="btn btn-primary full-width" id="detailsBookBtn" type="button" ${disabledAttribute}>
          ${bookButtonLabel}
        </button>
      </div>
    </div>
  `;

  if (vehicle.available) {
    const bookBtn = document.getElementById("detailsBookBtn");
    bookBtn.addEventListener("click", function () {
      closeModal("detailsModal");
      openBookingForm(vehicle.id);
    });
  }

  openModal("detailsModal");
}

// =========================================================
// Function 6 & 7: Booking a vehicle & Calculating rental costs
// =========================================================
function calculateNumberOfDays(pickupDate, returnDate) {
  const start = new Date(pickupDate + "T00:00:00");
  const end = new Date(returnDate + "T00:00:00");
  const differenceInMs = end - start;
  const oneDayInMs = 1000 * 60 * 60 * 24;
  return Math.ceil(differenceInMs / oneDayInMs);
}

function calculateRentalCost(dailyPrice, numberOfDays) {
  return dailyPrice * numberOfDays;
}

function populateBookingVehicleSelect() {
  const select = document.getElementById("bookingVehicle");
  let optionsHTML = "";

  vehicles.forEach(function (vehicle) {
    if (vehicle.available) {
      optionsHTML += `<option value="${vehicle.id}">${vehicle.name} (${formatPrice(vehicle.price)}/day)</option>`;
    }
  });

  select.innerHTML = optionsHTML;
}

function updateBookingCostPreview() {
  const vehicleId = Number(document.getElementById("bookingVehicle").value);
  const vehicle = vehicles.find(function (item) {
    return item.id === vehicleId;
  });

  const pickup = document.getElementById("bookingPickupDate").value;
  const returnDate = document.getElementById("bookingReturnDate").value;
  const previewBox = document.getElementById("bookingCostPreview");

  if (!vehicle) {
    return;
  }

  if (pickup === "" || returnDate === "") {
    previewBox.innerText = "Select pickup and return dates to see your estimated total cost.";
    return;
  }

  const days = calculateNumberOfDays(pickup, returnDate);

  if (days <= 0) {
    previewBox.innerText = "Return date must be later than pickup date.";
    return;
  }

  const totalCost = calculateRentalCost(vehicle.price, days);
  previewBox.innerText =
    days + " day(s) × " + formatPrice(vehicle.price) + "/day = " + formatPrice(totalCost) + " Estimated Total";
}

function openBookingForm(vehicleId) {
  const vehicle = vehicles.find(function (item) {
    return item.id === vehicleId;
  });

  if (!vehicle || !vehicle.available) {
    showToast("This vehicle is currently unavailable for demo booking.");
    return;
  }

  // Reset form visibility & error messages
  const bookingForm = document.getElementById("bookingForm");
  const confirmationBox = document.getElementById("bookingConfirmation");
  const errorBox = document.getElementById("bookingError");

  bookingForm.classList.remove("hidden");
  confirmationBox.classList.add("hidden");
  errorBox.classList.add("hidden");
  bookingForm.reset();

  populateBookingVehicleSelect();
  document.getElementById("bookingVehicle").value = String(vehicle.id);

  // Copy location & dates from hero search panel if user already filled them
  const heroLocation = document.getElementById("heroLocation").value.trim();
  const heroPickup = document.getElementById("heroPickupDate").value;
  const heroReturn = document.getElementById("heroReturnDate").value;

  if (heroLocation !== "") {
    document.getElementById("bookingLocation").value = heroLocation;
  }

  document.getElementById("bookingPickupDate").min = todayDate;
  document.getElementById("bookingReturnDate").min = todayDate;

  if (heroPickup !== "") {
    document.getElementById("bookingPickupDate").value = heroPickup;
    document.getElementById("bookingReturnDate").min = heroPickup;
  }
  if (heroReturn !== "") {
    document.getElementById("bookingReturnDate").value = heroReturn;
  }

  updateBookingCostPreview();
  openModal("bookingModal");
}

function bookVehicle(event) {
  event.preventDefault();

  const vehicleId = Number(document.getElementById("bookingVehicle").value);
  const customerName = document.getElementById("customerName").value.trim();
  const customerEmail = document.getElementById("customerEmail").value.trim();
  const location = document.getElementById("bookingLocation").value.trim();
  const pickupDate = document.getElementById("bookingPickupDate").value;
  const returnDate = document.getElementById("bookingReturnDate").value;
  const errorBox = document.getElementById("bookingError");

  // Basic JavaScript validation
  if (customerName === "" || customerEmail === "" || location === "" || pickupDate === "" || returnDate === "") {
    errorBox.innerText = "Please fill in all required booking fields.";
    errorBox.classList.remove("hidden");
    return;
  }

  if (!customerEmail.includes("@") || !customerEmail.includes(".")) {
    errorBox.innerText = "Please enter a valid email address.";
    errorBox.classList.remove("hidden");
    return;
  }

  if (pickupDate < todayDate) {
    errorBox.innerText = "Pickup date cannot be in the past.";
    errorBox.classList.remove("hidden");
    return;
  }

  const days = calculateNumberOfDays(pickupDate, returnDate);
  if (days <= 0) {
    errorBox.innerText = "Return date must be later than the pickup date.";
    errorBox.classList.remove("hidden");
    return;
  }

  const selectedVehicle = vehicles.find(function (item) {
    return item.id === vehicleId;
  });

  if (!selectedVehicle) {
    return;
  }

  const totalCost = calculateRentalCost(selectedVehicle.price, days);

  // Create demo booking object
  const newBooking = {
    id: Date.now(),
    vehicleId: selectedVehicle.id,
    vehicleName: selectedVehicle.name,
    vehicleImage: selectedVehicle.image,
    dailyPrice: selectedVehicle.price,
    customerName: customerName,
    customerEmail: customerEmail,
    location: location,
    pickupDate: pickupDate,
    returnDate: returnDate,
    days: days,
    totalCost: totalCost
  };

  bookings.push(newBooking);
  saveUserData();
  displayBookings();

  // Show confirmation screen inside modal
  errorBox.classList.add("hidden");
  document.getElementById("bookingForm").classList.add("hidden");
  document.getElementById("confirmationSummary").innerText =
    selectedVehicle.name +
    " booked for " +
    customerName +
    " (" +
    days +
    " day(s) from " +
    pickupDate +
    " to " +
    returnDate +
    " at " +
    location +
    "). Estimated Total: " +
    formatPrice(totalCost) +
    ".";
  document.getElementById("bookingConfirmation").classList.remove("hidden");

  showToast("Demo booking confirmed!");
}

// =========================================================
// Function 8: Displaying bookings
// =========================================================
function displayBookings() {
  const container = document.getElementById("bookingList");

  if (bookings.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>You have no demo bookings yet. Explore vehicles and click Book Now to create one.</p>
      </div>
    `;
    return;
  }

  let html = "";

  bookings.forEach(function (booking) {
    html += `
      <article class="booking-card">
        <div class="booking-main">
          <img
            class="booking-thumb"
            src="${booking.vehicleImage}"
            alt="${booking.vehicleName}"
            onerror="this.src='assets/images/vehicle-fallback.svg'"
          >
          <div class="booking-details">
            <h3>${booking.vehicleName}</h3>
            <p><strong>Booked by:</strong> ${booking.customerName} (${booking.customerEmail})</p>
            <p><strong>Pickup:</strong> ${booking.location} · ${booking.pickupDate} to ${booking.returnDate} (${booking.days} day(s))</p>
          </div>
        </div>

        <div class="booking-right">
          <strong>${formatPrice(booking.totalCost)}</strong>
          <span>Estimated Total (${formatPrice(booking.dailyPrice)}/day)</span>
          <button class="cancel-btn" data-cancel-id="${booking.id}" type="button">
            Cancel Booking
          </button>
        </div>
      </article>
    `;
  });

  container.innerHTML = html;

  // Attach cancel button listeners
  const cancelButtons = container.querySelectorAll("[data-cancel-id]");
  cancelButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const bookingId = Number(button.getAttribute("data-cancel-id"));
      cancelBooking(bookingId);
    });
  });
}

// =========================================================
// Function 9: Cancelling bookings
// =========================================================
function cancelBooking(bookingId) {
  bookings = bookings.filter(function (booking) {
    return booking.id !== bookingId;
  });

  saveUserData();
  displayBookings();
  showToast("Demo booking cancelled.");
}

// =========================================================
// Function 10: Adding / removing favourites (Wishlist)
// =========================================================
function toggleWishlist(vehicleId) {
  if (wishlist.includes(vehicleId)) {
    // Remove from wishlist if already present
    wishlist = wishlist.filter(function (id) {
      return id !== vehicleId;
    });
    showToast("Removed from wishlist.");
  } else {
    // Prevent duplicate entries and add new ID
    wishlist.push(vehicleId);
    showToast("Added to wishlist!");
  }

  saveUserData();
  applyVehicleFilters();
  displayWishlist();
}

function displayWishlist() {
  const countElement = document.getElementById("wishlistCount");
  countElement.innerText = wishlist.length;

  const favouriteVehicles = vehicles.filter(function (vehicle) {
    return wishlist.includes(vehicle.id);
  });

  displayVehicles(favouriteVehicles, "wishlistGrid");

  const emptyMessage = document.getElementById("emptyWishlist");
  if (favouriteVehicles.length === 0) {
    emptyMessage.classList.remove("hidden");
  } else {
    emptyMessage.classList.add("hidden");
  }
}

// =========================================================
// Function 11: Smart Ride Finder
// =========================================================
function findSmartRide() {
  const budget = Number(document.getElementById("finderBudget").value) || 0;
  const preferredType = document.getElementById("finderType").value;
  const priority = document.getElementById("finderPriority").value;
  const resultBox = document.getElementById("recommendationResult");

  // Filter available vehicles within budget and preferred type
  let matches = vehicles.filter(function (vehicle) {
    const withinBudget = vehicle.price <= budget;
    const matchesType = preferredType === "all" || vehicle.type === preferredType;
    return vehicle.available && withinBudget && matchesType;
  });

  resultBox.classList.remove("hidden");

  if (matches.length === 0) {
    resultBox.innerHTML = `
      <p>No available vehicle fits ₹${budget.toLocaleString("en-IN")}/day for that category. Try increasing your budget or choosing "Any Type".</p>
    `;
    return;
  }

  // Sort matches according to the user's priority using simple conditions
  if (priority === "affordable") {
    matches.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (priority === "premium") {
    matches.sort(function (a, b) {
      return b.price - a.price;
    });
  } else {
    // Comfort priority: more seats and higher rating first
    matches.sort(function (a, b) {
      if (b.seats !== a.seats) {
        return b.seats - a.seats;
      }
      return b.rating - a.rating;
    });
  }

  const bestMatch = matches[0];

  resultBox.innerHTML = `
    <div class="recommend-card">
      <img
        src="${bestMatch.image}"
        alt="${bestMatch.name}"
        onerror="this.src='assets/images/vehicle-fallback.svg'"
      >
      <div class="recommend-info">
        <span class="category-tag">Recommended for ${priority}</span>
        <h4>${bestMatch.name} (${bestMatch.brand})</h4>
        <p>${formatPrice(bestMatch.price)}/day · ${bestMatch.type} · ★ ${bestMatch.rating}</p>
        <button class="btn btn-secondary" id="recommendedDetailsBtn" type="button">
          View Details
        </button>
      </div>
    </div>
  `;

  document.getElementById("recommendedDetailsBtn").addEventListener("click", function () {
    openVehicleDetails(bestMatch.id);
  });
}

// =========================================================
// Trip Cost Estimator & Function 12: Comparing vehicles
// =========================================================
function populateToolSelects() {
  let optionsHTML = "";

  vehicles.forEach(function (vehicle) {
    optionsHTML += `<option value="${vehicle.id}">${vehicle.name} (${formatPrice(vehicle.price)}/day)</option>`;
  });

  document.getElementById("estimateVehicle").innerHTML = optionsHTML;
  document.getElementById("compareFirst").innerHTML = optionsHTML;
  document.getElementById("compareSecond").innerHTML = optionsHTML;

  // Pick two different vehicles by default
  document.getElementById("compareSecond").selectedIndex = 2;

  updateTripEstimator();
  compareVehicles();
}

function updateTripEstimator() {
  const vehicleId = Number(document.getElementById("estimateVehicle").value);
  const daysInput = Number(document.getElementById("estimateDays").value);
  const days = daysInput >= 1 ? daysInput : 1;

  const vehicle = vehicles.find(function (item) {
    return item.id === vehicleId;
  });

  if (!vehicle) {
    return;
  }

  const totalCost = calculateRentalCost(vehicle.price, days);
  document.getElementById("estimateFormula").innerText =
    formatPrice(vehicle.price) + " × " + days + " day(s)";
  document.getElementById("estimateTotal").innerText = formatPrice(totalCost);
}

function compareVehicles() {
  const firstId = Number(document.getElementById("compareFirst").value);
  const secondId = Number(document.getElementById("compareSecond").value);

  const v1 = vehicles.find(function (item) {
    return item.id === firstId;
  });
  const v2 = vehicles.find(function (item) {
    return item.id === secondId;
  });

  if (!v1 || !v2) {
    return;
  }

  document.getElementById("compareOutput").innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Feature</th>
          <th>${v1.name}</th>
          <th>${v2.name}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Category</td>
          <td>${v1.type}</td>
          <td>${v2.type}</td>
        </tr>
        <tr>
          <td>Rental Price</td>
          <td>${formatPrice(v1.price)} / day</td>
          <td>${formatPrice(v2.price)} / day</td>
        </tr>
        <tr>
          <td>Fuel Type</td>
          <td>${v1.fuel}</td>
          <td>${v2.fuel}</td>
        </tr>
        <tr>
          <td>Transmission</td>
          <td>${v1.transmission}</td>
          <td>${v2.transmission}</td>
        </tr>
        <tr>
          <td>Seating</td>
          <td>${v1.seats} Seats</td>
          <td>${v2.seats} Seats</td>
        </tr>
        <tr>
          <td>Mileage</td>
          <td>${v1.mileage}</td>
          <td>${v2.mileage}</td>
        </tr>
        <tr>
          <td>Rating</td>
          <td>★ ${v1.rating}</td>
          <td>★ ${v2.rating}</td>
        </tr>
      </tbody>
    </table>
  `;
}

// =========================================================
// Function 13: Surprise Ride
// =========================================================
function surpriseRide() {
  const randomIndex = Math.floor(Math.random() * vehicles.length);
  const randomVehicle = vehicles[randomIndex];

  showToast("Surprise Pick: " + randomVehicle.name + "!");
  openVehicleDetails(randomVehicle.id);
}

// =========================================================
// Function 14: Changing themes (Dark / Light mode)
// =========================================================
function toggleTheme() {
  document.body.classList.toggle("light-theme");

  const isLightMode = document.body.classList.contains("light-theme");
  localStorage.setItem("velocityTheme", isLightMode ? "light" : "dark");

  const themeIcon = document.getElementById("themeIcon");
  themeIcon.innerText = isLightMode ? "☾" : "☀";
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem("velocityTheme");
  const themeIcon = document.getElementById("themeIcon");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeIcon.innerText = "☾";
  } else {
    themeIcon.innerText = "☀";
  }
}

// =========================================================
// Setup Event Listeners & Initialize Page
// =========================================================
function setupEventListeners() {
  // Search and Filter events
  document.getElementById("vehicleSearch").addEventListener("input", applyVehicleFilters);
  document.getElementById("categoryFilter").addEventListener("change", applyVehicleFilters);
  document.getElementById("sortFilter").addEventListener("change", applyVehicleFilters);
  document.getElementById("availableFilter").addEventListener("change", applyVehicleFilters);

  document.getElementById("resetFiltersBtn").addEventListener("click", function () {
    document.getElementById("vehicleSearch").value = "";
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("sortFilter").value = "default";
    document.getElementById("availableFilter").checked = false;
    applyVehicleFilters();
  });

  // Navbar Search link scrolls and focuses search input
  document.getElementById("navSearchLink").addEventListener("click", function () {
    setTimeout(function () {
      document.getElementById("vehicleSearch").focus();
    }, 300);
  });

  // Mobile Menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });

  document.querySelectorAll("#mainNav a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
    });
  });

  // Hero Search Panel
  document.getElementById("heroPickupDate").addEventListener("change", function () {
    const pickup = document.getElementById("heroPickupDate").value;
    document.getElementById("heroReturnDate").min = pickup || todayDate;
  });

  document.getElementById("heroSearchBtn").addEventListener("click", function () {
    const pickup = document.getElementById("heroPickupDate").value;
    const returnDate = document.getElementById("heroReturnDate").value;
    const chosenType = document.getElementById("heroVehicleType").value;

    if (pickup !== "" && returnDate !== "" && calculateNumberOfDays(pickup, returnDate) <= 0) {
      showToast("Return date must be later than pickup date.");
      return;
    }

    document.getElementById("categoryFilter").value = chosenType;
    document.getElementById("vehicleSearch").value = "";
    applyVehicleFilters();
    document.getElementById("vehicles").scrollIntoView({ behavior: "smooth" });
  });

  // Smart Ride Finder & Surprise Me
  document.getElementById("recommendBtn").addEventListener("click", findSmartRide);
  document.getElementById("surpriseBtn").addEventListener("click", surpriseRide);

  // Trip Cost Estimator & Comparison
  document.getElementById("estimateVehicle").addEventListener("change", updateTripEstimator);
  document.getElementById("estimateDays").addEventListener("input", updateTripEstimator);
  document.getElementById("compareFirst").addEventListener("change", compareVehicles);
  document.getElementById("compareSecond").addEventListener("change", compareVehicles);

  // Booking Form events
  document.getElementById("bookingVehicle").addEventListener("change", updateBookingCostPreview);
  document.getElementById("bookingPickupDate").addEventListener("change", function () {
    const pickup = document.getElementById("bookingPickupDate").value;
    document.getElementById("bookingReturnDate").min = pickup || todayDate;
    updateBookingCostPreview();
  });
  document.getElementById("bookingReturnDate").addEventListener("change", updateBookingCostPreview);
  document.getElementById("bookingForm").addEventListener("submit", bookVehicle);

  document.getElementById("viewMyBookingsBtn").addEventListener("click", function () {
    closeModal("bookingModal");
    document.getElementById("bookings").scrollIntoView({ behavior: "smooth" });
  });

  // Modal Close events (backdrop, close button, and Escape key)
  document.querySelectorAll("[data-close]").forEach(function (element) {
    element.addEventListener("click", function () {
      closeModal(element.getAttribute("data-close"));
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal("detailsModal");
      closeModal("bookingModal");
    }
  });

  // Theme Toggle
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
}

function initVeloCity() {
  loadSavedTheme();

  // Set minimum date on date inputs to today
  document.getElementById("heroPickupDate").min = todayDate;
  document.getElementById("heroReturnDate").min = todayDate;
  document.getElementById("bookingPickupDate").min = todayDate;
  document.getElementById("bookingReturnDate").min = todayDate;

  displayVehicles(vehicles, "vehicleGrid");
  displayBookings();
  displayWishlist();
  populateToolSelects();
  setupEventListeners();
}

// Start the app when the script loads
initVeloCity();
