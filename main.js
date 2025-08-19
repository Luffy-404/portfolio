const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

  //triggers on scroll PROJECT SECTION
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // For underline
        if (entry.target.classList.contains('underline')) {
          entry.target.classList.add('animate-underline');
        }

        // For project cards
        if (entry.target.classList.contains('project-card')) {
          entry.target.classList.add('visible');
        }
      }
    });
  }, { threshold: 0.2 });

  // Observe underline + project cards
  document.querySelectorAll('.underline, .project-card')
    .forEach(el => observer.observe(el));

