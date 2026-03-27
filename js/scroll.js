document.addEventListener('DOMContentLoaded', function () {
  var backToTopButton = document.getElementById('back-to-top');

  if (backToTopButton) {
    backToTopButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
