# CarCrafters - Landing Page

A stunning, modern landing page for CarCrafters, a car showcase website designed for car enthusiasts, buyers, and anyone exploring their automotive options.

##  Features

### Design Elements
- **Glassmorphic UI**: Beautiful frosted glass effects with backdrop blur
- **Blue-to-Aqua Gradient Theme**: Premium color palette with smooth gradients
- **Dark Mode**: Toggle between light and dark themes with localStorage persistence
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices
- **Smooth Animations**: Fade-in transitions, hover effects, and scroll animations

### Sections
1. **Hero Carousel**: Full-width auto-sliding carousel with 3 featured car images
2. **Navigation Bar**: Sticky navbar with smooth scroll and dark mode toggle
3. **Feature Cards**: 4 glassmorphic cards highlighting key features
4. **About Section**: Information about CarCrafters with image gallery
5. **Gallery Preview**: 6 car showcase cards with hover overlays
6. **Call-to-Action**: Prominent CTA section with gradient buttons
7. **Footer**: Comprehensive footer with social links and site navigation

### Interactivity
- Auto-playing carousel with manual controls
- Smooth scroll for anchor links
- Dark mode toggle with icon animation
- Scroll-triggered animations using Intersection Observer
- Parallax effects on hero section
- Button ripple effects
- Active navigation link highlighting

##  Getting Started

### Prerequisites
- Python 3.x installed on your system

### Running the Server

1. **Navigate to the project directory**:
   ```bash
   cd CarCrafters
   ```

2. **Run the Python server**:
   ```bash
   python server.py
   ```

3. **Open your browser** and visit:
   ```
   http://localhost:8000
   ```

4. **Stop the server** by pressing `Ctrl+C` in the terminal

##  Project Structure

```
CarCrafters/
├── templates/
│   └── index.html          # Main HTML file
├── static/
│   ├── css/
│   │   └── style.css       # Custom styles
│   └── js/
│       └── main.js         # JavaScript functionality
├── server.py               # Python static web server
└── README.md              # This file
```

##  Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styles with glassmorphism and gradients
- **JavaScript (ES6+)**: Interactive features
- **Bootstrap 5.3.2**: Layout and components (via CDN)
- **Bootstrap Icons**: Icon library (via CDN)
- **Google Fonts**: Inter & Outfit fonts (via CDN)
- **Python**: Simple HTTP server

##  Image Sources

All car images are sourced from pinterest

## 🎯 Key Features Explained

### Glassmorphism
The site uses modern glassmorphic design with:
- `backdrop-filter: blur()` for frosted glass effect
- Semi-transparent backgrounds
- Subtle borders and shadows

### Dark Mode
- Toggle button in navigation bar
- Persists preference in localStorage
- Smooth color transitions
- Dynamic icon changes

### Responsive Design
- Mobile-first approach
- Breakpoints: 576px, 768px, 991px
- Flexible grid layouts
- Optimized images

### Animations
- Fade-in animations on carousel captions
- Scroll-triggered animations using Intersection Observer
- Hover effects on cards and buttons
- Parallax scrolling on hero section

## 🔧 Customization

### Colors
Edit CSS variables in `static/css/style.css`:
```css
:root {
    --primary-blue: #0066ff;
    --primary-aqua: #00d4ff;
    --dark-bg: #0a0e27;
    /* ... more variables */
}
```

### Images
Replace Unsplash URLs in `templates/index.html` with your own images.

### Content
Edit text content directly in `templates/index.html`.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

This project is created for demonstration purposes. Feel free to use and modify as needed.

## 🙏 Credits

- **Design**: Modern glassmorphic UI principles
- **Images**: [Unsplash](https://unsplash.com)
- **Fonts**: [Google Fonts](https://fonts.google.com)
- **Icons**: [Bootstrap Icons](https://icons.getbootstrap.com)
- **Framework**: [Bootstrap 5](https://getbootstrap.com)

---

**Built with ❤️ for car enthusiasts**
