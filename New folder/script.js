// --- Data ---
const CATEGORIES = ['All', 'Electronics', 'Home', 'Fashion', 'Lifestyle'];

const PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Analog Watch",
    price: 199.00,
    category: "Fashion",
    image: "https://picsum.photos/id/175/800/800",
    description: "A timeless piece for the modern individual. Crafted with precision mechanics and a genuine leather strap.",
    features: ["Genuine Leather Strap", "Water Resistant 50m", "Sapphire Crystal Glass"],
    rating: 4.8
  },
  {
    id: 2,
    name: "Noise-Cancelling Headphones",
    price: 349.00,
    category: "Electronics",
    image: "https://picsum.photos/id/1/800/800",
    description: "Immerse yourself in pure sound. Our latest noise-cancelling technology blocks out the world.",
    features: ["Active Noise Cancellation", "30-hour Battery Life", "Fast Charging"],
    rating: 4.9
  },
  {
    id: 3,
    name: "Ceramic Coffee Set",
    price: 89.00,
    category: "Home",
    image: "https://picsum.photos/id/30/800/800",
    description: "Elevate your morning ritual. Hand-crafted ceramic set designed for the perfect brew.",
    features: ["Handcrafted Ceramic", "Dishwasher Safe", "Heat Retaining"],
    rating: 4.7
  },
  {
    id: 4,
    name: "Vintage Film Camera",
    price: 599.00,
    category: "Electronics",
    image: "https://picsum.photos/id/250/800/800",
    description: "Capture moments with soul. Refurbished vintage camera with reliable modern mechanics.",
    features: ["35mm Film Format", "Manual Focus", "f/1.8 Lens Included"],
    rating: 4.6
  },
  {
    id: 5,
    name: "Organic Cotton Tote",
    price: 45.00,
    category: "Lifestyle",
    image: "https://picsum.photos/id/20/800/800",
    description: "Sustainable style for everyday use. Made from 100% organic cotton.",
    features: ["100% Organic Cotton", "Reinforced Handles", "Interior Pocket"],
    rating: 4.5
  },
  {
    id: 6,
    name: "Modern Desk Lamp",
    price: 129.00,
    category: "Home",
    image: "https://picsum.photos/id/35/800/800",
    description: "Illuminate your workspace with style. Sleek LED desk lamp with adjustable brightness.",
    features: ["Adjustable Brightness", "Touch Controls", "USB Charging Port"],
    rating: 4.8
  }
];

// --- State ---
let cart = JSON.parse(localStorage.getItem('lumina_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('lumina_wishlist') || '[]');
let currentFilter = 'All';
let isDownloading = false;
let isProductLoading = false;

function saveState() {
  localStorage.setItem('lumina_cart', JSON.stringify(cart));
  localStorage.setItem('lumina_wishlist', JSON.stringify(wishlist));
  updateCounters();
}

// --- Utilities ---
const $ = (id) => document.getElementById(id);
const render = (containerId, html) => {
  $(containerId).innerHTML = html;
  if (window.lucide) {
    window.lucide.createIcons();
  }
};

// --- Project Download / Export Logic ---
async function downloadProject() {
  if (isDownloading) return;
  isDownloading = true;
  renderNavbar(); // Update UI to show zipping state
  
  try {
    const JSZip = (await import('jszip')).default;
    const saveAs = (await import('file-saver')).default;
    
    const zip = new JSZip();

    // Fetch existing files content
    const indexContent = await fetch('index.html').then(r => r.text());
    const styleContent = await fetch('style.css').then(r => r.text());
    const scriptContent = await fetch('script.js').then(r => r.text());

    // Add files to ZIP
    zip.file("index.html", indexContent);
    zip.file("style.css", styleContent);
    zip.file("script.js", scriptContent);
    
    const assets = zip.folder("assets");
    assets.file("readme.txt", "Images are loaded from remote URLs in this demo.");

    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, "lumina-luxe-static.zip");
  } catch (err) {
    console.error("Export failed:", err);
    alert("Project export failed. Please check your connection.");
  } finally {
    isDownloading = false;
    renderNavbar();
  }
}

// --- Actions ---
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveState();
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveState();
  renderCart();
}

