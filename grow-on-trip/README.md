# Grow on Trip - Modern Retreat Website

A stunning, modern website for a niche-based retreat business offering budget-friendly transformative experiences across India.

## 🎨 Design Features

- **Modern Color Scheme**: Vibrant teal (#0891B2), warm orange (#F97316), and deep purple (#8B5CF6)
- **Glassmorphism Effects**: Card-based design with subtle transparency and backdrop blur
- **Smooth Animations**: AOS (Animate on Scroll) library integration
- **Fully Responsive**: Mobile-first design that works on all devices
- **Accessibility**: WCAG AA compliant color contrasts

## 📁 Project Structure

```
grow-on-trip/
├── index.html          # Main HTML file
├── styles.css          # Modern CSS with custom properties
├── script.js           # JavaScript for interactivity
├── images/             # Image directory (placeholder)
└── README.md           # This file
```

## 🚀 Getting Started

### Option 1: Direct File Opening
Simply open `index.html` in your web browser by double-clicking it.

### Option 2: Using Live Server (Recommended)
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 3: Using a Local Server
```bash
# Using Node.js http-server (if npx is enabled)
npx http-server -p 8000

# Using Python 3
python -m http.server 8000

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📋 Features

### Niche Categories
- **Entrepreneurs**: Strategy workshops, mastermind sessions, networking
- **Creators**: Content creation, collaboration opportunities
- **Actors & Performers**: Workshops, showcases, industry networking
- **Bachelors & Groups**: Adventure activities, celebration experiences
- **Custom Retreats**: Tailored experiences for teams

### Featured Retreat
**Rishikesh: January 18-21, 2025**
- Morning yoga by the Ganges
- White water rafting
- Growth workshops
- Bonfire nights
- Temple visits
- ₹12,999 per person

### Interactive Elements
- Hero slideshow with 5 rotating images
- FAQ accordion
- Mobile-responsive navigation
- Booking form with validation
- Gallery with thumbnail selection

## 🔧 Configuration

### Google Apps Script Integration
Update the `GOOGLE_APPS_SCRIPT_URL` in `script.js`:
```javascript
const GOOGLE_APPS_SCRIPT_URL = "YOUR_URL_HERE";
```

### Razorpay Payment Integration
Update the `RAZORPAY_PAYMENT_LINK` in `script.js`:
```javascript
const RAZORPAY_PAYMENT_LINK = "YOUR_PAYMENT_URL_HERE";
```

### Image Customization
Replace the Unsplash URLs in `script.js` with your own images:
- `HERO_SLIDES` array for hero slideshow
- `RISHIKESH_GALLERY` array for retreat gallery

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Next Steps

1. **Add Your Content**:
   - Replace placeholder images with your retreat photos
   - Update contact information
   - Customize testimonials with real reviews

2. **Set Up Integrations**:
   - Configure Google Sheets for form submissions
   - Set up Razorpay payment gateway
   - Add email marketing integration

3. **SEO Optimization**:
   - Add Open Graph meta tags
   - Create sitemap.xml
   - Add Google Analytics

4. **Performance**:
   - Optimize and compress images
   - Minify CSS and JavaScript
   - Set up CDN for static assets

## 📞 Contact

- Phone: +91 9201667130
- Email: hello@growontrip.com
- Instagram: @growontrip
- Facebook: /growontrip
- YouTube: @growontrip

## 📝 License

Copyright © 2025 Grow on Trip. All rights reserved.

---

**Built with ❤️ for transformative journeys**
