// Data Menu Gorengan
const menuData = [
    {
        id: 1,
        name: "Tahu Isi Special",
        price: 3000,
        desc: "Tahu goreng berisi sayuran segar + wortel + kol",
        image: "https://placehold.co/400x300/FFE0B5/E65100?text=Tahu+Isi",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Bakwan Kriuk",
        price: 2500,
        desc: "Bakwan sayur super renyah, full wortel & taoge",
        image: "https://placehold.co/400x300/FFD9B0/FF8C42?text=Bakwan+Kriuk",
        badge: "Favorite"
    },
    {
        id: 3,
        name: "Pisang Goreng Madu",
        price: 4000,
        desc: "Pisang kepok asli dengan taburan meses & keju",
        image: "https://placehold.co/400x300/FFD0A0/FF6B35?text=Pisang+Goreng",
        badge: "Manis"
    },
    {
        id: 4,
        name: "Tempe Mendoan",
        price: 3000,
        desc: "Tempe tipis tepung dengan daun bawang, gurih",
        image: "https://placehold.co/400x300/FFE8C8/FF8C42?text=Tempe+Mendoan",
        badge: "Gurih"
    },
    {
        id: 5,
        name: "Combro",
        price: 3500,
        desc: "Singkong isi oncom pedas, garing luar dalam",
        image: "https://placehold.co/400x300/FFDAB9/E67E22?text=Combro",
        badge: "Pedas"
    },
    {
        id: 6,
        name: "Cireng Isi Ayam",
        price: 5000,
        desc: "Cireng kenyal isi ayam pedas manis, bumbu rujak",
        image: "https://placehold.co/400x300/FFCFA0/FF6B35?text=Cireng+Isi",
        badge: "Juara"
    }
];

// Keranjang state
let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const cartIcon = document.getElementById('cartIcon');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const cartCountSpan = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');
const mobileMenuBtn = document.getElementById('mobileMenu');
const navMenu = document.querySelector('.nav-menu');

// Render Menu ke HTML
function renderMenu() {
    if (!menuGrid) return;
    
    menuGrid.innerHTML = menuData.map(item => `
        <div class="menu-card" data-id="${item.id}">
            <div class="menu-img" style="background-image: url('${item.image}')">
                <span class="menu-badge">${item.badge}</span>
            </div>
            <div class="menu-info">
                <h3>${item.name}</h3>
                <p class="menu-desc">${item.desc}</p>
                <div class="menu-footer">
                    <span class="price">Rp ${item.price.toLocaleString('id-ID')}</span>
                    <button class="add-to-cart" data-id="${item.id}">
                        <i class="fas fa-plus"></i> Beli
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Attach event listeners to all add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

// Add to cart
function addToCart(productId) {
    const product = menuData.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    
    updateCartUI();
    showNotification(`✅ ${product.name} ditambahkan ke keranjang!`);
}

// Update Cart UI & Count
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountSpan) cartCountSpan.textContent = totalItems;
    
    // Render cart items
    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart-state">
                    <i class="fas fa-cart-shopping"></i>
                    <p>Keranjang masih kosong,<br>yuk pilih gorengan favorit Radit!</p>
                </div>
            `;
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">Rp ${(item.price * item.quantity).toLocaleString('id-ID')}</div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="decrease-qty" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="increase-qty" data-id="${item.id}">+</button>
                        <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `).join('');
            
            // Add event listeners for cart actions
            document.querySelectorAll('.decrease-qty').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    decreaseQuantity(id);
                });
            });
            
            document.querySelectorAll('.increase-qty').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    increaseQuantity(id);
                });
            });
            
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    removeFromCart(id);
                });
            });
        }
    }
    
    // Update total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotalPrice) cartTotalPrice.textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function decreaseQuantity(id) {
    const item = cart.find(i => i.id === id);
    if (item) {
        if (item.quantity > 1) {
            item.quantity--;
        } else {
            cart = cart.filter(i => i.id !== id);
        }
        updateCartUI();
    }
}

function increaseQuantity(id) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity++;
        updateCartUI();
    }
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
    showNotification('🗑️ Item dihapus dari keranjang');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #FF6B35, #F7931E);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        font-weight: 600;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 8px 20px rgba(0,0,0,0.2);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Cart Modal
function openCart() {
    if (cartOverlay) cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    if (cartOverlay) cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('⚠️ Keranjang masih kosong, pilih gorengan dulu ya!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemList = cart.map(item => `${item.name} x${item.quantity}`).join(', ');
    
    alert(`🍟 Terima kasih sudah order di Gorengan Radit! 🍟\n\nPesanan: ${itemList}\nTotal: Rp ${total.toLocaleString('id-ID')}\n\nPesanan akan segera diproses. Radit akan hubungi via WhatsApp ya!`);
    
    // Reset cart
    cart = [];
    updateCartUI();
    closeCart();
    showNotification('✅ Pesanan berhasil! Cek WhatsApp untuk konfirmasi');
}

// Smooth scroll untuk navigasi
function initSmoothScroll() {
    document.querySelectorAll('.nav-link, .btn-primary[href^="#"], .btn-outline[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // Close mobile menu if open
                    if (navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                    }
                }
            }
        });
    });
}

// Contact form handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('input[placeholder="Nama Kamu"]').value;
            if (name) {
                showNotification(`📨 Terima kasih ${name}! Pesanmu sudah sampai ke Radit.`);
                contactForm.reset();
            }
        });
    }
}

// Mobile menu toggle
function initMobileMenu() {
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Active nav link on scroll
function initActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Event Listeners
if (cartIcon) cartIcon.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
if (cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) closeCart();
    });
}

// Initialize all
function init() {
    renderMenu();
    initSmoothScroll();
    initContactForm();
    initMobileMenu();
    initActiveNav();
}

// Run init when DOM loaded
document.addEventListener('DOMContentLoaded', init);