function toggleWishlist(productId) {
  const exists = wishlist.some(p => p.id === productId);
  if (exists) {
    wishlist = wishlist.filter(p => p.id !== productId);
  } else {
    const product = PRODUCTS.find(p => p.id === productId);
    wishlist.push(product);
  }
  saveState();
  router();
}

function updateCounters() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishCount = wishlist.length;
  
  const cartBadges = document.querySelectorAll('.cart-count');
  const wishBadges = document.querySelectorAll('.wish-count');
  
  cartBadges.forEach(b => {
    b.textContent = cartCount;
    b.classList.toggle('hidden', cartCount === 0);
  });
  wishBadges.forEach(b => {
    b.textContent = wishCount;
    b.classList.toggle('hidden', wishCount === 0);
  });
}

// --- Sidebar Control ---
function openCart() {
  $('cart-overlay').classList.remove('hidden');
  setTimeout(() => {
    $('cart-sidebar').classList.remove('translate-x-full');
  }, 10);
  renderCart();
}

function closeCart() {
  $('cart-sidebar').classList.add('translate-x-full');
  setTimeout(() => {
    $('cart-overlay').classList.add('hidden');
  }, 300);
}

// --- View Rendering ---

function renderNavbar() {
  const path = window.location.hash || '#/';
  const links = [
    { name: 'Home', href: '#/' },
    { name: 'Products', href: '#/products' },
    { name: 'About', href: '#/about' },
    { name: 'Contact', href: '#/contact' }
  ];

  const html = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center">
        <a href="#/" class="text-2xl font-serif font-bold tracking-tight text-gray-900">Lumina Luxe.</a>
        
        <div class="hidden md:flex space-x-8 items-center">
          ${links.map(l => `
            <a href="${l.href}" class="text-sm font-medium transition-colors hover:text-black ${path === l.href ? 'text-black underline underline-offset-8' : 'text-gray-500'}">${l.name}</a>
          `).join('')}
        </div>

        <div class="flex items-center space-x-6">
          <button onclick="downloadProject()" class="hidden lg:flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest border border-gray-300 px-3 py-1.5 rounded-full hover:bg-black hover:text-white hover:border-black transition-all">
            <i data-lucide="download" class="w-3 h-3"></i>
            <span>${isDownloading ? 'Zipping...' : 'Export'}</span>
          </button>
          
          <a href="#/wishlist" class="relative text-gray-500 hover:text-black transition-colors">
            <i data-lucide="heart" class="w-5 h-5"></i>
            <span class="wish-count absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full hidden">0</span>
          </a>
          <button onclick="openCart()" class="relative text-gray-500 hover:text-black transition-colors">
            <i data-lucide="shopping-bag" class="w-5 h-5"></i>
            <span class="cart-count absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full hidden">0</span>
          </button>
          <button class="md:hidden text-gray-900" id="mobile-menu-btn">
            <i data-lucide="menu" class="w-6 h-6"></i>
          </button>
        </div>
      </div>
    </div>
  `;
  render('navbar', html);
  updateCounters();
}

function renderCart() {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemsHtml = cart.length === 0 
    ? `<div class="h-full flex flex-col items-center justify-center text-center p-6"><p class="text-gray-500">Your cart is empty.</p><button onclick="closeCart()" class="mt-4 text-black underline">Continue Shopping</button></div>`
    : cart.map(item => `
        <div class="flex space-x-4 pb-6 border-b border-gray-100 last:border-0">
          <img src="${item.image}" class="w-20 h-20 object-cover rounded-sm">
          <div class="flex-1 flex flex-col justify-between">
            <div>
              <h4 class="text-sm font-medium text-gray-900">${item.name}</h4>
              <p class="text-xs text-gray-500">${item.category}</p>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium">$${item.price} x ${item.quantity}</span>
              <button onclick="removeFromCart(${item.id})" class="text-gray-400 hover:text-red-500 transition-colors">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </div>
      `).join('');

  const html = `
    <div class="flex items-center justify-between px-6 py-6 border-b border-gray-100">
      <h2 class="text-lg font-serif font-bold text-gray-900">Your Cart (${cart.length})</h2>
      <button onclick="closeCart()" class="text-gray-400 hover:text-black"><i data-lucide="x" class="w-6 h-6"></i></button>
    </div>
    <div class="flex-1 overflow-y-auto p-6 space-y-6">${itemsHtml}</div>
    ${cart.length > 0 ? `
      <div class="border-t border-gray-100 p-6 bg-gray-50 space-y-4">
        <div class="flex justify-between text-base font-medium text-gray-900">
          <p>Subtotal</p><p>$${total.toFixed(2)}</p>
        </div>
        <button class="w-full bg-black text-white py-4 font-medium hover:bg-gray-800 transition-colors">Checkout</button>
      </div>
    ` : ''}
  `;
  render('cart-sidebar', html);
}

const views = {
  home: () => `
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 z-0"><img src="https://picsum.photos/id/12/2500/1667" class="w-full h-full object-cover"><div class="absolute inset-0 bg-black/30"></div></div>
      <div class="relative z-10 text-center text-white px-4 max-w-4xl mx-auto space-y-8 animate-fade-in">
        <h1 class="text-5xl md:text-7xl font-serif font-bold tracking-tight leading-tight">Elevate Your Everyday.</h1>
        <p class="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light">Discover a curated collection of premium essentials designed for modern living.</p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a href="#/products" class="px-8 py-4 bg-white text-black font-medium hover:bg-gray-100 transition-colors w-full sm:w-auto">Shop Collection</a>
          <a href="#/about" class="px-8 py-4 bg-transparent border border-white text-white font-medium hover:bg-white/10 transition-colors w-full sm:w-auto">Our Story</a>
        </div>
      </div>
    </section>
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div class="p-6">
          <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">✨</div>
          <h3 class="text-lg font-bold font-serif mb-2">Premium Quality</h3>
          <p class="text-gray-500">Sourced from the finest artisans worldwide.</p>
        </div>
        <div class="p-6">
          <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">🌿</div>
          <h3 class="text-lg font-bold font-serif mb-2">Sustainable</h3>
          <p class="text-gray-500">Eco-friendly materials and ethical production.</p>
        </div>
        <div class="p-6">
          <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">🛡️</div>
          <h3 class="text-lg font-bold font-serif mb-2">Secure Shopping</h3>
          <p class="text-gray-500">Safe payments and fast, reliable shipping.</p>
        </div>
      </div>
    </section>
  `,
  products: () => {
    if (isProductLoading) {
      return `
        <div class="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="mb-12 text-center">
            <div class="h-10 w-48 bg-gray-200 skeleton mx-auto mb-4 rounded-sm"></div>
            <div class="flex justify-center space-x-2">
              ${[1,2,3,4,5].map(() => `<div class="h-8 w-20 bg-gray-200 skeleton rounded-full"></div>`).join('')}
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            ${[1,2,3,4,5,6].map(() => `
              <div class="flex flex-col">
                <div class="aspect-[4/5] bg-gray-200 skeleton rounded-sm mb-4"></div>
                <div class="h-6 w-3/4 bg-gray-200 skeleton mb-2 rounded-sm"></div>
                <div class="h-4 w-1/2 bg-gray-200 skeleton rounded-sm"></div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    const filtered = currentFilter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === currentFilter);
    return `
      <div class="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-12 text-center">
          <h1 class="text-4xl font-serif font-bold text-gray-900 mb-4 animate-fade-in">Collection</h1>
          <div class="flex flex-wrap justify-center gap-2">
            ${CATEGORIES.map(cat => `
              <button onclick="setFilter('${cat}')" class="px-6 py-2 rounded-full text-sm font-medium transition-all ${currentFilter === cat ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}">
                ${cat}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          ${filtered.map(p => {
            const isLiked = wishlist.some(item => item.id === p.id);
            return `
              <div class="group animate-fade-in">
                <div class="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
                  <a href="#/product/${p.id}"><img src="${p.image}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"></a>
                  <div class="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    <button onclick="toggleWishlist(${p.id})" class="p-3 bg-white rounded-full shadow-lg ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-black'}">
                      <i data-lucide="heart" class="w-5 h-5 ${isLiked ? 'fill-current' : ''}"></i>
                    </button>
                    <button onclick="addToCart(${p.id})" class="p-3 bg-white rounded-full shadow-lg text-gray-400 hover:text-black">
                      <i data-lucide="plus" class="w-5 h-5"></i>
                    </button>
                  </div>
                </div>
                <div class="flex justify-between items-start">
                  <div>
                    <h3 class="text-lg font-medium text-gray-900"><a href="#/product/${p.id}">${p.name}</a></h3>
                    <p class="text-sm text-gray-500">${p.category}</p>
                  </div>
                  <span class="text-lg font-medium text-gray-900">$${p.price}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },
  productDetail: (id) => {
    const product = PRODUCTS.find(p => p.id === parseInt(id));
    if (!product) return `<div class="pt-40 text-center"><p>Product not found.</p><a href="#/products" class="underline">Back to shop</a></div>`;
    const isLiked = wishlist.some(item => item.id === product.id);
    return `
      <div class="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a href="#/products" class="inline-flex items-center text-gray-500 hover:text-black mb-8 transition-colors">
          <i data-lucide="arrow-left" class="w-4 h-4 mr-2"></i> Back to Shop
        </a>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 animate-fade-in">
          <div class="relative">
            <img src="${product.image}" class="w-full aspect-square object-cover rounded-sm">
            <button onclick="toggleWishlist(${product.id})" class="absolute top-6 right-6 p-4 rounded-full shadow-lg ${isLiked ? 'bg-black text-white' : 'bg-white text-black hover:bg-black hover:text-white'}">
              <i data-lucide="heart" class="w-6 h-6 ${isLiked ? 'fill-current' : ''}"></i>
            </button>
          </div>
          <div class="flex flex-col justify-center">
            <span class="text-sm font-medium text-indigo-600 uppercase tracking-widest mb-2">${product.category}</span>
            <h1 class="text-4xl font-serif font-bold text-gray-900 mb-4">${product.name}</h1>
            <div class="flex items-center space-x-2 mb-6 text-yellow-400">
              <i data-lucide="star" class="w-5 h-5 fill-current"></i>
              <span class="text-gray-900 font-medium">${product.rating}</span>
              <span class="text-gray-400 font-light">| 124 reviews</span>
            </div>
            <p class="text-2xl font-medium text-gray-900 mb-8">$${product.price.toFixed(2)}</p>
            <p class="text-gray-600 leading-relaxed mb-8">${product.description}</p>
            <div class="space-y-4 mb-10">
              ${product.features.map(f => `<div class="flex items-center text-sm text-gray-600"><i data-lucide="check" class="w-4 h-4 mr-3 text-green-500"></i>${f}</div>`).join('')}
            </div>
            <button onclick="addToCart(${product.id})" class="w-full bg-black text-white py-4 font-medium hover:bg-gray-800 transition-all">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  },
  wishlist: () => `
    <div class="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-4xl font-serif font-bold text-gray-900 mb-12 animate-fade-in">My Wishlist (${wishlist.length})</h1>
      ${wishlist.length === 0 ? `
        <div class="text-center py-20 animate-fade-in">
          <p class="text-gray-500 mb-8 text-lg">Your wishlist is currently empty.</p>
          <a href="#/products" class="bg-black text-white px-8 py-3 font-medium">Explore Collection</a>
        </div>
      ` : `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          ${wishlist.map(p => `
            <div class="group animate-fade-in">
              <div class="relative aspect-[4/5] bg-gray-100 rounded-sm overflow-hidden mb-4">
                <a href="#/product/${p.id}"><img src="${p.image}" class="w-full h-full object-cover"></a>
                <button onclick="toggleWishlist(${p.id})" class="absolute top-4 right-4 p-2 bg-white rounded-full shadow text-red-500"><i data-lucide="heart" class="w-5 h-5 fill-current"></i></button>
              </div>
              <div class="flex justify-between items-start mb-4">
                <div><h3 class="font-medium text-gray-900">${p.name}</h3><p class="text-sm text-gray-500">${p.category}</p></div>
                <span class="font-medium text-gray-900">$${p.price}</span>
              </div>
              <button onclick="addToCart(${p.id})" class="w-full bg-black text-white py-2 text-sm font-medium hover:bg-gray-800 transition-colors">Add to Cart</button>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `,
  about: () => `
    <div class="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
      <h1 class="text-5xl font-serif font-bold text-gray-900 mb-8">Crafting Excellence</h1>
      <p class="text-xl text-gray-600 leading-relaxed mb-12">Lumina Luxe was born from a simple idea: that everyday objects should be beautiful, functional, and built to last. We believe in quality over quantity, and design that speaks for itself.</p>
      <img src="https://picsum.photos/id/201/1200/600" class="w-full rounded-sm shadow-xl">
    </div>
  `,
  contact: () => `
    <div class="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div class="text-center mb-16"><h1 class="text-4xl font-serif font-bold text-gray-900">Get in Touch</h1><p class="text-gray-500">We'd love to hear from you.</p></div>
      <div class="max-w-xl mx-auto bg-white p-8 border border-gray-100 shadow-sm">
        <form onsubmit="event.preventDefault(); alert('Message sent! We will get back to you soon.');">
          <div class="space-y-6">
            <div><label class="block text-sm font-medium text-gray-700 mb-1">Name</label><input required type="text" class="w-full px-4 py-3 border border-gray-200 focus:ring-1 focus:ring-black outline-none transition-shadow"></div>
            <div><label class="block text-sm font-medium text-gray-700 mb-1">Email</label><input required type="email" class="w-full px-4 py-3 border border-gray-200 focus:ring-1 focus:ring-black outline-none transition-shadow"></div>
            <div><label class="block text-sm font-medium text-gray-700 mb-1">Message</label><textarea required rows="4" class="w-full px-4 py-3 border border-gray-200 focus:ring-1 focus:ring-black outline-none transition-shadow"></textarea></div>
            <button class="w-full bg-black text-white py-3 font-medium hover:bg-gray-800">Send Message</button>
          </div>
        </form>
      </div>
    </div>
  `
};

// --- Routing ---
function setFilter(cat) {
  currentFilter = cat;
  router();
}

let lastFetchedPath = '';

function router() {
  const hash = window.location.hash || '#/';
  
  // Update Navbar Active State
  renderNavbar();

  // Scroll to top
  window.scrollTo(0, 0);

  // Simulated Loading logic for products
  if (hash === '#/products' && lastFetchedPath !== hash) {
    lastFetchedPath = hash;
    isProductLoading = true;
    render('app-content', views.products());
    
    // Simulate API delay
    setTimeout(() => {
      isProductLoading = false;
      render('app-content', views.products());
    }, 1200);
    
    handleNavScroll();
    return;
  }

  if (hash === '#/') {
    render('app-content', views.home());
  } else if (hash === '#/products') {
    render('app-content', views.products());
  } else if (hash.startsWith('#/product/')) {
    const id = hash.split('/')[2];
    render('app-content', views.productDetail(id));
  } else if (hash === '#/wishlist') {
    render('app-content', views.wishlist());
  } else if (hash === '#/about') {
    render('app-content', views.about());
  } else if (hash === '#/contact') {
    render('app-content', views.contact());
  }

  handleNavScroll();
}

function handleNavScroll() {
  const nav = $('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'py-4');
      nav.classList.remove('bg-transparent', 'py-6');
    } else {
      nav.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'py-4');
      nav.classList.add('bg-transparent', 'py-6');
    }
  });
}

// --- Initialization ---
window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
  router();
  const closeBg = $('close-cart-bg');
  if (closeBg) closeBg.addEventListener('click', closeCart);
});

// Global exports for inline HTML handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.toggleWishlist = toggleWishlist;
window.openCart = openCart;
window.closeCart = closeCart;
window.setFilter = setFilter;
window.downloadProject = downloadProject;