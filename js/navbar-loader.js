const loadNavbar = async () => {
  try {
    const response = await fetch('components/navbar.html');
    if (!response.ok) {
      throw new Error('Unable to load navbar component');
    }
    const html = await response.text();
    const temp = document.createElement('div');
    temp.innerHTML = html.trim();
    const header = temp.firstElementChild;
    if (header) {
      const body = document.body;
      const target = body.querySelector('.loading-screen') || body.firstElementChild;
      body.insertBefore(header, target?.nextSibling || body.firstChild);
      body.classList.add('navbar-loaded');
    }

    const loadScript = (src) => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });

    await loadScript('js/mega-menu.js');
    await loadScript('js/navbar.js');
    window.Navbar?.init();
  } catch (error) {
    console.error('Navbar loader error:', error);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadNavbar);
} else {
  loadNavbar();
}
