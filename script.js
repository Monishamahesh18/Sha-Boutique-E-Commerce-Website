// ==========================================
// E-COMMERCE WEBSITE - MAIN JAVASCRIPT
// ==========================================

// Product Database
const products = [
    { id: 1, name: "Rosewood Elegant Anarkali", brand: "Toufiq fashions", price: 3400, image: "feats/imgd4.jpeg", category: "women" },
    { id: 2, name: "Chick Bodycon Cocktail Dress", brand: "Diva fashions", price: 8390, image: "feats/imgd2.jpeg", category: "women" },
    { id: 3, name: "Ivory Royalty Bridal Lehenga", brand: "Ziara", price: 28000, image: "feats/imgd6.jpeg", category: "women" },
    { id: 4, name: "Blush gold sherwani", brand: "Ziara", price: 10000, image: "feats/imgd8.jpeg", category: "men" },
    { id: 5, name: "Graceful A-Line Maxi Dress", brand: "Maha clothes", price: 6530, image: "feats/imgd3.jpeg", category: "women" },
    { id: 6, name: "Ivory majesty sherwani", brand: "Thoufiq fashions", price: 8361, image: "feats/imgd7.jpeg", category: "men" },
    { id: 7, name: "Elegant Flowy Evening Gown", brand: "Ziara", price: 7080, image: "feats/imgd1.jpeg", category: "women" },
    { id: 8, name: "Serene Sky Floral Lehenga", brand: "Ziara", price: 10090, image: "feats/imgd5.jpeg", category: "women" },
    { id: 9, name: "emerald grandeur sherwani", brand: "Thoufiq fashions", price: 12900, image: "feats/imge2.jpeg", category: "men" },
    { id: 10, name: "Golden heritage embroidered sherwani", brand: "Ziara", price: 7000, image: "feats/imge1.jpeg", category: "men" },
    { id: 11, name: "Midnight velvet royal sherwani", brand: "Zeetun", price: 8350, image: "feats/imgd9.jpeg", category: "men" },
    { id: 12, name: "Corset elegant ballgown", brand: "Ziara", price: 28000, image: "feats/imge3.jpeg", category: "women" }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeCart();
    initializeProductInteractions();
    initializeNewsletter();
    updateCartBadge();
    initializeContactForm();
    
    // If on cart page, render cart
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
});

// ==========================================
// MOBILE MENU FUNCTIONALITY
// ==========================================
function initializeMobileMenu() {
    const navbar = document.getElementById('navbar');
    const header = document.getElementById('header');
    
    // Create mobile menu toggle button
    if (!document.querySelector('.mobile-menu-toggle')) {
        const menuToggle = document.createElement('a');
        menuToggle.className = 'mobile-menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.href = '#';
        
        const logoLink = header.querySelector('a');
        if (logoLink) {
            header.insertBefore(menuToggle, logoLink.nextSibling);
        }
        
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            navbar.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!header.contains(e.target) && navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                menuToggle.querySelector('i').className = 'fas fa-bars';
            }
        });
    }
}

// ==========================================
// CART FUNCTIONALITY
// ==========================================
function initializeCart() {
    // Add to cart functionality for all cart buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.cart') || e.target.closest('.cart i')) {
            e.preventDefault();
            e.stopPropagation(); // Prevent triggering product page navigation
            const productElement = e.target.closest('.pro');
            if (productElement) {
                const productId = productElement.getAttribute('data-product-id');
                const productName = productElement.querySelector('h5')?.textContent?.trim();
                
                let product = null;
                if (productId) {
                    product = products.find(p => p.id === parseInt(productId));
                }
                if (!product && productName) {
                    product = products.find(p => p.name === productName);
                }
                
                if (product) {
                    addToCart(product);
                    showNotification('Product added to cart!');
                }
            }
        }
    });
}

