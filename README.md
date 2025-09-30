# Gideon Kirumira — Enterprise. Safety. Legacy.

A luxury, modern website for Gideon Kirumira, showcasing safety-led entrepreneurship, enterprise services, and community impact initiatives in Uganda.

## 🎯 Project Overview

This is a production-grade Next.js website featuring:
- **Old-money meets modern executive** aesthetic
- Black-on-black design with champagne-gold accents (dark mode)
- Clean white design with gold accents (light mode)
- **Theme toggle** - Switch between dark and light modes
- Cinematic imagery and refined typography
- Framer Motion animations
- **Fully responsive** - Optimized for all mobile devices, tablets, and desktops
- SEO-optimized with JSON-LD structured data
- Touch-optimized for mobile devices

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Cormorant Garamond, Inter)

## 📦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gideon-site
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp env.example .env.local
```

4. Update `.env.local` with your configuration:
```env
NEXT_PUBLIC_SITE_URL=https://gideonkirumira.com
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
gideon-site/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact form
│   ├── enterprises/       # Enterprise portfolio
│   ├── events/            # Events and speaking
│   ├── insights/          # Blog/articles
│   ├── legal/             # Privacy & Terms
│   ├── media/             # Media kit and press
│   ├── motorsport/        # Motorsport safety
│   ├── philanthropy/      # Community impact
│   ├── social/            # Social media feeds
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── header/           # Site header
│   ├── footer/           # Site footer
│   ├── hero/             # Hero sections
│   ├── nav/              # Navigation
│   ├── seo/              # SEO components
│   └── ui/               # UI primitives
├── data/                 # JSON data files
│   ├── companies.json    # Enterprise data
│   ├── events.json       # Events data
│   ├── press.json        # Press coverage
│   └── social.json       # Social media
├── lib/                  # Utilities
│   ├── siteConfig.ts     # Site configuration
│   └── utils.ts          # Helper functions
├── public/               # Static assets
│   └── images/          # Image assets
└── tailwind.config.ts    # Tailwind configuration
```

## 🎨 Design System

### Colors

**Dark Mode (Default):**
- **Onyx:** `#0A0A0A` - Primary background
- **Obsidian:** `#111111` - Surface background
- **Ivory:** `#F8F6F2` - Primary text
- **Champagne Gold:** `#D4AF37` - Accent color
- **Smoke:** `#6E6E6E` - Muted text

**Light Mode:**
- **White:** `#FFFFFF` - Primary background
- **Light Gray:** `#F5F5F5` - Surface background
- **Black:** `#0A0A0A` - Primary text
- **Darker Gold:** `#B8941E` - Accent color
- **Gray:** `#666666` - Muted text

### Typography

- **Display/Headings:** Cormorant Garamond
- **Body/UI:** Inter
- Fluid typography with responsive scaling

### Components

All components follow the luxury aesthetic with:
- Gold shimmer hover effects
- Subtle animations
- Glass morphism where appropriate
- Generous whitespace
- Dark/Light mode support
- Touch-optimized interactions
- Responsive breakpoints for all devices

## 📝 Content Management

### Updating Company Information

Edit `data/companies.json` to update enterprise information. Mark any unverified information with `[VERIFY]` comments.

### Adding Press Coverage

Add new entries to `data/press.json`:
```json
{
  "id": "unique-id",
  "publisher": "Publication Name",
  "title": "Article Title",
  "date": "2024-01-01",
  "link": "https://...",
  "thumbnail": "/images/press/logo.png",
  "excerpt": "Brief description..."
}
```

### Managing Events

Update `data/events.json` for upcoming and past events.

### Social Media

Update `data/social.json` with latest posts (placeholders for now).

## 🔧 Customization

### Replacing Placeholders

1. **Images:** Replace placeholder images in `/public/images/` with actual photos
2. **Company Info:** Update `[VERIFY]` markers in content with verified information
3. **Social Feeds:** Wire up real social media APIs or use Elfsight/Taggbox widgets

### Adding Real Backend

The site is currently frontend-only. To add backend functionality:

1. **Contact Form:** Implement server action in `app/contact/page.tsx`
2. **Newsletter:** Integrate with email service (Resend, SendGrid, etc.)
3. **Analytics:** Add Google Analytics or Plausible in `app/layout.tsx`

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy!

### Other Platforms

The site can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- Self-hosted

### Build Commands

```bash
# Production build
npm run build

# Start production server
npm run start

# Lint
npm run lint
```

## ✅ Acceptance Criteria

- ✅ Runs with zero type errors
- ✅ All routes render responsively
- ✅ Sticky glass navigation with gold accents
- ✅ Gold shimmer hover effects
- ✅ **Dark/Light mode toggle** with smooth transitions
- ✅ **Fully responsive** on all devices (mobile, tablet, desktop)
- ✅ Touch-optimized for mobile devices
- ✅ Comprehensive page coverage
- ✅ SEO metadata and JSON-LD
- ✅ Accessibility features (ARIA, focus states, keyboard navigation)
- ✅ Mobile-first responsive design

## 🎯 Performance Targets

- **Performance:** ≥ 90
- **Accessibility:** ≥ 95
- **Best Practices:** ≥ 95
- **SEO:** ≥ 95

Run Lighthouse audit to verify.

## 📄 License

All rights reserved © 2024 Gideon Kirumira

## 🤝 Support

For questions or support:
- Email: admin@gideonkirumira.com
- Press: press@gideonkirumira.com
- Partnerships: partnerships@gideonkirumira.com

---

**Note:** This is a frontend-only build. Backend functionality (contact forms, analytics, etc.) can be added as needed. All `[VERIFY]` markers indicate content that should be verified with actual business information before going live.
