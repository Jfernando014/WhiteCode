/**
 * WHITECODE - INTERACTIVE ENGINE (Versión Oficial Unicauca)
 * Funcionalidades:
 * 1. Desenfoque dinámico y progresivo del Hero (Popayán) según el scroll
 * 2. Visor interactivo del equipo con los 6 integrantes oficiales de WhiteCode
 * 3. Selector de políticas corporativas
 * 4. Navegación fluida y detección de sección activa (ScrollSpy)
 * 5. Validación y feedback visual para el formulario de contacto técnico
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

  const maxScroll = window.innerHeight * 0.85;

  function updateBlur() {
    const scrollY = window.scrollY || window.pageYOffset;
    const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    
    const blurAmount = (progress * 16).toFixed(2);
    const overlayBlur = (progress * 10).toFixed(2);
    const scaleAmount = (1.02 + progress * 0.08).toFixed(3);

    document.documentElement.style.setProperty('--hero-blur', `${blurAmount}px`);
    document.documentElement.style.setProperty('--hero-overlay-blur', `${overlayBlur}px`);
    document.documentElement.style.setProperty('--hero-scale', scaleAmount);
  }

  window.addEventListener('scroll', updateBlur, { passive: true });
  updateBlur();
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

    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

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
   3. VISOR INTERACTIVO DEL EQUIPO (6 INTEGRANTES OFICIALES)
   ========================================================================== */
const teamMembers = [
  {
    id: 0,
    officialRole: 'Líder del Proyecto',
    name: 'Juan Fernando Portilla Collazos',
    title: 'Desarrollador de Software & Liderazgo Técnico Full Stack',
    email: 'jfportilla@unicauca.edu.co',
    github: 'https://github.com/Jfernando014',
    portfolio: 'https://bootstrapportfolio-sable.vercel.app/',
    bio: 'Estudiante de 8.° semestre de Ingeniería de Sistemas orientado a la excelencia técnica, arquitectura limpia y liderazgo de equipos. Destaca por su rigor en código limpio, automatización de pruebas y entregas en producción, abarcando diseño de interfaces modernas, backend modular, bases de datos y despliegue con Docker.',
    projects: 'EDS Primax Bellavista (Plataforma Operativa PWA), PiedraAzul (Ganador del curso), ComandasApp (Sector gastronómico), Malla Universitaria (Pensum Unicauca)',
    skills: [
      'TypeScript',
      'Angular & React',
      'Java & Spring Boot',
      'PostgreSQL',
      'Clean Architecture',
      'Docker & CI/CD',
      'Testing & QA (E2E)',
      'UI/UX & Figma'
    ],
    image: 'assets/images/member_juan_fernando.jpg'
  },
  {
    id: 1,
    officialRole: 'Gestor de Calidad',
    name: 'Santiago Alejandro Hurtado Campo',
    title: 'Sistemas Distribuidos, Microservicios & Backend',
    email: 'Santihurtado@unicauca.edu.co',
    github: 'https://github.com',
    portfolio: null,
    bio: 'Estudiante de 8.° semestre con sólida experiencia en proyectos de sistemas distribuidos, arquitecturas desacopladas y aplicaciones web. Aplica buenas prácticas de ingeniería, pruebas automatizadas y criterios rigurosos de accesibilidad y calidad bajo metodologías ágiles Scrum.',
    projects: 'Sistema de Citas Médicas Piedrazul, Sistema Proyectos de Grado Unicauca, Sistema Microservicios de Audio (Java/Go/RabbitMQ), Sistema Distribuido Transporte',
    skills: ['Java', 'Go', 'Python', 'Spring Boot', 'NestJS', 'RabbitMQ', 'PostgreSQL', 'Scrum'],
    image: 'assets/images/member_santiago.jpg'
  },
  {
    id: 2,
    officialRole: 'Interventor del Proyecto',
    name: 'Javier Mauricio Solano Páez',
    title: 'Tecnólogo ADSI & Desarrollador Backend Full Stack',
    email: 'javiersolano@unicauca.edu.co',
    github: 'https://github.com',
    portfolio: null,
    bio: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información y estudiante de Ingeniería de Sistemas. Apasionado por construir soluciones eficientes, mantenibles y orientadas al usuario. Supervisa el cumplimiento de compromisos, análisis de riesgos y control de calidad en WhiteCode.',
    projects: 'Backend Citas Médicas Piedra Azul, Sistema Reservas de Boletería FilmReserve, Sistema de Gestión Terminal de Transportes Popayán',
    skills: ['Spring Boot', 'Laravel', 'Java', 'PHP', 'TypeScript', 'APIs REST', 'MySQL', 'Angular'],
    image: 'assets/images/member_solano.jpg'
  },
  {
    id: 3,
    officialRole: 'Web Master',
    name: 'José Alejandro Rodríguez Dueñas',
    title: 'Arquitecturas Distribuidas, Seguridad & Full Stack',
    email: 'joserodriguezgn@unicauca.edu.co',
    github: 'https://github.com/joserodriguezgn',
    portfolio: null,
    bio: 'Estudiante de 8.° semestre con formación práctica en desarrollo de software backend y frontend, microservicios y streaming distribuido en tiempo real. Gestiona la presencia digital y coherencia arquitectónica de WhiteCode. Certificación de inglés B2.',
    projects: 'Plataforma Streaming y Reacciones de Audio, App Proyectos de Grado (Microservicios), Plataforma Boletería Cines, Citas Médicas Adultos Mayores',
    skills: ['Spring Boot', 'Vue.js', 'React', 'Go', 'Keycloak', 'Docker', 'PostgreSQL', 'Microservicios'],
    image: 'assets/images/member_jose_rodriguez.jpg'
  },
  {
    id: 4,
    officialRole: 'Moderador del Equipo',
    name: 'Nicolle Alexandra Montaño Cifuentes',
    title: 'Frontend, Experiencia de Usuario & Automatización',
    email: 'nicollemontano@unicauca.edu.co',
    github: 'https://github.com',
    portfolio: null,
    bio: 'Estudiante de 8.° semestre con interés en desarrollo de software, análisis de requerimientos y automatización de flujos de trabajo. Facilita las sesiones de planificación y sincronización del equipo para garantizar una comunicación efectiva y el cumplimiento de metas.',
    projects: 'Centro Médico Piedra Azul (Pasantía - Frontend & UX), Automatización de Anteproyectos Académicos Universidad del Cauca',
    skills: ['Angular', 'Spring Boot', 'Tailwind', 'JavaScript', 'HTML/CSS', 'Bases de Datos', 'Microservicios'],
    image: 'assets/images/member_nicolle.jpg'
  },
  {
    id: 5,
    officialRole: 'Secretario del Equipo',
    name: 'José Nicolás Bambague Sánchez',
    title: 'Desarrollo de Software, Bases de Datos & Gestión',
    email: 'josebambague@unicauca.edu.co',
    github: 'https://github.com/nicolas28B',
    portfolio: null,
    bio: 'Estudiante de 8.° semestre con vocación por el desarrollo web, inteligencia artificial y gestión de bases de datos relacionales avanzadas. Administra la documentación oficial, actas de acuerdos y trazabilidad de los proyectos de WhiteCode.',
    projects: 'Sistema Centro Médico Piedrazul (Software III), Sistema de Gestión Empresarial en Java, Modelado y DB Gimnasio en Oracle (Triggers & Vistas)',
    skills: ['Java', 'SQL', 'Oracle DB', 'HTML/CSS', 'Gestión Documental', 'POO', 'Control de Versiones'],
    image: 'assets/images/member_nicolas.jpg'
  }
];

