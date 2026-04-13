// ===================================
// JavaScript - Navigation & Utilities
// ===================================

document.addEventListener('DOMContentLoaded', function() {
  // Highlight current navigation link
  highlightCurrentPage();
  
  // Smooth scroll for anchor links
  setupSmoothScroll();
  
  // Mobile menu toggle if needed
  setupMobileMenu();

  // Back to top button
  setupBackToTop();

  // Scroll spy for sidebar
  setupScrollSpy();
});

// Highlight current page in navigation
function highlightCurrentPage() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav .nav-links a');
  
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || 
        (currentPath === '' && linkPath === 'index.html') ||
        (currentPath === 'index.html' && linkPath === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Smooth scroll for anchor links
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        // Account for sticky header
        const headerOffset = 100;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Mobile menu toggle
function setupMobileMenu() {
  // Simple implementation - can be enhanced
  const menuToggle = document.querySelector('.menu-toggle');
  const navUl = document.querySelector('nav ul');
  
  if (menuToggle && navUl) {
    menuToggle.addEventListener('click', function() {
      navUl.classList.toggle('show');
    });
  }
}

// Back to top button
function setupBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// Scroll spy for sidebar
function setupScrollSpy() {
  const sections = document.querySelectorAll('article[id]');
  const navLinks = document.querySelectorAll('.sidebar a[href^="#"]');
  
  if (sections.length === 0 || navLinks.length === 0) return;

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150; // Offset for header
      const sectionHeight = section.clientHeight;
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Toggle code blocks
function toggleCode(button) {
  const content = button.nextElementSibling;
  const isHidden = content.classList.contains('code-hidden');
  
  if (isHidden) {
    content.classList.remove('code-hidden');
    button.classList.add('active');
    button.textContent = 'Ocultar Código';
  } else {
    content.classList.add('code-hidden');
    button.classList.remove('active');
    button.textContent = 'Mostrar Código Python';
  }
}
