(() => {
  const menuItems = {
    shop: {
      title: 'Featured collection',
      subtitle: 'Luxury essentials crafted for modern wardrobes, tailored living, and timeless occasions.',
      columns: [
        { title: 'Men', links: [
          { label: 'Suits', href: 'shop.html?category=suits' },
          { label: 'Shirts', href: 'shop.html?category=shirts' },
          { label: 'T-Shirts', href: 'shop.html?category=t-shirts' },
          { label: 'Jeans', href: 'shop.html?category=jeans' },
          { label: 'Trousers', href: 'shop.html?category=trousers' },
          { label: 'Shoes', href: 'shop.html?category=shoes' },
        ] },
        { title: 'Women', links: [
          { label: 'Dresses', href: 'shop.html?category=dresses' },
          { label: 'Tops', href: 'shop.html?category=tops' },
          { label: 'Skirts', href: 'shop.html?category=skirts' },
          { label: 'Handbags', href: 'shop.html?category=handbags' },
          { label: 'Heels', href: 'shop.html?category=heels' },
          { label: 'Beauty', href: 'shop.html?category=beauty' },
        ] },
        { title: 'Kids', links: [
          { label: 'Boys', href: 'shop.html?category=boys' },
          { label: 'Girls', href: 'shop.html?category=girls' },
          { label: 'Shoes', href: 'shop.html?category=kids-shoes' },
          { label: 'School Wear', href: 'shop.html?category=school-wear' },
        ] },
        { title: 'Accessories', links: [
          { label: 'Watches', href: 'shop.html?category=watches' },
          { label: 'Wallets', href: 'shop.html?category=wallets' },
          { label: 'Belts', href: 'shop.html?category=belts' },
          { label: 'Sunglasses', href: 'shop.html?category=sunglasses' },
          { label: 'Jewellery', href: 'shop.html?category=jewellery' },
        ] },
        { title: 'Featured', links: [
          { label: 'Luxury Collection', href: 'shop.html?tag=luxury-collection' },
          { label: 'New Arrivals', href: 'shop.html?tag=new-arrivals' },
          { label: 'Best Sellers', href: 'shop.html?tag=best-sellers' },
          { label: 'Trending Now', href: 'shop.html?tag=trending' },
        ] },
      ],
      image: 'images/hero-fashion.svg',
    },
    tailoring: {
      title: 'Tailoring services',
      subtitle: 'Precision measurements and refined craftsmanship for every silhouette.',
      columns: [
        { title: 'Tailoring', links: [
          { label: 'Custom Tailoring', href: 'services.html#tailoring' },
          { label: 'Alterations', href: 'services.html#alterations' },
          { label: 'Measurements', href: 'services.html#measurements' },
          { label: 'Wedding Wear', href: 'services.html#wedding-wear' },
          { label: 'Corporate Tailoring', href: 'services.html#corporate-tailoring' },
          { label: 'Book Consultation', href: 'contact.html' },
        ] },
      ],
      image: 'images/collection-1.svg',
    },
    uniforms: {
      title: 'Uniform solutions',
      subtitle: 'Premium uniforms for teams, institutions, and luxury hospitality settings.',
      columns: [
        { title: 'Uniforms', links: [
          { label: 'School Uniforms', href: 'shop.html?category=school-uniforms' },
          { label: 'Hospital Uniforms', href: 'shop.html?category=hospital-uniforms' },
          { label: 'Hotel Uniforms', href: 'shop.html?category=hotel-uniforms' },
          { label: 'Security Uniforms', href: 'shop.html?category=security-uniforms' },
          { label: 'Corporate Uniforms', href: 'shop.html?category=corporate-uniforms' },
          { label: 'Sports Uniforms', href: 'shop.html?category=sports-uniforms' },
        ] },
      ],
      image: 'images/about-fashion.svg',
    },
    services: {
      title: 'Services at Bless',
      subtitle: 'Embroidery, printing, branding, styling consultation, and delivery support.',
      columns: [
        { title: 'Service menu', links: [
          { label: 'Embroidery', href: 'services.html#embroidery' },
          { label: 'Printing', href: 'services.html#printing' },
          { label: 'Branding', href: 'services.html#branding' },
          { label: 'Delivery', href: 'services.html#delivery' },
          { label: 'Styling Consultation', href: 'contact.html' },
          { label: 'Gift Packaging', href: 'services.html#gift-packaging' },
        ] },
      ],
      image: 'images/collection-2.svg',
    },
    about: {
      title: 'About Bless',
      subtitle: 'A luxury fashion house built on craftsmanship, confidence, and story-led style.',
      columns: [
        { title: 'The house', links: [
          { label: 'About Us', href: 'about.html' },
          { label: 'Our Story', href: 'about.html#story' },
          { label: 'Mission & Vision', href: 'about.html#mission' },
          { label: 'Testimonials', href: 'about.html#testimonials' },
          { label: 'FAQ', href: 'about.html#faq' },
        ] },
      ],
      image: 'images/collection-3.svg',
    },
    contact: {
      title: 'Contact Bless',
      subtitle: 'Reach out for styling advice, fittings, orders, and appointments.',
      columns: [
        { title: 'Connect', links: [
          { label: 'Contact Us', href: 'contact.html' },
          { label: 'WhatsApp', href: 'https://wa.me/256765687055' },
          { label: 'Call Us', href: 'tel:+256765687055' },
          { label: 'Location', href: 'contact.html' },
          { label: 'Book Appointment', href: 'contact.html' },
        ] },
      ],
      image: 'images/hero-fashion.svg',
    },
  };

  const createMenuPanel = (menuKey) => {
    const data = menuItems[menuKey];
    if (!data) return '';
    const columns = data.columns.map((column) => `
      <div class="mega-panel">
        <h4>${column.title}</h4>
        ${column.links.map((link) => `<a href="${link.href}">${link.label}</a>`).join('')}
      </div>
    `).join('');
    const banner = data.image ? `
      <div class="mega-panel featured-panel">
        <h4>${data.title}</h4>
        <p>${data.subtitle}</p>
        <img src="${data.image}" alt="${data.title}" loading="lazy" />
      </div>
    ` : '';

    return `<div class="mega-menu-grid">${columns}${banner}</div>`;
  };

  const open = (menuKey, panelElement) => {
    if (!panelElement) return;
    panelElement.innerHTML = createMenuPanel(menuKey);
    panelElement.classList.add('open');
    panelElement.setAttribute('aria-hidden', 'false');
  };

  const toggleMobile = (menuKey, drawer) => {
    if (!drawer) return;
    const content = drawer.querySelector('.mobile-accordion-content[data-menu="' + menuKey + '"]');
    if (content) {
      const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';
      content.style.maxHeight = isOpen ? '0px' : `${content.scrollHeight}px`;
    }
  };

  window.MegaMenu = { open, toggleMobile };
})();
