const menu = document.querySelector('#menu-icon');
const navbar = document.querySelector('#navbar');
const closeBtn = document.querySelector('#close-btn');

menu.addEventListener('click', () => {
  navbar.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  navbar.classList.remove('active');
});