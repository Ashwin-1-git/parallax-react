# Pizza Hut Clone Website

A modern, responsive Pizza Hut clone website built with React, featuring parallax effects, slider carousels, and Bootstrap styling.

## Features

- 🎨 **Modern UI/UX** - Beautiful and responsive design
- 🎭 **Parallax Effects** - Smooth parallax scrolling on hero and about sections
- 🎠 **Slider/Carousel** - Interactive menu slider with react-slick
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🎯 **Bootstrap Integration** - Using React Bootstrap for components
- ⚡ **Smooth Animations** - CSS animations and transitions throughout

## Technologies Used

- React 18.2.0
- React Bootstrap 2.9.0
- Bootstrap 5.3.0
- react-parallax 3.3.0
- react-slick 0.29.0
- slick-carousel 1.8.1

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation bar with scroll effect
│   ├── Hero.js            # Hero section with parallax
│   ├── Menu.js            # Menu section with slider
│   ├── About.js           # About section with parallax
│   ├── Contact.js          # Contact/Order form
│   └── Footer.js          # Footer component
├── App.js                 # Main app component
├── App.css                # App styles
├── index.js               # Entry point
└── index.css              # Global styles
```

## Sections

1. **Header** - Sticky navigation with scroll effect
2. **Hero** - Parallax hero section with call-to-action buttons
3. **Menu** - Pizza menu with carousel slider
4. **About** - About section with parallax background and statistics
5. **Contact** - Order form and contact information
6. **Footer** - Footer with links and contact info

## Customization

You can easily customize:
- Colors in CSS files (primary: #dc3545, secondary: #ffc107)
- Pizza menu items in `Menu.js`
- Images by replacing URLs in components
- Text content in respective component files

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## License

This project is for educational purposes only.