function addToCart(product, size = 'M', quantity = 1) {
    const existingItem = cart.find(item => item.id === product.id && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            size: size,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartBadge();
    
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartBadge();
    renderCart();
}

function updateCartQuantity(index, newQuantity) {
    if (newQuantity > 0) {
        cart[index].quantity = newQuantity;
        saveCart();
        renderCart();
        updateCartBadge();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartItemCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartBadge() {
    const cartLink = document.querySelector('#navbar a[href*="cart.html"]');
    if (cartLink) {
        const count = getCartItemCount();
        let badge = cartLink.querySelector('.cart-badge');
        
        if (count > 0) {
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'cart-badge';
                cartLink.appendChild(badge);
            }
            badge.textContent = count;
        } else if (badge) {
            badge.remove();
        }
    }
}

function renderCart() {
    const cartTable = document.querySelector('#cart table');
    const cartSection = document.querySelector('#cart');
    if (!cartSection) return;
    
    // Remove existing mobile view if any
    const existingMobileView = cartSection.querySelector('.cart-mobile-view');
    if (existingMobileView) {
        existingMobileView.remove();
    }
    
    if (cart.length === 0) {
        if (cartTable) {
            const tbody = cartTable.querySelector('tbody');
            if (tbody) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" style="text-align: center; padding: 40px;">
                            <p>Your cart is empty!</p>
                            <a href="shop.html" class="normal" style="display: inline-block; margin-top: 20px;">Continue Shopping</a>
                        </td>
                    </tr>
                `;
            }
        }
        
        // Mobile empty view
        const mobileEmptyView = document.createElement('div');
        mobileEmptyView.className = 'cart-mobile-view';
        mobileEmptyView.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <p>Your cart is empty!</p>
                <a href="shop.html" class="normal" style="display: inline-block; margin-top: 20px;">Continue Shopping</a>
            </div>
        `;
        cartSection.appendChild(mobileEmptyView);
        updateCartSummary();
        return;
    }
    
    // Desktop table view
    if (cartTable) {
        const tbody = cartTable.querySelector('tbody');
        if (tbody) {
            tbody.innerHTML = cart.map((item, index) => `
                <tr>
                    <td><a href="#" onclick="removeFromCart(${index}); return false;"><i class="fa fa-times-circle"></i></a></td>
                    <td><img src="${item.image}" alt="${item.name}"></td>
                    <td>${item.name}<br><small>Brand: ${item.brand}</small><br><small>Size: ${item.size || 'M'}</small></td>
                    <td>Rs.${item.price.toLocaleString()}</td>
                    <td><input type="number" value="${item.quantity}" min="1" onchange="updateCartQuantity(${index}, parseInt(this.value))"></td>
                    <td>Rs.${(item.price * item.quantity).toLocaleString()}</td>
                </tr>
            `).join('');
        }
    }
    
    // Mobile vertical card view
    const mobileView = document.createElement('div');
    mobileView.className = 'cart-mobile-view';
    mobileView.innerHTML = cart.map((item, index) => `
        <div class="cart-item-mobile">
            <div class="cart-item-mobile-header">
                <img src="${item.image}" alt="${item.name}" class="cart-item-mobile-image">
                <div class="cart-item-mobile-info">
                    <h5>${item.name}</h5>
                    <div class="brand">Brand: ${item.brand}</div>
                    <div class="size">Size: ${item.size || 'M'}</div>
                </div>
                <a href="#" onclick="removeFromCart(${index}); return false;" class="cart-item-mobile-remove">
                    <i class="fa fa-times-circle"></i>
                </a>
            </div>
            <div class="cart-item-mobile-details">
                <div>
                    <div class="cart-item-mobile-price">Rs.${item.price.toLocaleString()}</div>
                    <div class="cart-item-mobile-subtotal">Subtotal: Rs.${(item.price * item.quantity).toLocaleString()}</div>
                </div>
                <div class="cart-item-mobile-quantity">
                    <label>Qty:</label>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateCartQuantity(${index}, parseInt(this.value))">
                </div>
            </div>
        </div>
    `).join('');
    
    cartSection.appendChild(mobileView);
    updateCartSummary();
}

function updateCartSummary() {
    let summaryHTML = document.querySelector('.cart-summary');
    
    if (!summaryHTML) {
        const cartSection = document.querySelector('#cart');
        if (cartSection) {
            summaryHTML = document.createElement('div');
            summaryHTML.className = 'cart-summary';
            cartSection.appendChild(summaryHTML);
        }
    }
    
    if (summaryHTML && cart.length > 0) {
        const subtotal = getCartTotal();
        const shipping = subtotal > 5000 ? 0 : 200;
        const total = subtotal + shipping;
        
        summaryHTML.innerHTML = `
            <div class="summary-details">
                <table>
                    <tr>
                        <td>Subtotal</td>
                        <td>Rs.${subtotal.toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td>Shipping</td>
                        <td>${shipping === 0 ? 'Free' : 'Rs.' + shipping.toLocaleString()}</td>
                    </tr>
                    <tr class="total-row">
                        <td><strong>Total</strong></td>
                        <td><strong>Rs.${total.toLocaleString()}</strong></td>
                    </tr>
                </table>
                <button class="normal checkout-btn" onclick="checkout()">Proceed to Checkout</button>
            </div>
        `;
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your order! In a real application, this would redirect to a payment gateway.');
    // In a real app, redirect to checkout page
}

// Make functions globally accessible
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.checkout = checkout;

// ==========================================
// PRODUCT INTERACTIONS
// ==========================================
function initializeProductInteractions() {
    // Add product IDs as data attributes to all products
    document.querySelectorAll('.pro').forEach(pro => {
        const productName = pro.querySelector('h5')?.textContent?.trim();
        if (productName) {
            const product = products.find(p => p.name === productName);
            if (product) {
                pro.setAttribute('data-product-id', product.id);
            }
        }
    });
    
    // Product click to go to product page
    document.addEventListener('click', function(e) {
        const productElement = e.target.closest('.pro');
        if (productElement && !e.target.closest('.cart') && !productElement.hasAttribute('data-no-click')) {
            const productId = productElement.getAttribute('data-product-id');
            const productName = productElement.querySelector('h5')?.textContent?.trim();
            
            let product = null;
            if (productId) {
                product = products.find(p => p.id === parseInt(productId));
            }
            if (!product && productName) {
                product = products.find(p => p.name === productName);
            }
            
            if (product) {
                // Store product info for product page
                sessionStorage.setItem('selectedProduct', JSON.stringify(product));
                // Navigate to product page (create URL parameter)
                window.location.href = `sproduct.html?id=${product.id}`;
            }
        }
    });
    
    // Load product on product detail page
    loadProductDetail();
    
    // Single product page - Add to cart button
    const addToCartBtn = document.querySelector('#prodetails button.normal');
    if (addToCartBtn && addToCartBtn.textContent.includes('Cart')) {
        addToCartBtn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId) || 
                            parseInt(new URLSearchParams(window.location.search).get('id'));
            
            if (productId) {
                const product = products.find(p => p.id === productId);
                if (product) {
                    const quantity = parseInt(document.querySelector('#prodetails input[type="number"]')?.value || '1');
                    const size = document.querySelector('#prodetails select')?.value || 'M';
                    addToCart(product, size, quantity);
                    showNotification('Product added to cart!');
                    return;
                }
            }
            
            // Fallback method
            const productName = document.querySelector('#prodetails .single-pro-details h4')?.textContent;
            const productPrice = parseInt(document.querySelector('#prodetails .single-pro-details h2')?.textContent.replace(/[^0-9]/g, '') || '0');
            const quantity = parseInt(document.querySelector('#prodetails input[type="number"]')?.value || '1');
            const size = document.querySelector('#prodetails select')?.value || 'M';
            
            const product = products.find(p => 
                p.name === productName || 
                (productPrice > 0 && Math.abs(p.price - productPrice) < 100)
            );
            
            if (product) {
                addToCart(product, size, quantity);
                showNotification('Product added to cart!');
            }
        });
    }
}

// ==========================================
// NEWSLETTER FUNCTIONALITY
// ==========================================
function initializeNewsletter() {
    const newsletterForms = document.querySelectorAll('#newsletter .form');
    
    newsletterForms.forEach(form => {
        const input = form.querySelector('input[type="text"]');
        const button = form.querySelector('button');
        
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const email = input?.value.trim();
                
                if (email && isValidEmail(email)) {
                    // Store in localStorage (in real app, send to server)
                    let subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers')) || [];
                    if (!subscribers.includes(email)) {
                        subscribers.push(email);
                        localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
                    }
                    showNotification('Thank you for subscribing!');
                    input.value = '';
                } else {
                    alert('Please enter a valid email address.');
                }
            });
            
            // Allow Enter key
            if (input) {
                input.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        button.click();
                    }
                });
            }
        }
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function formatPrice(price) {
    return 'Rs.' + price.toLocaleString('en-IN');
}

