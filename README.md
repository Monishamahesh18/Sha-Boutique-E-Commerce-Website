# 👗 Sha Botique - E-Commerce Website

A fully responsive, modern e-commerce website for **Sha Botique**, a premium fashion boutique specializing in traditional and contemporary clothing. Built with pure HTML, CSS, and JavaScript. Features a complete shopping cart system, product catalog, blog, and seamless user experience across all devices.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Yes-brightgreen?style=for-the-badge)

## 🌐 Live Demo

🔗 **[View Live Demo](https://yourusername.github.io/sha-botique/)** *(Update with your GitHub Pages URL)*

> **Note**: If you've deployed this project, add the live link here. You can use GitHub Pages, Netlify, Vercel, or any other hosting service.

## ✨ Features

### 🛒 Shopping Experience
- **Product Catalog** - Browse through featured products and new arrivals
- **Shopping Cart** - Add, remove, and update items with real-time quantity management
- **Product Details** - Detailed product pages with image gallery and specifications
- **Cart Persistence** - Shopping cart saved in browser's local storage
- **Cart Badge** - Visual indicator showing total items in cart

### 📱 Responsive Design
- **Mobile-First Approach** - Optimized for all screen sizes
- **Hamburger Menu** - Smooth mobile navigation with animated menu
- **Touch-Friendly** - All interactive elements optimized for touch devices
- **Breakpoints** - Responsive at 799px (tablet) and 477px (mobile)

### 🎨 User Interface
- **Modern Design** - Clean and elegant user interface
- **Smooth Animations** - Transitions and hover effects throughout
- **Notification System** - Real-time feedback for user actions
- **Image Gallery** - Thumbnail navigation on product detail pages

### 📋 Additional Features
- **Newsletter Subscription** - Email validation and local storage
- **Contact Form** - Form validation and submission handling
- **Product Search** - Easy navigation through product categories
- **Feature Highlights** - Showcase key services (Free Shipping, 24/7 Support, etc.)

## 🚀 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Icons**: Font Awesome 6.5.1
- **Fonts**: Google Fonts (Spartan)
- **Storage**: LocalStorage & SessionStorage

## 📁 Project Structure

```
sha-botique/
├── index.html              # Home page with hero section and featured products
├── shop.html               # Complete product catalog page
├── sproduct.html           # Single product detail page
├── cart.html               # Shopping cart page
├── blog.html               # Fashion blog page
├── about.html              # About us page
├── contact.html            # Contact form page
├── style.css               # Main stylesheet with responsive design
├── script.js               # Main JavaScript file with all functionality
├── sha-botique-logo.svg    # Brand logo (SVG)
├── README.md               # Project documentation
│
├── feats/                  # Product feature images
│   ├── imgd*.jpeg         # Product images
│   ├── imge*.jpeg         # Product images
│   └── f*.png             # Feature icons
├── sprod/                  # Single product detail images
│   └── s*.jpg             # Product detail images
├── blogimages/            # Blog post images
│   └── *.jpeg, *.avif, *.png
└── shop/                  # Shop page header images
    └── s1.jpg
```

## 🎯 Key Pages

| Page | Description |
|------|-------------|
| **Home** | Hero section, featured products, new arrivals, promotional banners |
| **Shop** | Complete product catalog with pagination |
| **Product Detail** | Detailed product view with image gallery, size selection, and add to cart |
| **Cart** | Shopping cart with item management and checkout summary |
| **Blog** | Fashion blog with latest articles |
| **About** | Company information and mission |
| **Contact** | Contact form with map integration |

## 💻 Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.)
- Git (optional, for cloning)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sha-botique.git
   cd sha-botique
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - No build process or dependencies required
   - All features work immediately!

### Local Development Server (Recommended)

For better development experience, use a local server:

```bash
# Option 1: Using Python
python -m http.server 8000

# Option 2: Using Node.js (http-server)
npx http-server

# Option 3: Using PHP
php -S localhost:8000

# Option 4: Using VS Code Live Server extension
# Right-click on index.html → Open with Live Server
```

Then access at `http://localhost:8000`

## 📖 Usage

### Shopping Flow
1. **Browse Products** - Navigate to Shop page or browse featured products on home
2. **View Details** - Click on any product to see detailed information
3. **Add to Cart** - Select size/quantity and add items to cart
4. **Manage Cart** - Update quantities or remove items from cart page
5. **Checkout** - Review order summary and proceed to checkout

### Key Interactions
- **Add to Cart**: Click cart icon on product cards or "Add to Cart" button on product page
- **View Cart**: Click shopping bag icon in navigation
- **Mobile Menu**: Click hamburger icon (☰) on mobile devices
- **Newsletter**: Enter email and click "Sign Up"
- **Contact**: Fill out contact form with validation

## 🎨 Features Breakdown

### Shopping Cart System
- **Add Products**: Add items from product cards or detail pages
- **Update Quantities**: Change quantity directly in cart
- **Remove Items**: Delete items with single click
- **Price Calculation**: Automatic subtotal, shipping, and total calculation
- **Free Shipping**: Orders over Rs. 5000 get free shipping
- **Persistence**: Cart saved in localStorage across sessions

### Responsive Breakpoints
- **Desktop**: Full-width layout with 6-column feature grid
- **Tablet (≤799px)**: 2-column product grid, mobile menu
- **Mobile (≤477px)**: Single column layout, optimized spacing
- **Small Mobile (≤360px)**: Single column feature boxes

### JavaScript Functionality
- **Cart Management**: Add, remove, update cart items
- **Local Storage**: Persistent cart and form data
- **Product Navigation**: Dynamic product detail pages
- **Form Validation**: Email and contact form validation
- **Notification System**: User feedback notifications
- **Mobile Menu**: Animated hamburger menu

## 📱 Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Shop Page
![Shop Page](screenshots/shop.png)

### Product Detail Page
![Product Detail](screenshots/product-detail.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Mobile View
![Mobile View](screenshots/mobile.png)

> **Note**: Add your actual screenshots to the `screenshots/` folder and update the paths above.

## 🔧 Customization

### Adding New Products
Edit the `products` array in `script.js`:
```javascript
const products = [
    { 
        id: 13, 
        name: "New Product Name", 
        brand: "Brand Name", 
        price: 5000, 
        image: "path/to/image.jpg", 
        category: "men" 
    },
    // ... more products
];
```

### Styling
- Main stylesheet: `style.css`
- Color scheme: Update CSS variables (primary: #088178)
- Fonts: Modify font-family in CSS

### Cart Settings
- Free shipping threshold: Line 226 in `script.js` (currently Rs. 5000)
- Shipping cost: Line 226 in `script.js` (currently Rs. 200)

### Color Scheme
- Primary Color: `#088178` (Teal Green)
- Footer Background: `#054d47` to `#065a54` (Dark Teal Gradient)
- Header Background: `#E3E6F3` (Light Blue/Lavender)
- Text Colors: `#222` (Dark Gray), `#465b52` (Gray-Green)

## 🚀 Future Enhancements

- [ ] Backend integration for product management
- [ ] User authentication system
- [ ] Payment gateway integration
- [ ] Order tracking functionality
- [ ] Product search and filtering
- [ ] Wishlist feature
- [ ] Product reviews and ratings
- [ ] Admin dashboard
- [ ] Real-time inventory management

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Monisha KM**

- GitHub: [@yourusername](https://github.com/yourusername)
- Portfolio: [Your Portfolio Link]
- LinkedIn: [Your LinkedIn]
- Email: [Your Email]

## 🎯 Project Highlights

- ✅ **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- ✅ **No Dependencies** - Pure vanilla JavaScript, no frameworks required
- ✅ **Local Storage** - Cart persistence across browser sessions
- ✅ **Modern UI/UX** - Clean design with smooth animations and transitions
- ✅ **SEO Friendly** - Semantic HTML structure
- ✅ **Fast Loading** - Optimized images and efficient code

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/sha-botique/issues).

### How to Contribute
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

---

## 🏆 Skills Demonstrated

- **Frontend Development**: HTML5, CSS3, JavaScript (ES6+)
- **Responsive Design**: Mobile-first approach with CSS Media Queries
- **DOM Manipulation**: Dynamic content updates and event handling
- **Local Storage API**: Client-side data persistence
- **CSS Animations**: Smooth transitions and hover effects
- **Form Validation**: Email validation and form handling
- **SVG Graphics**: Custom logo design

## 📊 Project Statistics

- **Total Files**: 7 HTML pages, 1 CSS file, 1 JavaScript file
- **Lines of Code**: ~1,300+ lines of CSS, ~550+ lines of JavaScript
- **Products**: 12 featured products
- **Responsive Breakpoints**: 3 (Desktop, Tablet, Mobile)
- **Browser Compatibility**: All modern browsers

---

**Built with ❤️ by Monisha KM using HTML, CSS, and JavaScript**

*Last Updated: January 2025*
