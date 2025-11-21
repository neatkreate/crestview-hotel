document.addEventListener('DOMContentLoaded', () => {
  try {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    // Setup hamburger only if elements exist on the page
    if (hamburger && navLinks) {
      function openMenu() {
        navLinks.classList.add('show');
        hamburger.setAttribute('aria-expanded', 'true');
      }

      function closeMenu() {
        navLinks.classList.remove('show');
        hamburger.setAttribute('aria-expanded', 'false');
      }

      hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navLinks.classList.contains('show')) {
          closeMenu();
        } else {
          openMenu();
        }
      });

      // Close the menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
          if (navLinks.classList.contains('show')) closeMenu();
        }
      });

      // Close on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Esc') {
          if (navLinks.classList.contains('show')) closeMenu();
        }
      });
    } else {
      // Not every page includes the header/hamburger (e.g., `rooms.html`).
      // Guarding prevents errors that would stop other scripts from running.
      console.debug('Hamburger/menu not present on this page — skipping menu setup.');
    }

    // Room filter: only run if the select exists
    const roomTypeSelect = document.getElementById('room-type');
    const roomCards = document.querySelectorAll('.room-card[data-type]');

    const applyFilter = () => {
      if (!roomTypeSelect) return;
      const selected = roomTypeSelect.value;
      roomCards.forEach(card => {
        const type = card.getAttribute('data-type');
        if (selected === 'all' || selected === type) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    };

    if (roomTypeSelect) {
      if (roomCards.length > 0) {
        roomTypeSelect.addEventListener('change', applyFilter);
        // Apply initial filter based on the current selection
        applyFilter();
      } else {
        console.debug('No room cards with data-type found — filter will be a no-op.');
        // still attach a no-op listener to keep behavior consistent
        roomTypeSelect.addEventListener('change', () => {});
      }
    }
  } catch (err) {
    console.error('Error initializing site scripts:', err);
  }
});
const detailButtons = document.querySelectorAll('.details-button');
const modals = document.querySelectorAll('.room-modal');
const closeButtons = document.querySelectorAll('.close-button');

detailButtons.forEach(button => {
  button.addEventListener('click', () => {
    const modalId = button.getAttribute('data-modal');
    document.getElementById(modalId).style.display = 'flex';
  });
});

closeButtons.forEach(button => {
  button.addEventListener('click', () => {
    button.closest('.room-modal').style.display = 'none';
  });
});

window.addEventListener('click', (e) => {
  modals.forEach(modal => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});