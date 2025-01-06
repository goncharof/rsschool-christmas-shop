window.onload = function() {
  document.querySelector('.burger-menu').addEventListener('click', function(t) {
    document.querySelector('.burger-menu').classList.toggle('state-close');
    document.querySelector('nav ul').classList.toggle('active');
    document.body.classList.toggle('nav-open');
  });
}