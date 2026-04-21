# My Portfolio Website

A modern, elegant portfolio website inspired by india-mahdavi.com design patterns. Features a clean, responsive layout with smooth interactions and an intuitive user experience.

## Features

- **Responsive Design** - Mobile-friendly layout that works on all screen sizes
- **Modern Aesthetic** - Clean design with elegant typography and color scheme
- **Interactive Elements** - Smooth animations, hover effects, and transitions
- **Navigation** - Sticky header with menu, search functionality
- **Gallery** - Masonry-style project gallery with hover effects
- **Sections**
  - About - Introduction and overview
  - Projects - Featured project gallery
  - Expertise - Skills and capabilities
  - Values - Core principles
  - Contact - Contact form

## Structure

```
my-website/
├── index.html      # Main HTML file
├── styles.css      # All CSS styles
├── script.js       # JavaScript interactions
└── README.md       # This file
```

## Design Details

- **Primary Color**: Orange (#F25716)
- **Font**: System fonts for optimal performance
- **Layout**: Grid-based responsive design
- **Interactions**: Smooth scrolling, animations, and transitions

## Features Included

1. **Sticky Header** - Navigation stays visible while scrolling
2. **Mobile Menu** - Full-screen mobile navigation
3. **Search Functionality** - Quick search panel
4. **Gallery Grid** - Dynamic masonry layout
5. **Form Validation** - Contact form with validation
6. **Smooth Scrolling** - Elegant anchor link navigation
7. **Fade-in Animations** - Sections animate in on scroll

## Getting Started

Simply open `index.html` in your web browser. No build tools or dependencies required.

### Local Development

If you want to run this with a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server
```

Then visit `http://localhost:8000`

## Customization

### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #F25716;    /* Change this */
    --secondary-color: #333;     /* Or this */
    --light-color: #f5f5f5;
}
```

### Update Content
Edit `index.html` to:
- Change portfolio title and description
- Update project information
- Modify expertise and values sections
- Update contact information

### Add Your Projects
Add new gallery items in the `gallery__grid` section:
```html
<div class="gallery__item">
    <div class="gallery__image" style="background-image: url(your-image.jpg);"></div>
    <h3>Your Project Name</h3>
</div>
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

This project is open source and available for personal use.

---

Created with attention to modern web design principles and user experience.