// ==========================================
// PRODUCT DETAIL PAGE
// ==========================================
function loadProductDetail() {
    if (!window.location.pathname.includes('sproduct.html')) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            updateProductDetailPage(product);
            return;
        }
    }
    
    // Try to get from session storage
    const storedProduct = sessionStorage.getItem('selectedProduct');
    if (storedProduct) {
        try {
            const product = JSON.parse(storedProduct);
            if (product && product.id) {
                updateProductDetailPage(product);
                // Update URL
                if (!productId) {
                    window.history.replaceState({}, '', `sproduct.html?id=${product.id}`);
                }
            }
        } catch (e) {
            console.error('Error parsing stored product:', e);
        }
    }
}

function updateProductDetailPage(product) {
    // Update main image
    const mainImg = document.querySelector('#prodetails #MainImg');
    if (mainImg && product.image) {
        mainImg.src = product.image;
    }
    
    // Update product details
    const productName = document.querySelector('#prodetails .single-pro-details h4');
    if (productName && product.name) {
        productName.textContent = product.name;
    }
    
    const productPrice = document.querySelector('#prodetails .single-pro-details h2');
    if (productPrice && product.price) {
        productPrice.textContent = formatPrice(product.price);
    }
    
    // Update breadcrumb
    const breadcrumb = document.querySelector('#prodetails .single-pro-details h6');
    if (breadcrumb) {
        breadcrumb.innerHTML = `Home / ${product.category || 'Shop'} / ${product.name}`;
    }
    
    // Store product for add to cart
    const addToCartBtn = document.querySelector('#prodetails button.normal');
    if (addToCartBtn) {
        addToCartBtn.dataset.productId = product.id;
    }
}

