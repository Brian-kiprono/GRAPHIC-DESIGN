Brian Kiprono · Senior Graphic Designer Portfolio
🎨 Professional Portfolio Website
A premium, single-page portfolio website for Brian Kiprono, Senior Graphic Designer. This masterpiece showcases design expertise, services, portfolio projects, client testimonials, and contact information with ultra-rich effects and animations.

📋 Table of Contents
Overview

Features

File Structure

Technologies Used

Setup Instructions

Customization Guide

Browser Compatibility

Performance

Credits

Contact

🚀 Overview
This is a premium portfolio website designed for a Senior Graphic Designer. It features a dark, elegant theme with gold/copper accents, glassmorphism effects, custom cursor interactions, particle backgrounds, and smooth animations. The site is fully responsive and optimized for all devices.

Live Preview: Open index.html in your browser

✨ Features
🎯 Visual Design
Dark Premium Theme - Elegant color palette with gold/copper accents

Glassmorphism - Modern blurred backgrounds and cards

Custom Cursor - Interactive dot with ring that responds to hover

Particle Background - Dynamic floating particles in the hero section

Animated Background - Subtle pulsing gradient shapes

Typed Text Animation - Dynamic role cycling in the hero section

Counter Animation - Numbers count up when scrolled into view

🛠️ Interactive Features
Sticky Navigation - Glass effect navigation that follows scroll

Mobile Menu - Responsive hamburger menu for mobile devices

Portfolio Filter - Filter projects by category (All, Branding, Digital, Print, Motion)

Contact Form - With validation and success notifications

Smooth Scrolling - Anchor links with smooth scroll behavior

Back to Top - Smooth scroll to top button

Parallax Effect - Subtle horizontal mouse-driven shape movement

Hover Effects - Smooth transitions on all interactive elements

📱 Responsive Design
Desktop - Full experience with all effects

Tablet (768-1024px) - Adjusted grid layouts

Mobile (480-768px) - Stacked layouts, larger touch targets

Small Mobile (<480px) - Optimized for tiny screens

🎨 Sections Included
Hero - Full-screen introduction with typed text and statistics

About - Professional profile with expertise tags and design philosophy

Services - 4 service cards (Brand Identity, UI/UX Design, Motion Graphics, Packaging Design)

Portfolio - 6 project items with category filtering

Testimonials - 3 client testimonials with star ratings

Contact - Contact form with validation and social links

Footer - Complete contact information and quick links

📁 File Structure
text
project-folder/
├── index.html          # Main HTML file
├── style.css           # Complete stylesheet
├── script.js           # Interactive functionality
└── README.md           # This documentation
💻 Technologies Used
Frontend
HTML5 - Semantic markup

CSS3 - Custom properties, flexbox, grid, animations

JavaScript (Vanilla) - No frameworks, pure JS

Libraries & CDN
Google Fonts - Playfair Display, Inter, Space Grotesk

Font Awesome 6 - Premium icon set

AOS - Animate On Scroll library

Particles.js - Particle background system

Design Principles
Mobile-First - Responsive from the ground up

Accessibility - Semantic HTML, proper ARIA attributes

Performance - Optimized animations, lazy loading

SEO - Meta tags, Open Graph, semantic structure

🔧 Setup Instructions
Option 1: Direct Open (Quick Preview)
bash
# Windows
start index.html

# Mac
open index.html

# Linux
xdg-open index.html
Option 2: Local Server (Recommended)
bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
Then open your browser and go to http://localhost:8000

Option 3: Live Server (VS Code)
Install the "Live Server" extension

Right-click on index.html

Select "Open with Live Server"

🎨 Customization Guide
Change Colors
In style.css, find the :root section:

css
:root {
    --primary: #d4a373;      /* Change this to your brand color */
    --primary-dark: #b8895a;
    --primary-light: #e8d5c0;
    /* ... other variables */
}
Update Personal Information
In index.html, update:

