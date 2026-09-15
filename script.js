/**
 * WHITECODE - INTERACTIVE ENGINE
 * Funcionalidades:
 * 1. Desenfoque dinámico y progresivo del Hero (Panorámica de Popayán) según el scroll
 * 2. Visor interactivo del equipo con rotación fluida de perfiles técnicos
 * 3. Navegación fluida y detección de sección activa (ScrollSpy)
 * 4. Validación y feedback visual para el formulario de contacto técnico
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroScrollBlur();
  initNavbarBehavior();
  initTeamShowcase();
  initContactForm();
  initSmoothScroll();
});

/* ==========================================================================
   1. HERO SCROLL BLUR PROGRESSION (POPAYÁN HERO EFFECT)
   ========================================================================== */
function initHeroScrollBlur() {
  const heroSection = document.getElementById('hero');
  if (!heroSection) return;

  const maxScroll = window.innerHeight * 0.85; // Alcance completo del efecto blur

  function updateBlur() {
    const scrollY = window.scrollY || window.pageYOffset;
    
    // Proporción de 0 a 1
    const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    
    // Desenfoque de 0px a 16px en la imagen y de 0px a 12px en el overlay
    const blurAmount = (progress * 16).toFixed(2);
    const overlayBlur = (progress * 10).toFixed(2);
    const scaleAmount = (1.02 + progress * 0.08).toFixed(3);

    document.documentElement.style.setProperty('--hero-blur', `${blurAmount}px`);
    document.documentElement.style.setProperty('--hero-overlay-blur', `${overlayBlur}px`);
    document.documentElement.style.setProperty('--hero-scale', scaleAmount);
  }

  window.addEventListener('scroll', updateBlur, { passive: true });
  updateBlur(); // Inicializar estado
}

/* ==========================================================================
   2. NAVBAR SCROLL & ACTIVE LINK DETECTION
   ========================================================================== */
function initNavbarBehavior() {
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Sombra y opacidad extra al hacer scroll
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // ScrollSpy para marcar el link activo
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   3. VISOR INTERACTIVO DEL EQUIPO (TEAM SHOWCASE)
   ========================================================================== */
const teamMembers = [
  {
    id: 0,
    roleCategory: 'Liderazgo & Arquitectura',
    name: 'Juan Fernando Hurtado',
    title: 'Arquitecto Líder de Software & Full Stack',
    bio: 'Especialista en diseño de arquitecturas escalables, Clean Architecture y sistemas distribuidos. Apasionado por la elegancia de la ingeniería limpia y la creación de soluciones sólidas concebidas desde la Ciudad Blanca con alcance internacional.',
    skills: ['Clean Architecture', 'Python', 'TypeScript', 'React', 'Docker', 'PostgreSQL', 'Microservicios'],
    image: 'assets/images/member_lead.jpg'
  },
  {
    id: 1,
    roleCategory: 'Diseño & Frontend Moderno',
    name: 'Andrea Gómez',
    title: 'Especialista Frontend & UI Engineering',
    bio: 'Dedicada al desarrollo de interfaces de usuario modernas, accesibles y de altísimo rendimiento. Con un enfoque meticuloso en tipografía, estética visual, patrones de diseño modulares y microinteracciones fluidas.',
    skills: ['React / Next.js', 'TypeScript', 'CSS Vanilla & Design Systems', 'Web Performance', 'Figma', 'Jest'],
    image: 'assets/images/member_frontend.jpg'
  },
  {
    id: 2,
    roleCategory: 'Infraestructura & Datos',
    name: 'Camilo Meneses',
    title: 'Ingeniero Backend & Cloud DevOps',
    bio: 'Experto en desarrollo de microservicios de baja latencia, observabilidad y despliegues elásticos en la nube. Optimiza flujos de integración continua (CI/CD) para garantizar disponibilidad y robustez en entornos de alta demanda.',
    skills: ['Go', 'Spring Boot', 'AWS & Cloud Native', 'Kubernetes', 'CI/CD Pipelines', 'Redis', 'Kafka'],
    image: 'assets/images/member_backend.jpg'
  }
];

function initTeamShowcase() {
  let currentIndex = 0;
  
  const roleBadge = document.getElementById('team-role-badge');
  const memberName = document.getElementById('team-member-name');
  const memberTitle = document.getElementById('team-member-title');
  const memberBio = document.getElementById('team-member-bio');
  const memberSkills = document.getElementById('team-skills-list');
  const memberPortrait = document.getElementById('team-member-portrait');
  const dots = document.querySelectorAll('.team-dot-btn');
  const prevBtn = document.getElementById('team-prev-btn');
  const nextBtn = document.getElementById('team-next-btn');

  if (!memberName || !memberPortrait) return;

  function renderMember(index) {
    const member = teamMembers[index];

    // Efecto de fade out
    memberName.parentElement.classList.add('fade-out');
    memberPortrait.classList.add('fade-out');

    setTimeout(() => {
      roleBadge.textContent = member.roleCategory;
      memberName.textContent = member.name;
      memberTitle.textContent = member.title;
      memberBio.textContent = member.bio;

      // Renderizar tags de skills
      memberSkills.innerHTML = member.skills
        .map(skill => `<span class="skill-tag">${skill}</span>`)
        .join('');

      memberPortrait.src = member.image;
      memberPortrait.alt = `Fotografía de ${member.name} - WhiteCode`;

      // Actualizar dots
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });

      // Fade in
      memberName.parentElement.classList.remove('fade-out');
      memberPortrait.classList.remove('fade-out');
    }, 150);
  }

  // Event Listeners
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + teamMembers.length) % teamMembers.length;
      renderMember(currentIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % teamMembers.length;
      renderMember(currentIndex);
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const targetIndex = parseInt(e.target.dataset.index, 10);
      if (!isNaN(targetIndex) && targetIndex !== currentIndex) {
        currentIndex = targetIndex;
        renderMember(currentIndex);
      }
    });
  });

  // Render inicial
  renderMember(0);
}

/* ==========================================================================
   4. FORMULARIO DE CONTACTO TÉCNICO
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('technical-contact-form');
  const toast = document.getElementById('toast-notification');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Estado cargando
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 2a10 10 0 0 1 10 10"></path>
      </svg>
      Enviando consulta...
    `;

    setTimeout(() => {
      // Éxito simulado
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();

      // Mostrar Toast
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 4500);
      }
    }, 900);
  });
}

/* ==========================================================================
   5. NAVEGACIÓN SUAVE (SMOOTH SCROLL)
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;

      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
