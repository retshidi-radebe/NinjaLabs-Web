# Ninja Labs - Official Website

A modern, high-performance website for Ninja Labs built with Next.js 15, TypeScript, and Tailwind CSS. Features stunning animations, responsive design, and a professional dark theme.

## Features

- **Modern Design**: Sleek black and silver color scheme with glassmorphism effects
- **Smooth Animations**: Powered by Framer Motion for fluid page transitions and micro-interactions
- **Fully Responsive**: Mobile-first design that works seamlessly on all devices
- **SEO Optimized**: Complete meta tags, sitemap, and robots.txt for search engine visibility
- **Performance Focused**: Built with Next.js 15 for optimal loading speeds
- **Type-Safe**: Written in TypeScript for better developer experience and fewer bugs

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Form Validation**: React Hook Form + Zod
- **Icons**: Heroicons (via SVG)

## Pages

1. **Home** (`/`) - Hero section with animated elements, stats, services preview, and tech stack
2. **Services** (`/services`) - Comprehensive service offerings with detailed cards
3. **Portfolio** (`/portfolio`) - Filterable project showcase with category filters
4. **About** (`/about`) - Company mission, values, tech expertise, and timeline
5. **Contact** (`/contact`) - Contact form with validation, contact info, and FAQ

## Key Components

- `Navbar` - Responsive navigation with scroll effects
- `Footer` - Full sitemap and social links
- `ServiceCard` - Animated service display cards
- `PortfolioCard` - Project showcase cards with hover effects
- `NinjaLoader` - Custom animated loading component
- `ScrollProgress` - Progress bar indicator
- `BackToTop` - Animated scroll-to-top button

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ninjas-lab
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
ninjas-lab/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # Sitemap generation
│   └── icon.tsx           # Favicon generation
├── components/            # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ServiceCard.tsx
│   ├── PortfolioCard.tsx
│   ├── NinjaLoader.tsx
│   ├── ScrollProgress.tsx
│   └── BackToTop.tsx
├── public/                # Static assets
│   ├── assets/
│   │   └── logo/
│   │       └── fulllogo.jpg
│   └── robots.txt
└── package.json
```

## Color Scheme

- **Primary Black**: `#000000`
- **Primary White**: `#FFFFFF`
- **Accent Silver**: `#C0C0C0`
- **Secondary Dark**: `#0a0a0a`
- **Gray**: `#808080`

## Customization

### Updating Colors

Edit `app/globals.css` to modify the color scheme:

```css
:root {
  --background: #000000;
  --foreground: #ffffff;
  --accent: #C0C0C0;
  --secondary: #1a1a1a;
}
```

### Adding New Pages

1. Create a new folder in `app/` directory
2. Add `page.tsx` for the page content
3. Add `metadata.ts` for SEO metadata (optional)
4. Update `components/Navbar.tsx` to include the new link

## Performance Optimizations

- Image optimization with Next.js Image component
- Lazy loading for components below the fold
- Code splitting for optimal bundle sizes
- Font optimization with `next/font`
- Static page generation where possible

## SEO Features

- Dynamic meta tags for each page
- OpenGraph tags for social media sharing
- Structured sitemap.xml
- Robots.txt for search engine crawlers
- Semantic HTML structure
- Fast loading times for better rankings

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Contact

- **Email**: info@ninjalabs.tech
- **Phone**: +1 (555) 123-4567
- **Location**: San Francisco, CA

---

Built with precision by Ninja Labs 🥷
