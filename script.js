/* ==========================================================================
   LifeDrop — Blood Donation Portal
   Vanilla JS: mobile nav toggle, mock donor search, registration validation.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     1. MOBILE HAMBURGER MENU
     Toggles the .is-open class on both the button and the nav list so
     CSS handles the actual show/hide + animation.
  ------------------------------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  function closeMenu() {
    hamburger.classList.remove('is-open');
    navLinks.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    const isOpen = navLinks.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }

  hamburger.addEventListener('click', toggleMenu);

  // Close the mobile menu automatically when a link is tapped
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu if the viewport is resized back up to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  });

  /* ------------------------------------------------------------------
     2. STICKY HEADER SHADOW
     Adds a subtle shadow once the page has been scrolled, so the sticky
     navbar reads as "lifted" above the content beneath it.
  ------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 8;
    siteHeader.style.boxShadow = scrolled ? '0 6px 20px -10px rgba(32,27,26,0.25)' : 'none';
  });

  /* ------------------------------------------------------------------
     3. FIND BLOOD — MOCK DONOR SEARCH
     Intercepts the search form submit, validates the two inputs, then
     renders a short mock list of donor cards for demo purposes.
  ------------------------------------------------------------------ */
  const searchForm = document.getElementById('searchForm');
  const searchResults = document.getElementById('searchResults');
  const bloodGroupSelect = document.getElementById('bloodGroup');
  const locationInput = document.getElementById('location');

  // A small pool of mock donors used to fabricate believable search results
  const MOCK_DONORS = [
    { name: 'Aarav Sharma', distance: '1.2 km away', lastDonation: 'Donated 3 months ago', status: 'Available' },
    { name: 'Priya Nair', distance: '2.8 km away', lastDonation: 'Donated 5 months ago', status: 'Available' },
    { name: 'Rohan Mehta', distance: '4.1 km away', lastDonation: 'Donated 2 months ago', status: 'On call' },
    { name: 'Simran Kaur', distance: '0.6 km away', lastDonation: 'First-time donor', status: 'Available' },
    { name: 'Vikram Singh', distance: '3.4 km away', lastDonation: 'Donated 6 months ago', status: 'Available' },
  ];

  // Builds initials for the donor's avatar badge, e.g. "Aarav Sharma" -> "AS"
  function getInitials(fullName) {
    return fullName
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  function renderDonorCard(donor, bloodGroup) {
    const isAvailable = donor.status === 'Available';
    return `
      <article class="donor-card">
        <div class="donor-badge">${bloodGroup}</div>
        <div class="donor-info">
          <h4>${donor.name}</h4>
          <p class="donor-meta">${donor.distance} &middot; ${donor.lastDonation}</p>
        </div>
        <span class="donor-status" style="${isAvailable ? '' : 'background:#fdf2df;color:#946b1f;'}">
          ${donor.status}
        </span>
      </article>
    `;
  }

  searchForm.addEventListener('submit', (event) => {
    // Prevent the browser's default page-reload form submission
    event.preventDefault();

    const bloodGroup = bloodGroupSelect.value;
    const location = locationInput.value.trim();

    if (!bloodGroup || !location) {
      searchResults.innerHTML = `
        <div class="results-empty">
          Please select a blood group and enter a city or zip code to search.
        </div>
      `;
      return;
    }

    // Pick 3 pseudo-random donors from the mock pool to keep results varied
    const shuffled = [...MOCK_DONORS].sort(() => 0.5 - Math.random());
    const picks = shuffled.slice(0, 3);

    const cardsHtml = picks.map((donor) => renderDonorCard(donor, bloodGroup)).join('');

    searchResults.innerHTML = `
      <p class="results-heading">Showing ${picks.length} donors with ${bloodGroup} near "${location}"</p>
      ${cardsHtml}
    `;

    // Scroll the new results into view on smaller screens
    searchResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* ------------------------------------------------------------------
     4. DONOR REGISTRATION — CLIENT-SIDE VALIDATION
     Validates required fields, minimum age (18+), and phone number
     length before "submitting", then shows a success/error banner.
  ------------------------------------------------------------------ */
  const registerForm = document.getElementById('registerForm');
  const formMessage = document.getElementById('formMessage');

  const fullNameInput = document.getElementById('fullName');
  const ageInput = document.getElementById('age');
  const regBloodGroupSelect = document.getElementById('regBloodGroup');
  const phoneInput = document.getElementById('phone');
  const lastDonationInput = document.getElementById('lastDonation');

  // Shows/clears the inline error message + red outline for a single field
  function setFieldError(inputEl, errorId, message) {
    const fieldWrapper = inputEl.closest('.form-field');
    const errorEl = document.getElementById(errorId);

    if (message) {
      fieldWrapper.classList.add('has-error');
      errorEl.textContent = message;
    } else {
      fieldWrapper.classList.remove('has-error');
      errorEl.textContent = '';
    }
  }

  function validateRegistrationForm() {
    let isValid = true;

    // --- Full Name: required ---
    if (fullNameInput.value.trim().length < 2) {
      setFieldError(fullNameInput, 'error-fullName', 'Please enter your full name.');
      isValid = false;
    } else {
      setFieldError(fullNameInput, 'error-fullName', '');
    }

    // --- Age: required + must be 18 or older ---
    const age = Number(ageInput.value);
    if (!ageInput.value) {
      setFieldError(ageInput, 'error-age', 'Age is required.');
      isValid = false;
    } else if (age < 18) {
      setFieldError(ageInput, 'error-age', 'Donors must be at least 18 years old.');
      isValid = false;
    } else if (age > 100) {
      setFieldError(ageInput, 'error-age', 'Please enter a valid age.');
      isValid = false;
    } else {
      setFieldError(ageInput, 'error-age', '');
    }

    // --- Blood Group: required ---
    if (!regBloodGroupSelect.value) {
      setFieldError(regBloodGroupSelect, 'error-regBloodGroup', 'Please select your blood group.');
      isValid = false;
    } else {
      setFieldError(regBloodGroupSelect, 'error-regBloodGroup', '');
    }

    // --- Phone: required + must contain 10-15 digits ---
    // Strip everything but digits so formatting (spaces/dashes) is allowed
    const phoneDigits = phoneInput.value.replace(/\D/g, '');
    if (!phoneInput.value.trim()) {
      setFieldError(phoneInput, 'error-phone', 'Phone number is required.');
      isValid = false;
    } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setFieldError(phoneInput, 'error-phone', 'Enter a valid phone number (10-15 digits).');
      isValid = false;
    } else {
      setFieldError(phoneInput, 'error-phone', '');
    }

    // --- Last Donation Date: optional, but can't be in the future ---
    if (lastDonationInput.value) {
      const chosenDate = new Date(lastDonationInput.value);
      const today = new Date();
      if (chosenDate > today) {
        setFieldError(lastDonationInput, 'error-lastDonation', 'Date cannot be in the future.');
        isValid = false;
      } else {
        setFieldError(lastDonationInput, 'error-lastDonation', '');
      }
    } else {
      setFieldError(lastDonationInput, 'error-lastDonation', '');
    }

    return isValid;
  }

  function showFormMessage(type, text) {
    formMessage.textContent = text;
    formMessage.className = `form-message is-${type}`;
  }

  registerForm.addEventListener('submit', (event) => {
    // Prevent default submission so we can validate first
    event.preventDefault();

    const isValid = validateRegistrationForm();

    if (!isValid) {
      showFormMessage('error', 'Please fix the highlighted fields before submitting.');
      return;
    }

    // In a real app this is where a fetch()/API call would send the data.
    // Here we simulate a successful registration for demo purposes.
    showFormMessage(
      'success',
      `Thank you, ${fullNameInput.value.trim()}! Your registration was received — we'll text you at ${phoneInput.value.trim()} when you're needed.`
    );

    registerForm.reset();
  });

  // Clear a field's error the moment the user starts correcting it
  [fullNameInput, ageInput, regBloodGroupSelect, phoneInput, lastDonationInput].forEach((el) => {
    el.addEventListener('input', () => {
      const fieldWrapper = el.closest('.form-field');
      if (fieldWrapper.classList.contains('has-error')) {
        fieldWrapper.classList.remove('has-error');
      }
    });
  });

  /* ------------------------------------------------------------------
     5. FOOTER — DYNAMIC COPYRIGHT YEAR
  ------------------------------------------------------------------ */
  document.getElementById('currentYear').textContent = new Date().getFullYear();

});