function initTeamShowcase() {
  let currentIndex = 0;
  
  const roleBadge = document.getElementById('team-role-badge');
  const memberName = document.getElementById('team-member-name');
  const memberTitle = document.getElementById('team-member-title');
  const memberBio = document.getElementById('team-member-bio');
  const memberEmail = document.getElementById('team-member-email');
  const memberGithub = document.getElementById('team-member-github');
  const memberProjects = document.getElementById('team-member-projects');
  const memberSkills = document.getElementById('team-skills-list');
  const memberPortrait = document.getElementById('team-member-portrait');
  const memberCounter = document.getElementById('team-member-counter');
  const dots = document.querySelectorAll('.team-dot-btn');
  const prevBtn = document.getElementById('team-prev-btn');
  const nextBtn = document.getElementById('team-next-btn');

  if (!memberName || !memberPortrait) return;

  function renderMember(index) {
    const member = teamMembers[index];

    // Animación suave fade
    memberName.parentElement.classList.add('fade-out');
    memberPortrait.classList.add('fade-out');

    setTimeout(() => {
      roleBadge.textContent = member.officialRole;
      memberName.textContent = member.name;
      memberTitle.textContent = member.title;
      memberBio.textContent = member.bio;
      
      if (memberEmail) {
        const emailSpan = memberEmail.querySelector('span');
        if (emailSpan) {
          emailSpan.textContent = member.email;
        } else {
          memberEmail.textContent = member.email;
        }
        memberEmail.href = `mailto:${member.email}`;
      }
      
      if (memberGithub) {
        memberGithub.href = member.github;
      }

      if (memberProjects) {
        memberProjects.textContent = member.projects;
      }

      if (memberCounter) {
        memberCounter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(teamMembers.length).padStart(2, '0')}`;
      }

      // Renderizar tags de skills
      memberSkills.innerHTML = member.skills
        .map(skill => `<span class="skill-tag">${skill}</span>`)
        .join('');

      memberPortrait.src = member.image;
      memberPortrait.alt = `Fotografía oficial de ${member.name} - WhiteCode`;

      // Actualizar dots
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });

      // Fade in
      memberName.parentElement.classList.remove('fade-out');
      memberPortrait.classList.remove('fade-out');
    }, 140);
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

    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 2a10 10 0 0 1 10 10"></path>
      </svg>
      Enviando consulta...
    `;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();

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
