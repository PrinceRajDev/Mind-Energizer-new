/* Prototype forms — Manpreet Kaur site
   The email forms are not connected to the CRM yet. Instead of sending the
   visitor to an error page, stop the submit and show a short status note.
   Replace each form with the CRM embed once the platform is finalised,
   then remove this script. */
(function () {
  var forms = document.querySelectorAll('form[data-pending]');

  Array.prototype.forEach.call(forms, function (form) {
    var note = document.createElement('p');
    note.className = 'form-note';
    note.setAttribute('role', 'status');
    form.insertAdjacentElement('afterend', note);

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      note.textContent = 'This form is not connected yet.';
    });
  });
})();