Name: Lines with "Brian Kiprono"

Title: "Senior Graphic Designer"

Email: kiprono.brian.rotich@gmail.com

Phone: +254 0792 217 375

Location: "Nairobi, Kenya"

GitHub: https://github.com/Brian-kiprono

LinkedIn: https://www.linkedin.com/in/brian-kiprono-b49354384

Add/Modify Projects
In index.html, duplicate a project card in the portfolio section:

html
<div class="work-item" data-category="branding">
    <div class="work-thumb">
        <i class="fas fa-crown project-icon"></i>
        <span class="work-category">Branding</span>
        <div class="work-overlay">
            <a href="#" class="work-preview"><i class="fas fa-eye"></i></a>
        </div>
    </div>
    <h3>Project Name</h3>
    <p>Project description</p>
</div>
Update Testimonials
Modify the 3 testimonial cards in the testimonials section:

html
<div class="testimonial-card-full">
    <div class="testimonial-stars">
        <i class="fas fa-star"></i>
        <!-- Add more stars as needed -->
    </div>
    <p class="testimonial-text-full">
        "Your testimonial text here."
    </p>
    <div class="testimonial-author-full">
        <div class="author-avatar">IN</div>
        <div class="author-info">
            <span class="author-name">Client Name</span>
            <span class="author-title">Client Title</span>
        </div>
    </div>
</div>
Change Statistics
In the hero section, update the data-count attributes:

html
<div class="stat-item">
    <span class="stat-number" data-count="120">0</span>
    <span class="stat-label">Projects</span>
</div>
Update Typed Text Roles
In script.js, modify the roles array:

javascript
const roles = [
    'Senior Graphic Designer',
    'Your Custom Role 1',
    'Your Custom Role 2',
    // Add more as needed
];
🌐 Browser Compatibility
Browser	Version	Support
Chrome	90+	✅ Full Support
Firefox	88+	✅ Full Support
Safari	14+	✅ Full Support
Edge	90+	✅ Full Support
Opera	76+	✅ Full Support
iOS Safari	14+	✅ Full Support
Chrome for Android	90+	✅ Full Support
⚡ Performance
Optimizations Applied
✅ Minimal external dependencies

✅ Lazy loading for sections

✅ GPU-accelerated CSS animations

✅ Debounced scroll and resize events

✅ Efficient DOM manipulation (vanilla JS)

✅ Optimized font loading with preconnect

Performance Scores (Expected)
Lighthouse: 90+ Performance

First Contentful Paint: < 1.5s

Largest Contentful Paint: < 2.5s

Total Blocking Time: < 300ms

Cumulative Layout Shift: < 0.1

📝 Credits
Design & Development - Brian Kiprono

Typography - Google Fonts

Icons - Font Awesome

Animations - AOS Library

Particles - Particles.js

📞 Contact
Brian Kiprono
📍 Nairobi, Kenya
📱 +254 0792 217 375
✉️ kiprono.brian.rotich@gmail.com

Social Links:

GitHub

LinkedIn

📄 License
This project is © 2026 Brian Kiprono. All rights reserved.

🙏 Acknowledgments
Special thanks to all clients who provided testimonials

Inspiration from modern design trends

Open source community for amazing libraries

🔄 Version History
v1.0.0 (2026)

Initial release

Full portfolio website

Premium design with all effects

Responsive and interactive

🚦 Quick Commands
bash
# Open website
start index.html

# Run with Python server
python -m http.server 8000

# Run with Node.js
npx http-server

# View on mobile
# Ensure your device is on the same network and visit: http://[YOUR_IP]:8000
🎯 Future Enhancements
Add dark/light mode toggle

Implement blog section

Add real project images

Connect contact form to backend

Add multilingual support

Implement case study pages

Add video portfolio items

Integrate with CMS for easy updates

Crafted with ❤️ in Nairobi, Kenya