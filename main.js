document.addEventListener('DOMContentLoaded', () => {

  // ----------------------------------------------------
  // 1. EFECTO TYPEWRITER (TEXTO DINÁMICO)
  // ----------------------------------------------------
  const roles = [
    "Full Stack Developer",
    "Salesforce Developer",
    "Backend Engineer",
    "Java & Web Specialist"
    
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 50;    // Velocidad al escribir (ms)
  const deletingSpeed = 50;   // Velocidad al borrar (ms)
  const delayNext = 1500;     // Tiempo de pausa con la palabra completa (ms)

  function typeEffect() {
    const roleElement = document.getElementById("dynamic-role");
    if (!roleElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      // Borrando caracteres
      roleElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Escribiendo caracteres
      roleElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let currentSpeed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      // Palabra completa -> Pausa antes de borrar
      currentSpeed = delayNext;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Palabra borrada -> Siguiente rol
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      currentSpeed = 500; // Breve pausa antes de la siguiente palabra
    }

    setTimeout(typeEffect, currentSpeed);
  }

  // Iniciar el efecto Typewriter
  setTimeout(typeEffect, 600);

  // ----------------------------------------------------
  // 2. FORMULARIO DE CONTACTO (PREPARADO PARA SPRING BOOT)
  // ----------------------------------------------------
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const submitBtn = this.querySelector('button[type="submit"]');
      const originalBtnContent = submitBtn.innerHTML;

      // Extraer datos del formulario
      const formData = {
        nombre: this.querySelector('input[type="text"]').value,
        email: this.querySelector('input[type="email"]').value,
        mensaje: this.querySelector('textarea').value
      };

      // Estado Visual: Cargando
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        Enviando...
      `;

      try {
       

        // Simulación de latencia de red (1.2 segundos)
        await new Promise((resolve) => setTimeout(resolve, 1200));

        // Feedback positivo
        showFormAlert('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.', 'success');
        this.reset();

      } catch (error) {
        // Feedback de error
        showFormAlert('Ocurrió un error al enviar el mensaje. Inténtalo de nuevo.', 'danger');
      } finally {
        // Restablecer botón
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
      }
    });
  }

  // Helper para mostrar alertas elegantes en pantalla
  function showFormAlert(message, type) {
    let alertContainer = document.getElementById('formAlertContainer');
    
    // Si no existe el contenedor en la tarjeta, se crea dinámicamente
    if (!alertContainer) {
      alertContainer = document.createElement('div');
      alertContainer.id = 'formAlertContainer';
      alertContainer.className = 'mt-3';
      contactForm.appendChild(alertContainer);
    }

    alertContainer.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show border-0 shadow-lg text-white ${type === 'success' ? 'bg-success' : 'bg-danger'} bg-opacity-75" role="alert">
        <i class="bi ${type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2"></i>
        ${message}
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;

    // Auto-destruir la alerta después de 5 segundos
    setTimeout(() => {
      const alertElement = alertContainer.querySelector('.alert');
      if (alertElement) {
        const alertInstance = bootstrap.Alert.getOrCreateInstance(alertElement);
        if (alertInstance) alertInstance.close();
      }
    }, 5000);
  }

  // ----------------------------------------------------
  // 3. CAMBIO DE ESTILO DE NAVBAR AL HACER SCROLL
  // ----------------------------------------------------
  const navbar = document.querySelector('.custom-navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg', 'border-bottom-0');
      } else {
        navbar.classList.remove('shadow-lg', 'border-bottom-0');
      }
    });
  }

  // ----------------------------------------------------
  // 4. AUTO-CERRAR MENÚ MOBILE AL HACER CLIC EN UN ENLACE
  // ----------------------------------------------------
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .navbar-nav .btn');
  const navbarCollapse = document.getElementById('navbarNav');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

});