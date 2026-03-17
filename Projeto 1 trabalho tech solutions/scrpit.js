/**
 * TechSolutions - Script Principal Avançado
 * Funcionalidades: Menu responsivo, scroll suave, animações, parallax, validação
 * Versão: 2.0 - Premium
 */

// =============================================
// CONFIGURAÇÕES GLOBAIS
// =============================================

const config = {
  scrollOffset: 200,
  animationDuration: 600,
  parallaxIntensity: 0.3,
  debounceDelay: 150,
};

// =============================================
// UTILITÁRIOS
// =============================================

/**
 * Função debounce para otimizar performance
 */
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

/**
 * Função throttle para controlar frequência de execução
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Animar número de forma suave
 */
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// =============================================
// MENU RESPONSIVO AVANÇADO
// =============================================

class MobileMenu {
  constructor() {
    this.hamburger = document.querySelector('.hamburger');
    this.navMenu = document.querySelector('.navbar-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.isOpen = false;

    this.init();
  }

  init() {
    if (!this.hamburger) return;

    this.hamburger.addEventListener('click', () => this.toggle());
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.close());
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar-container')) {
        this.close();
      }
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    this.hamburger.classList.add('active');
    this.navMenu.classList.add('active');
  }

  close() {
    this.isOpen = false;
    this.hamburger.classList.remove('active');
    this.navMenu.classList.remove('active');
  }
}

// =============================================
// NAVEGAÇÃO SUAVE E ATIVA
// =============================================

class SmoothScroll {
  constructor() {
    this.navLinks = document.querySelectorAll('a[href^="#"]');
    this.sections = document.querySelectorAll('section[id]');
    this.init();
  }

  init() {
    this.navLinks.forEach(anchor => {
      anchor.addEventListener('click', (e) => this.handleClick(e));
    });

    window.addEventListener('scroll', debounce(() => this.updateActiveLink(), config.debounceDelay));
  }

  handleClick(e) {
    const href = e.currentTarget.getAttribute('href');
    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  updateActiveLink() {
    let current = '';
    
    this.sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.scrollY >= sectionTop - config.scrollOffset) {
        current = section.getAttribute('id');
      }
    });

    this.navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
}

// =============================================
// NAVBAR SCROLL EFFECT
// =============================================

class NavbarScroll {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.lastScrollTop = 0;
    this.init();
  }

  init() {
    window.addEventListener('scroll', throttle(() => this.handleScroll(), 100));
  }

  handleScroll() {
    const scrollTop = window.scrollY;

    if (scrollTop > 50) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }

    this.lastScrollTop = scrollTop;
  }
}

// =============================================
// ANIMAÇÕES AO SCROLL (INTERSECTION OBSERVER)
// =============================================

class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      this.observerOptions
    );

    this.init();
  }

  init() {
    const elementsToAnimate = document.querySelectorAll(
      '.service-card, .team-card, .stat-card, .contact-item, .section-header'
    );

    elementsToAnimate.forEach(el => {
      this.observer.observe(el);
    });
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        this.observer.unobserve(entry.target);
      }
    });
  }
}

// =============================================
// EFEITO PARALLAX AVANÇADO
// =============================================

class ParallaxEffect {
  constructor() {
    this.heroSection = document.querySelector('.hero');
    this.heroContent = this.heroSection?.querySelector('.hero-content');
    this.heroImage = this.heroSection?.querySelector('.hero-image');
    
    if (this.heroSection) {
      this.init();
    }
  }

  init() {
    window.addEventListener('scroll', throttle(() => this.handleScroll(), 50));
  }

  handleScroll() {
    const scrollPosition = window.scrollY;
    const heroTop = this.heroSection.offsetTop;
    const heroHeight = this.heroSection.offsetHeight;
    const heroBottom = heroTop + heroHeight;

    // Apenas aplicar parallax enquanto hero está visível
    if (scrollPosition < heroBottom) {
      const parallaxOffset = (scrollPosition - heroTop) * config.parallaxIntensity;

      if (this.heroContent) {
        this.heroContent.style.transform = `translateY(${parallaxOffset}px)`;
      }

      if (this.heroImage) {
        this.heroImage.style.transform = `translateY(${-parallaxOffset * 0.5}px)`;
      }
    }
  }
}

// =============================================
// ANIMAÇÃO DE CONTADORES
// =============================================

class CounterAnimation {
  constructor() {
    this.counters = document.querySelectorAll('.stat-card i');
    this.observerOptions = {
      threshold: 0.5
    };

    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      this.observerOptions
    );

    this.init();
  }

  init() {
    this.counters.forEach(counter => {
      this.observer.observe(counter);
    });
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        this.observer.unobserve(entry.target);
      }
    });
  }
}

// =============================================
// EFEITO RIPPLE EM BOTÕES
// =============================================

class RippleEffect {
  constructor() {
    this.buttons = document.querySelectorAll('.btn, .service-link, .social-btn');
    this.init();
  }

  init() {
    this.buttons.forEach(button => {
      button.addEventListener('click', (e) => this.createRipple(e, button));
    });
  }

