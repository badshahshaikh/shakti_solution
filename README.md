# Saktis Solutions - One-Page Website

A professional one-page website for Saktis Solutions built with Next.js, React, and Tailwind CSS.

## Features

✨ **Modern Design**
- Clean and professional blue and white color scheme
- Responsive design that works on all screen sizes
- Smooth scrolling navigation

🎨 **Key Sections**
- **Hero Section**: Full-screen viewport with integrated navigation, background image support, logo, and prominent CTAs
- **About Section**: Mission, vision, and company information
- **Services Section**: Showcase of 6 key services
- **Contact Section**: Contact form, information, and map integration area
- **Footer**: Social links, quick navigation, and newsletter signup

♿ **Accessibility**
- Proper ARIA labels and semantic HTML
- Keyboard navigation support
- Screen reader compatible
- Alt text for all images

📱 **Responsive Design**
- Mobile-first approach
- Optimized for tablets and desktops
- Hamburger menu for mobile devices

## Getting Started

### Prerequisites
- Node.js 18.18 or later
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/badshahshaikh/shakti_solution.git
cd shakti_solution
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Adding Your Background Image
1. Place your hero background image in the `public` folder (e.g., `public/hero-background.jpg`)
2. Update the Hero component (`components/Hero.tsx`) - see `HERO_BACKGROUND_GUIDE.md` for detailed instructions

### Adding Your Logo
1. Place your logo image in the `public` folder (e.g., `public/logo.png`)
2. Update the Hero component (`components/Hero.tsx`) to use your logo - see `HERO_BACKGROUND_GUIDE.md`

### Updating Content
- **Company Information**: Edit `components/About.tsx`
- **Services**: Modify the services array in `components/Services.tsx`
- **Contact Details**: Update `components/Contact.tsx`
- **Colors**: Adjust Tailwind classes throughout the components

### Color Scheme
The website uses a blue and white color palette:
- Primary Blue: `#2563eb` (blue-600)
- Light Blue: `#eff6ff` (blue-50)
- White: `#ffffff`
- Dark Text: `#111827` (gray-900)

## Technology Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Linting**: ESLint

## Project Structure

```
shakti_solution/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Full-screen hero with navigation
│   ├── About.tsx           # About section
│   ├── Services.tsx        # Services section
│   ├── Contact.tsx         # Contact section
│   └── Footer.tsx          # Footer
├── public/                 # Static assets (add logo & background here)
└── package.json
```

## SEO Optimization

The website includes:
- Semantic HTML structure
- Meta tags for title and description
- Server-side rendering with Next.js
- Optimized images with Next.js Image component

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact:
- Email: info@saktissolutions.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ by Saktis Solutions

