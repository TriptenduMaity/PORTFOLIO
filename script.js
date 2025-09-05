// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const icon = themeToggle.querySelector('i');
  icon.classList.toggle('bx-moon');
  icon.classList.toggle('bx-sun');
});

// Add active nav link
const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
  link.addEventListener('click', function(){
    navLinks.forEach(l=>l.classList.remove('active'));
    this.classList.add('active');
  });
});