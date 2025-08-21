// Mobile navigation toggle
document.getElementById('burger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('active');
});

// Optional: Add fade-in animation
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.glass');
  sections.forEach((sec, i) => {
    sec.style.opacity = 0;
    sec.style.transform = "translateY(20px)";
    setTimeout(() => {
      sec.style.transition = "all 0.6s ease-out";
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }, i * 200);
  });
});
