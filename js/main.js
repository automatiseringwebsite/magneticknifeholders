// Magnetische Messenhouders - Main JavaScript

// Product Data
const products = [
    {
        id: 1,
        name: "Zebra Messenhouders Set",
        type: "exotic",
        wood: "Zebra (Exotic)",
        size: "5x15cm | 10x20cm",
        price: "€29.95",
        description: "Handgemaakt zebra houten messenhouders. Unieke patronen die een statement maken.",
        placeholder: "placeholder-zebra",
        icon: "🦓",
        stock: 15
    },
    {
        id: 2,
        name: "Mango Messenhouders",
        type: "exotic",
        wood: "Mango (Exotic)",
        size: "5x12cm | 8x18cm",
        price: "€24.95",
        description: "Prachtige mango houten messenhouders met warme oranje tint.",
        placeholder: "placeholder-mango",
        icon: "🥭",
        stock: 12
    },
    {
        id: 3,
        name: "Palmenboom Classic Set",
        type: "exotic",
        wood: "Palmenboom (Tropical)",
        size: "6x14cm | 10x22cm",
        price: "€34.95",
        description: "Klassieke palmenboom messenhouders. Erg populair vanwege de unieke nerven.",
        placeholder: "placeholder-palm",
        icon: "🌴",
        stock: 20
    },
    {
        id: 4,
        name: "Walnoot Magneet",
        type: "domestic",
        wood: "Walnoot (Europees)",
        size: "8x8cm | 12x12cm",
        price: "€19.95",
        description: "Sterke walnoten messenhouders met krachtige magneten.",
        placeholder: "placeholder-walnut",
        icon: "🌰",
        stock: 25
    },
    {
        id: 5,
        name: "Amerikaans Noten Collection",
        type: "domestic",
        wood: "Amerikaans Noten",
        size: "Verschillende formaten",
        price: "€39.95",
        description: "Volledige set Amerikaans noten messenhouders. Veelzijdig formaat.",
        placeholder: "placeholder-pecan",
        icon: "🌰",
        stock: 10
    },
    {
        id: 6,
        name: "Eiken Rustiek Set",
        type: "domestic",
        wood: "Eiken (Europees)",
        size: "6x15cm | 10x20cm",
        price: "€22.95",
        description: "Rustieke eikenhouten messenhouders met natuurlijke look.",
        placeholder: "placeholder-oak",
        icon: "🌳",
        stock: 18
    },
    {
        id: 7,
        name: "Jatoba Premium Set",
        type: "hardwood",
        wood: "Jatoba (Zuid-Amerika)",
        size: "5x18cm | 10x25cm",
        price: "€44.95",
        description: "Jatoba is een van de hardste houtsoorten. Extra duurzaam.",
        placeholder: "placeholder-jatoba",
        icon: "🪵",
        stock: 8
    }
];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');
const modal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');

// Theme Toggle
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀' : '🌙';
    localStorage.setItem('theme', newTheme);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀' : '🌙';
}

// Filter Functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter products
        let filteredProducts;
        if (filter === 'all') {
            filteredProducts = products;
        } else if (filter === 'hardwood') {
            filteredProducts = products.filter(p => p.type === 'hardwood');
        } else if (filter === 'exotic' || filter === 'domestic') {
            filteredProducts = products.filter(p => p.type === filter);
        } else {
            filteredProducts = products;
        }
        
        renderProducts(filteredProducts);
        
        // Animate grid
        productsGrid.style.opacity = '0';
        setTimeout(() => {
            productsGrid.style.opacity = '1';
        }, 300);
    });
});

// Render Products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Create HTML with placeholder
        card.innerHTML = `
            <div class="product-image ${product.placeholder}">
                <span style="font-size: 4rem; opacity: 0.3;">${product.icon}</span>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-type">${product.wood}</p>
                <p class="product-price">${product.price}</p>
                <a href="#" class="view-details" onclick="openModal(${product.id}); return false;">Meer Info →</a>
            </div>
        `;
        
        card.onclick = () => openModal(product.id);
        productsGrid.appendChild(card);
    });
}

// Open Product Modal
window.openModal = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Update modal content
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductType').textContent = product.wood;
    document.getElementById('modalProductWood').textContent = product.wood;
    document.getElementById('modalProductSize').textContent = product.size;
    document.getElementById('modalProductPrice').textContent = product.price;
    document.getElementById('modalProductDescription').textContent = product.description;
    
    // Update images (multiple placeholder variations)
    const imagesContainer = document.getElementById('modalImages');
    imagesContainer.innerHTML = '';
    
    // Create 3-4 placeholder images
    const numImages = Math.min(4, 3 + Math.floor(Math.random() * 2));
    for (let i = 0; i < numImages; i++) {
        const imgDiv = document.createElement('div');
        const isActive = i === 0 ? 'active' : '';
        imgDiv.className = `modal-image ${product.placeholder} ${isActive}`;
        imgDiv.innerHTML = `<span style="font-size: 2.5rem; opacity: 0.4;">${product.icon}</span>`;
        
        imgDiv.onclick = () => {
            document.querySelectorAll('.modal-image').forEach(el => el.classList.remove('active'));
            imgDiv.classList.add('active');
        };
        
        imagesContainer.appendChild(imgDiv);
    }
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

// Close Modal
closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Bedankt voor uw bericht! Wij nemen zo spoedig mogelijk contact met u op.');
    contactForm.reset();
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
});

// Add to cart notification (placeholder)
function addToCart(productName) {
    alert(`"${productName}" toegevoegd aan winkelwagen!`);
}
