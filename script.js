// ── Navigation & Page Routing ──

const navLinks = document.querySelectorAll('.nav-links a');
const pages = document.querySelectorAll('.page');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

function navigateTo(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  navLinks.forEach(l => l.classList.remove('active'));
  const page = document.getElementById(pageId);
  if (page) page.classList.add('active');
  const link = document.querySelector(`.nav-links a[data-page="${pageId}"]`);
  if (link) link.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (navMenu.classList.contains('open')) navMenu.classList.remove('open');
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

hamburger.addEventListener('click', () => navMenu.classList.toggle('open'));

document.addEventListener('click', e => {
  const target = e.target.closest('[data-goto]');
  if (target) navigateTo(target.dataset.goto);
});

// ── Menu Tabs ──

const tabBtns = document.querySelectorAll('.tab-btn');
const menuGrid = document.getElementById('menuGrid');

const menuData = {
  breads: [
    { icon: '🍞', name: 'Classic Sourdough', desc: 'Slow-fermented, crispy crust', price: '₹180' },
    { icon: '🫓', name: 'Whole Wheat Loaf', desc: 'Nutty, wholesome & hearty', price: '₹150' },
    { icon: '🥖', name: 'Garlic Herb Baguette', desc: 'Buttery, golden & fragrant', price: '₹120' },
    { icon: '🍞', name: 'Multigrain Bread', desc: 'Seeds, grains & oats', price: '₹170' },
    { icon: '🫓', name: 'Pav (Dinner Rolls)', desc: 'Soft, pillowy classic pav', price: '₹80' },
    { icon: '🥐', name: 'Butter Croissant', desc: 'Flaky, laminated perfection', price: '₹90' },
  ],
  cakes: [
    { icon: '🎂', name: 'Black Forest Cake', desc: 'Cherries, cream & chocolate', price: '₹650' },
    { icon: '🍰', name: 'Mango Cream Cake', desc: 'Alphonso mango, fresh cream', price: '₹580' },
    { icon: '🍫', name: 'Chocolate Truffle', desc: 'Rich ganache & dark cocoa', price: '₹700' },
    { icon: '🎂', name: 'Red Velvet Cake', desc: 'Cream cheese frosting', price: '₹620' },
    { icon: '🍰', name: 'Eggless Vanilla Cake', desc: 'Light & fluffy classic', price: '₹480' },
    { icon: '🎂', name: 'Custom Birthday Cake', desc: 'Design your dream cake', price: '₹999+' },
  ],
  pastries: [
    { icon: '🥐', name: 'Almond Danish', desc: 'Flaky pastry, almond cream', price: '₹110' },
    { icon: '🧁', name: 'Chocolate Éclair', desc: 'Choux pastry & rich cream', price: '₹95' },
    { icon: '🥧', name: 'Apple Turnover', desc: 'Caramelized spiced apples', price: '₹130' },
    { icon: '🍩', name: 'Cream Puff', desc: 'Light choux, whipped cream', price: '₹85' },
    { icon: '🧁', name: 'Fruit Tart', desc: 'Custard, fresh seasonal fruit', price: '₹160' },
    { icon: '🥐', name: 'Pain au Chocolat', desc: 'Dark chocolate in croissant', price: '₹105' },
  ],
  cookies: [
    { icon: '🍪', name: 'Classic Choco Chip', desc: 'Crispy edges, gooey center', price: '₹40' },
    { icon: '🍪', name: 'Nankhatai', desc: 'Traditional Indian shortbread', price: '₹30' },
    { icon: '🍪', name: 'Oatmeal Raisin', desc: 'Wholesome & chewy', price: '₹45' },
    { icon: '🍪', name: 'Butter Cookies', desc: 'Melt-in-mouth classic', price: '₹35' },
    { icon: '🍪', name: 'Coconut Macaroon', desc: 'Toasted coconut delight', price: '₹50' },
    { icon: '🍪', name: 'Snickerdoodle', desc: 'Cinnamon sugar rolled', price: '₹45' },
  ],
  drinks: [
    { icon: '☕', name: 'Filter Coffee', desc: 'South Indian style, strong', price: '₹60' },
    { icon: '🧋', name: 'Cold Brew', desc: 'Smooth & refreshing', price: '₹120' },
    { icon: '🍵', name: 'Masala Chai', desc: 'Spiced milk tea classic', price: '₹50' },
    { icon: '🥤', name: 'Fresh Fruit Shake', desc: 'Seasonal fruits & milk', price: '₹90' },
    { icon: '🍫', name: 'Hot Chocolate', desc: 'Belgian chocolate, thick', price: '₹110' },
    { icon: '🥛', name: 'Bun Maska + Chai', desc: 'Bakery classic combo', price: '₹70' },
  ]
};

function renderMenu(category) {
  const items = menuData[category];
  menuGrid.innerHTML = items.map(item => `
    <div class="menu-item">
      <div class="menu-item-icon">${item.icon}</div>
      <div class="menu-item-info">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <span class="menu-item-price">${item.price}</span>
      </div>
    </div>
  `).join('');
}

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.cat);
  });
});

renderMenu('breads');

// ── Contact Form ──

const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    contactForm.style.display = 'none';
    formSuccess.style.display = 'block';
    setTimeout(() => {
      contactForm.style.display = 'block';
      formSuccess.style.display = 'none';
      contactForm.reset();
    }, 4000);
  });
}

// ── Init ──
navigateTo('home');
