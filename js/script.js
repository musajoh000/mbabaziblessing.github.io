document.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = document.querySelector('.loading-screen');
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.site-nav');
  const themeToggle = document.querySelector('.theme-toggle');
  const backToTop = document.querySelector('.back-to-top');
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const year = document.querySelector('#year');

  if (loadingScreen) {
    window.setTimeout(() => loadingScreen.classList.add('hidden'), 450);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
    });
  }

  if (themeToggle) {
    const savedTheme = localStorage.getItem('bless-theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
      themeToggle.innerHTML = savedTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }

    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', current);
      localStorage.setItem('bless-theme', current);
      themeToggle.innerHTML = current === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
  }

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const revealOnScroll = () => {
    reveals.forEach((element) => {
      const position = element.getBoundingClientRect().top;
      if (position < window.innerHeight - 120) {
        element.classList.add('visible');
      }
    });
  };

  window.addEventListener('scroll', () => {
    revealOnScroll();
    backToTop?.classList.toggle('visible', window.scrollY > 500);
  });

  revealOnScroll();

  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const button = form.querySelector('button');
      const email = input?.value?.trim();
      if (!email) return;
      if (button) button.disabled = true;
      try {
        await fetch('http://localhost:3030/api/newsletter', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email })
        });
        if (button) button.textContent = 'Subscribed';
        input.value = '';
      } catch (err) {
        console.error(err);
        if (button) button.textContent = 'Try again';
      } finally {
        if (button) button.disabled = false;
      }
    });
  });

  document.querySelectorAll('.contact-form').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      const button = form.querySelector('button');
      if (button) button.disabled = true;
      try {
        await fetch('http://localhost:3030/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (button) button.textContent = 'Request sent';
        form.reset();
      } catch (err) {
        console.error(err);
        if (button) button.textContent = 'Try again';
      } finally {
        if (button) button.disabled = false;
      }
    });
  });

  const counters = document.querySelectorAll('[data-count]');
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute('data-count'));
    let current = 0;
    const step = target / 40;
    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.round(current).toString();
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toString();
      }
    };
    update();
  });

  const loadNavbarLoaderScript = () => {
    if (document.querySelector('script[src="js/navbar-loader.js"]')) return;
    const script = document.createElement('script');
    script.src = 'js/navbar-loader.js';
    script.async = false;
    document.body.appendChild(script);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadNavbarLoaderScript);
  } else {
    loadNavbarLoaderScript();
  }
});
