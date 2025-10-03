$(function() {
  // Initialize jQuery UI datepicker for booking check-in
  $("#bCheckIn").datepicker({
    minDate: 0,
    dateFormat: "yy-mm-dd"
  });
});

document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll for internal links (improved: only same-page anchors)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Navbar change on scroll
  const navbar = document.querySelector('.navbar');
  const hero = document.getElementById('hero');
  function checkScroll() {
    if (window.scrollY > (hero ? hero.offsetHeight - 150 : 120)) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  checkScroll();
  window.addEventListener('scroll', checkScroll, { passive: true });

  // Reveal animations
  const revealEls = document.querySelectorAll('.fade-in-up');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Contact form handler
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      if (!name || !email) {
        formAlert.style.display = 'block';
        formAlert.className = 'alert alert-danger';
        formAlert.textContent = 'Please enter your name and a valid email.';
        return;
      }
      formAlert.style.display = 'block';
      formAlert.className = 'alert alert-success';
      formAlert.textContent = 'Thank you! Your inquiry has been sent.';
      contactForm.reset();
    });
  }

  // Booking modal form
  const bookingForm = document.getElementById('bookingForm');
  const bookingMsg = document.getElementById('bookingMsg');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (bookingMsg) bookingMsg.style.display = 'block';
      setTimeout(() => {
        if (window.jQuery) {
          $('#bookingModal').modal('hide'); // Bootstrap 4 way
        } else {
          var modalEl = document.getElementById('bookingModal');
          modalEl.style.display = 'none';
        }
        if (bookingMsg) bookingMsg.style.display = 'none';
        bookingForm.reset();
        const toast = document.createElement('div');
        toast.className = 'p-3 rounded text-white';
        toast.style.position = 'fixed';
        toast.style.bottom = '16px';
        toast.style.right = '16px';
        toast.style.background = 'rgba(7,20,41,0.95)';
        toast.style.boxShadow = '0 8px 30px rgba(2,6,23,0.6)';
        toast.textContent = 'Booking request received — we will contact you soon.';
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3600);
      }, 900);
    });
  }

  // Book Now button
  const bookNowBtn = document.getElementById('bookNowBtn');
  if (bookNowBtn) {
    bookNowBtn.addEventListener('click', () => {
      if (window.jQuery) {
        $('#bookingModal').modal('show');
      } else {
        document.getElementById('bookingModal').style.display = 'block';
      }
    });
  }

  // Global keyboard: Escape to close bootstrap 4 modals
  document.addEventListener('keyup', function (e) {
    if (e.key === 'Escape') {
      if (window.jQuery) {
        $('.modal.show').modal('hide'); // Bootstrap 4 compatible
      } else {
        document.querySelectorAll('.modal.show').forEach(m => {
          m.classList.remove('show');
          m.style.display = 'none';
        });
      }
    }
  });

  // Promo banner close
  const promoBanner = document.getElementById('promoBanner');
  const closeBtn = promoBanner ? promoBanner.querySelector('.btn-close-banner') : null;
  if (promoBanner && closeBtn) {
    closeBtn.addEventListener('click', () => {
      promoBanner.remove();
    });
  }

  // Show flashcard modal on load
  const flashcardModal = document.getElementById('flashcardModal');
  if (flashcardModal) {
    if (window.jQuery) {
      $('#flashcardModal').modal('show');
    } else {
      flashcardModal.classList.add('show');
      flashcardModal.style.display = 'block';
      flashcardModal.setAttribute('aria-modal', 'true');
      flashcardModal.removeAttribute('aria-hidden');
    }

    const flashcardCloseBtn = document.getElementById('flashcardCloseBtn');
    if (flashcardCloseBtn) {
      flashcardCloseBtn.addEventListener('click', () => {
        if (window.jQuery) {
          $('#flashcardModal').modal('hide');
        } else {
          flashcardModal.classList.remove('show');
          flashcardModal.style.display = 'none';
          flashcardModal.setAttribute('aria-hidden', 'true');
          flashcardModal.removeAttribute('aria-modal');
        }
      });
    }
  }
});
