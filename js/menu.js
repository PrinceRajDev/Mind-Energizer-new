/* Mobile menu toggle — Manpreet Kaur site
   Without JavaScript the menu falls back to a sideways-scrolling row. */
(function () {
  var button = document.querySelector('.menu-toggle');
  var nav = document.getElementById('main-nav');
  if (!button || !nav) return;

  var desktop = window.matchMedia('(min-width: 861px)');

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('.menu-label').textContent = open ? 'Close menu' : 'Menu';
    nav.classList.toggle('is-open', open);
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  // Close after choosing a link (needed for same-page links such as #letter)
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  // Escape closes the menu and returns focus to the button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });

  // Reset when the screen grows to desktop width
  desktop.addEventListener('change', function (event) {
    if (event.matches) setOpen(false);
  });
})();
