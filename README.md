# Portfolio Website - Nitin Singh

A modern, high-performance portfolio website built with React, TypeScript, Tailwind CSS v4, and Framer Motion. Features a futuristic cyber/tech aesthetic with smooth animations and dark/light mode support.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

### Core Features
- ✨ **Modern Design**: Futuristic cyber/tech aesthetic with dark mode
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- ⚡ **High Performance**: Built with Vite for lightning-fast development and builds
- 🎭 **Smooth Animations**: Framer Motion powered animations throughout
- 🎯 **SEO Optimized**: Semantic HTML and proper meta tags
- ✨ **Interactive Particles**: Mouse-following particle effects in Hero section

### Sections
1. **Hero Section**: Eye-catching introduction with gradient text and CTA buttons
2. **Tech Stack**: Showcase of technologies with interactive cards
3. **Experience**: Professional timeline with detailed work history
4. **Projects**: Featured projects with expandable details and descriptions
5. **Extra**: Technical support & operations experience
6. **Contact**: Easy-to-use contact cards with direct links

### Interactive Elements
- 🎨 Enhanced hover effects (lift, scale, glow) on all interactive components
- ✨ Mouse-following particle effects in Hero section
- 📊 Scroll-triggered animations for engaging user experience
- 🎯 Responsive navigation with mobile menu
- 📖 Expandable project and experience details

## 🛠️ Tech Stack

### Core Technologies
- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.4** - Build tool and dev server
- **Bun** - Fast package manager and runtime

### Styling & Animation
- **Tailwind CSS v4** - Utility-first CSS framework (CSS-first, no config file)
- **Framer Motion 12.23.24** - Animation library
- **Lucide React** - Beautiful icon set

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📦 Installation

### Prerequisites
- [Bun](https://bun.sh/) installed on your system
- Node.js 18+ (for compatibility)

### Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd portfolio-section
```

2. **Install dependencies**
```bash
bun install
```

3. **Start development server**
```bash
bun run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

```bash
# Development server with hot reload
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview

# Lint code
bun run lint
```

## 📁 Project Structure

```
portfolio-section/
├── src/
│   ├── components/          # React components
│   │   ├── Background.tsx   # Animated background with theme support
│   │   ├── Contact.tsx      # Contact section
│   │   ├── Experience.tsx   # Work experience timeline
│   │   ├── Extra.tsx        # Additional experience section
│   │   ├── Hero.tsx         # Hero/landing section
│   │   ├── Layout.tsx       # Main layout wrapper
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── Projects.tsx     # Projects showcase
│   │   ├── TechStack.tsx    # Technology stack grid
│   │   └── ThemeToggle.tsx  # Theme switcher button
│   ├── store/               # State management
│   │   └── themeStore.ts    # Zustand theme store
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles & Tailwind config
├── public/                  # Static assets
├── dist/                    # Production build output
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── README.md                # This file
```

## 🎨 Customization

### Theme Colors
The color scheme is defined in `src/index.css` using Tailwind v4's `@theme` directive:

```css
@theme {
  --color-background: #030712;  /* Deep dark blue */
  --color-surface: #111827;     /* Dark gray */
  --color-primary: #06b6d4;     /* Cyan */
  --color-secondary: #8b5cf6;   /* Purple */
  --color-accent: #f472b6;      /* Pink */
}
```

### Typography
Fonts are loaded from Google Fonts:
- **Display Font**: Outfit (headings)
- **Body Font**: Inter (content)

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add it to `src/App.tsx`
3. Add navigation link in `src/components/Navbar.tsx`

## 🌟 Key Features Explained

### Dark/Light Mode Toggle
- **Implementation**: Zustand store with localStorage persistence
- **Location**: Fixed button in bottom-right corner
- **Animation**: Smooth icon rotation and color transitions
- **Persistence**: Theme preference saved across sessions

### Enhanced Hover Effects
All interactive elements feature sophisticated hover animations:
- **Tech Stack Cards**: Lift (-8px), scale (1.05x), glow shadow
- **Contact Cards**: Lift (-5px), scale (1.02x), XL shadow
- **Project Cards**: Lift (-10px), scale (1.02x), 2XL shadow
- **Hero Buttons**: Scale (1.05x), custom glow effects

### Responsive Design
- **Mobile**: Single column layout, hamburger menu
- **Tablet**: 2-column grids, expanded navigation
- **Desktop**: Full multi-column layouts, all features visible

## 📊 Performance

### Build Output
- **Bundle Size**: ~325 KB (gzipped: ~103 KB)
- **Build Time**: ~4 seconds
- **Dev Server**: Hot Module Replacement (HMR) enabled

### Optimizations
- CSS transitions for color changes (GPU accelerated)
- Framer Motion for complex animations
- Lazy loading for images
- Optimized bundle splitting

## 🚀 Deployment

### Build for Production
```bash
bun run build
```

This creates an optimized production build in the `dist/` directory.

### Deployment Options
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Use `gh-pages` package
- **Custom Server**: Serve `dist/` folder with any static file server

### Environment Variables
No environment variables required for basic deployment.

## 📝 Content Updates

### Personal Information
Update the following files with your information:

1. **Hero Section** (`src/components/Hero.tsx`):
   - Name, role, tagline

2. **Experience** (`src/components/Experience.tsx`):
   - Work history, dates, descriptions

3. **Projects** (`src/components/Projects.tsx`):
   - Project details, images, links

4. **Contact** (`src/components/Contact.tsx`):
   - Email, phone, location

5. **Extra** (`src/components/Extra.tsx`):
   - Additional experience

## 🎯 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This is a personal portfolio project, but suggestions and improvements are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Nitin Singh**
- Email: nitinsinghji12@gmail.com
- Phone: +91 7000080870
- Location: Bengaluru, India

## 🙏 Acknowledgments

- [React](https://react.dev/) - UI library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide](https://lucide.dev/) - Icon set
- [Unsplash](https://unsplash.com/) - Project images
- [Vite](https://vitejs.dev/) - Build tool

## 📸 Screenshots

### Dark Mode
The default theme features a cyber/tech aesthetic with cyan and purple accents.

### Light Mode
Clean, professional light theme with reduced opacity effects.

### Mobile View
Fully responsive design with mobile-optimized navigation and layouts.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS v4**