// ==========================================
// CONTACT FORM HANDLING
// ==========================================
function initializeContactForm() {
    const contactForm = document.querySelector('#form-details form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: this.querySelector('input[type="text"]:nth-of-type(1)')?.value || '',
                email: this.querySelector('input[type="text"]:nth-of-type(2)')?.value || '',
                subject: this.querySelector('input[type="text"]:nth-of-type(3)')?.value || '',
                message: this.querySelector('textarea')?.value || ''
            };
            
            // Basic validation
            if (!formData.name || !formData.email || !formData.message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            if (!isValidEmail(formData.email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Store form submission (in real app, send to server)
            let submissions = JSON.parse(localStorage.getItem('contact_submissions')) || [];
            submissions.push({
                ...formData,
                date: new Date().toISOString()
            });
            localStorage.setItem('contact_submissions', JSON.stringify(submissions));
            
            showNotification('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
}

// ==========================================
// HERO BUTTON - SHOP NOW
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const shopNowBtn = document.querySelector('#hero button');
    if (shopNowBtn && shopNowBtn.textContent.includes('Shop')) {
        shopNowBtn.addEventListener('click', function() {
            window.location.href = 'shop.html';
        });
    }
    
    // Banner buttons
    const exploreBtn = document.querySelector('#banner button');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            window.location.href = 'shop.html';
        });
    }
    
    // Initialize contact form
    initializeContactForm();
});

