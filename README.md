# Fakhriddin Makhamadkhonzoda - Backend Developer Portfolio

A modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- Modern Design with dark/light theme toggle
- GitHub API integration with real repository data
- Fully responsive and mobile-friendly
- SEO optimized with structured data
- PWA functionality with offline support
- Interactive components and smooth animations

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Ready for Netlify, Vercel, and other platforms

## Quick Start

1. Clone the repository
   ```bash
   git clone https://github.com/fakha2009/cvfakhridinkon.git
   cd cvfakhridinkon
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Run development server
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

### Netlify (Recommended)

1. Push your code to GitHub
2. Go to [https://app.netlify.com/](https://app.netlify.com/)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Add environment variable: `NEXT_PUBLIC_SITE_URL=https://your-domain.netlify.app`
7. Click "Deploy site"

**Note**: Netlify will automatically detect Next.js and deploy with full serverless functions support.

### Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy automatically

## Environment Variables

Create `.env.local` for local development:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GITHUB_URL=https://github.com/fakha2009
NEXT_PUBLIC_EMAIL=fakhridinkon2009@gmail.com
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── components/         # React components
│   ├── github/            # GitHub showcase page
│   ├── hooks/             # Custom hooks
│   └── lib/               # Utility functions
├── public/                # Static assets
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## License

MIT License - feel free to use as template for your portfolio.

---

**Built with Next.js and modern web technologies.**