  createRipple(e, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    // Remover ripple anterior se existir
    const existingRipple = button.querySelector('.ripple');
    if (existingRipple) {
      existingRipple.remove();
    }

    button.appendChild(ripple);

    // Remover ripple após animação
    setTimeout(() => ripple.remove(), 600);
  }
}

// =============================================
// VALIDAÇÃO DE FORMULÁRIO
// =============================================

class FormValidator {
  constructor() {
    this.contactForm = document.querySelector('form');
    if (this.contactForm) {
      this.init();
    }
  }

  init() {
    this.contactForm.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  handleSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(this.contactForm);
    const isValid = this.validateForm(formData);

    if (isValid) {
      this.submitForm(formData);
    }
  }

  validateForm(formData) {
    const name = formData.get('name')?.trim() || '';
    const email = formData.get('email')?.trim() || '';
    const message = formData.get('message')?.trim() || '';

    if (name.length < 3) {
      this.showMessage('Nome deve ter pelo menos 3 caracteres', 'error');
      return false;
    }

    if (!this.isValidEmail(email)) {
      this.showMessage('Email inválido', 'error');
      return false;
    }

    if (message.length < 10) {
      this.showMessage('Mensagem deve ter pelo menos 10 caracteres', 'error');
      return false;
    }

    return true;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  submitForm(formData) {
    // Simular envio
    console.log('Formulário enviado:', Object.fromEntries(formData));
    this.showMessage('✓ Mensagem enviada com sucesso!', 'success');
    this.contactForm.reset();
  }

  showMessage(message, type) {
    const messageEl = document.createElement('div');
    messageEl.className = `form-message form-message-${type}`;
    messageEl.textContent = message;
    
    this.contactForm.appendChild(messageEl);

    setTimeout(() => {
      messageEl.style.animation = 'fadeIn 0.3s ease forwards';
    }, 10);

    setTimeout(() => {
      messageEl.style.animation = 'fadeOut 0.3s ease forwards';
      setTimeout(() => messageEl.remove(), 300);
    }, 3000);
  }
}

// =============================================
// LAZY LOADING DE IMAGENS
// =============================================

class LazyLoading {
  constructor() {
    this.images = document.querySelectorAll('img[data-src]');
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      });

      this.images.forEach(img => imageObserver.observe(img));
    }
  }
}

// =============================================
// INJETAR ESTILOS DINÂMICOS
// =============================================

function injectDynamicStyles() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s ease-out;
      pointer-events: none;
    }

    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }

    .form-message {
      padding: 12px 16px;
      border-radius: 8px;
      margin-top: 16px;
      font-weight: 600;
      text-align: center;
    }

    .form-message-success {
      background: #e8f5e9;
      color: #2e7d32;
      border: 1px solid #4caf50;
    }

    .form-message-error {
      background: #ffebee;
      color: #c62828;
      border: 1px solid #f44336;
    }

    .nav-link.active {
      color: var(--primary-color);
    }

    .nav-link.active::before {
      width: 100%;
    }

    /* Smooth transitions */
    * {
      transition: background-color 0.3s ease, color 0.3s ease;
    }
  `;
  document.head.appendChild(style);
}

// =============================================
// PERFORMANCE MONITORING
// =============================================

class PerformanceMonitor {
  constructor() {
    this.init();
  }

  init() {
    if (window.performance && window.performance.timing) {
      window.addEventListener('load', () => {
        this.logPerformance();
      });
    }
  }

  logPerformance() {
    const timing = window.performance.timing;
    const loadTime = timing.loadEventEnd - timing.navigationStart;
    
    console.log(`⏱️ Tempo total de carregamento: ${loadTime}ms`);
    console.log(`✓ Performance otimizada!`);
  }
}

// =============================================
// INICIALIZAÇÃO PRINCIPAL
// =============================================

class App {
  constructor() {
    this.init();
  }

  init() {
    // Aguardar DOM estar pronto
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.start());
    } else {
      this.start();
    }
  }

  start() {
    // Injetar estilos dinâmicos
    injectDynamicStyles();

    // Inicializar módulos
    new MobileMenu();
    new SmoothScroll();
    new NavbarScroll();
    new ScrollAnimations();
    new ParallaxEffect();
    new CounterAnimation();
    new RippleEffect();
    new FormValidator();
    new LazyLoading();
    new PerformanceMonitor();

    console.log('✓ TechSolutions - Aplicação inicializada com sucesso!');
    console.log('✨ Versão: 2.0 Premium');
  }
}

// =============================================
// INICIAR APLICAÇÃO
// =============================================

const app = new App();

// =============================================
// TRATAMENTO GLOBAL DE ERROS
// =============================================

window.addEventListener('error', (event) => {
  console.error('❌ Erro capturado:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('❌ Promise rejection não tratada:', event.reason);
});

// =============================================
// SERVICE WORKER (Opcional - para PWA)
// =============================================

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Descomente para ativar service worker
    // navigator.serviceWorker.register('/sw.js');
  });
}
