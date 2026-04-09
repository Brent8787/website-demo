// ============================================
// IRONPEAK GYM — script.js
// Minimal JavaScript: navbar, mobile menu,
// contact form, scroll effects
// ============================================


// ---------- 1. STICKY NAVBAR (scroll effect) ----------
// Adds a "scrolled" class to the navbar when the user scrolls down.
// This triggers a slightly more opaque background via CSS.

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ---------- 2. MOBILE MENU TOGGLE ----------
// Shows/hides the navigation links on small screens
// when the hamburger button is clicked.

const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');  // Animates the 3 bars into an X
    navLinks.classList.toggle('open');   // Slides the menu in/out
  });

  // Close the mobile menu when any nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}


// ---------- 3. CONTACT FORM SUBMISSION ----------
// Handles the contact form submit event.
// No backend — just shows a success message after validation.

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent page reload

    // Get the values from the form fields
    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Simple validation: make sure required fields are not empty
    if (!name || !email || !message) {
      alert('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    // Show the success message
    const successMsg = document.getElementById('formSuccess');
    if (successMsg) {
      successMsg.classList.add('show');
    }

    // Disable the submit button to prevent double submissions
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Message Sent!';
      submitBtn.style.opacity = '0.6';
      submitBtn.style.cursor = 'not-allowed';
    }

    // Clear the form fields
    contactForm.reset();
  });
}


// ---------- 4. SMOOTH SCROLL FOR ANCHOR LINKS ----------
// Handles smooth scrolling for any <a href="#..."> links on the page.
// Note: CSS `scroll-behavior: smooth` already handles this for most
// browsers, but this JS version gives extra control.

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href');

    // Make sure it's a real ID (not just "#")
    if (targetId && targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});


// ---------- 5. SIMPLE SCROLL REVEAL ----------
// Fades in elements as they enter the viewport.
// Uses the IntersectionObserver API (modern, no library needed).

const revealElements = document.querySelectorAll(
  '.feature-card, .stat-card, .quote-card, .pricing-card, .exercise-card, .nutrition-card, .contact-info-item'
);

// Add a base style for the animation
revealElements.forEach(el => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Create the observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target); // Animate only once
    }
  });
}, {
  threshold: 0.12 // Trigger when 12% of the element is visible
});

// Observe each element
revealElements.forEach(el => observer.observe(el));
