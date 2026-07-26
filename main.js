document.addEventListener('DOMContentLoaded', () => {
document.querySelectorAll('.btn-proyect, .btn-contact, .btn-cv').forEach(button => {
  button.addEventListener('mousemove', (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Inclina el botón ligeramente hacia donde está el cursor
    button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.04)`;
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = 'translate(0px, 0px) scale(1)';
  });
});
  // ----------------------------------------------------
  // 1. EFECTO TYPEWRITER (TEXTO DINÁMICO)
  // ----------------------------------------------------
  const roles = [
    "Java Full Stack Developer",
    "Backend & Java Engineer",
    "Salesforce Developer (Apex & LWC)"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 50;     // Velocidad al escribir (ms)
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
      currentSpeed = delayNext;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      currentSpeed = 500; 
    }

    setTimeout(typeEffect, currentSpeed);
  }

  // Iniciar el efecto Typewriter
  setTimeout(typeEffect, 600);


  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const submitBtn = this.querySelector('button[type="submit"]');
      const originalBtnContent = submitBtn.innerHTML;

      const formData = {
        nombre: this.querySelector('input[type="text"]').value,
        email: this.querySelector('input[type="email"]').value,
        mensaje: this.querySelector('textarea').value
      };

      
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        Enviando...
      `;

      try {
        await new Promise((resolve) => setTimeout(resolve, 1200));

        showFormAlert('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.', 'success');
        this.reset();

      } catch (error) {
        showFormAlert('Ocurrió un error al enviar el mensaje. Inténtalo de nuevo.', 'danger');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
      }
    });
  }

  // Helper para mostrar alertas elegantes en pantalla
  function showFormAlert(message, type) {
    let alertContainer = document.getElementById('formAlertContainer');
    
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


  const blogArticles = {
    blog1: {
      title: "Reflexión de mi camino como desarrollador Java",
      content: `
        <p class="text-white fw-bold fs-5 mb-3">Del código a la arquitectura</p>
        <p class="text-light opacity-75">Aprender Java empezó como un ejercicio de sintaxis, pero se convirtió en una disciplina de diseño de sistemas. El verdadero salto en mi perfil ocurrió cuando dejé de enfocarme solo en que el código funcionara y empecé a preocuparme por <strong>cómo escala</strong>: aplicar principios SOLID, estructurar arquitecturas limpias y diseñar APIs RESTful robustas con Spring Boot conectadas a bases de datos relacionales.</p>
        <p class="text-light opacity-75">Uno de mis mayores aprendizajes ha sido dominar la integración entre capas, la inyección de dependencias y el manejo eficiente del flujo de datos para evitar acoplamientos innecesarios.</p>
        <p class="text-light opacity-75"><strong>Mi enfoque a futuro:</strong> Seguir profundizando en la arquitectura de microservicios, securización avanzada con Spring Security y despliegues en la nube, asegurando que cada línea de código responda a un objetivo claro del negocio.</p>
      `
    },
    blog2: {
      title: "Spring Boot + PostgreSQL vs. Salesforce Apex: Dos mundos, la misma lógica",
      content: `
        <p class="text-white fw-bold fs-5 mb-3">Sinergia entre Backend tradicional y la Nube Enterprise</p>
        <p class="text-light opacity-75">Trabajar simultáneamente en el desarrollo backend tradicional y en la nube de Salesforce me dio una perspectiva técnica muy clara: <strong>la buena orientación a objetos trasciende cualquier plataforma</strong>. En Spring Boot diseñamos capas de servicio, controladores y repositorios para SQL; en Salesforce Apex replicamos esa misma separación de responsabilidades (<em>Domain & Service Layer</em>) sobre SOQL.</p>
        <p class="text-light opacity-75">Dominar los fundamentos de Java me permitió adaptarme con total naturalidad a Apex y Lightning Web Components (LWC). La diferencia real radica en el entorno: trabajar en Salesforce exige una disciplina rigurosa para optimizar consultas y construir código altamente eficiente que respete los <em>governor limits</em> de la plataforma.</p>
      `
    },
    blog3: {
      title: "Lecciones aprendidas desarrollando software en tiempo récord",
      content: `
        <p class="text-white fw-bold fs-5 mb-3">Trabajo en equipo, priorización y arquitectura ágil</p>
        <p class="text-light opacity-75">El desarrollo bajo presión en bootcamps y hackathons me enseñó que la calidad del código depende directamente de la claridad del equipo. En entornos de alta velocidad, el mayor riesgo no es el tiempo, sino la falta de alineación entre el Frontend y el Backend.</p>
        <p class="text-light opacity-75"><strong>Mi mayor lección técnica:</strong> Definir el contrato de API desde el día uno (usando OpenAPI/Swagger). Diseñar los endpoints y datos simulados (<em>mocks</em>) antes de tirar código permite que el equipo de UI y el de Backend trabajen en paralelo sin bloquearse, reduciendo drásticamente los cuellos de botella y asegurando entregas funcionales a tiempo.</p>
      `
    }
  };

  window.openBlogModal = function (articleId) {
    const article = blogArticles[articleId];
    if (article) {
      document.getElementById('blogModalLabel').innerText = article.title;
      
      const modalBody = document.getElementById('blogModalBody');
      modalBody.innerHTML = article.content;

      const modalElement = document.getElementById('blogModal');
      if (modalElement) {
        const blogModal = bootstrap.Modal.getOrCreateInstance(modalElement);
        blogModal.show();
      }
    }
  };

});