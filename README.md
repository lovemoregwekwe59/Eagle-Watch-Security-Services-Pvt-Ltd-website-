# Eagle Watch Security Services

A polished Next.js website for Eagle Watch Security Services, designed around the supplied reference layout and rebuilt as a production-ready App Router experience.

## Features
- Hero, trust bar, about/EAGLE values, services, field log, industries, technology, why-us, and contact sections
- Accessible, motion-aware UI with reduced motion support
- Contact form API route with validation and email delivery using Resend
- SEO metadata, Open Graph tags, sitemap, and robots instructions
- Responsive layout and optimized image-ready structure

## Environment variables
Create a .env.local file with:

```env
NEXT_PUBLIC_SITE_URL=https://eaglewatchsecurity.co.zw
CONTACT_EMAIL=info@eaglewatchsecurity.co.zw
RESEND_API_KEY=your_resend_key
RESEND_FROM='Eagle Watch Security <onboarding@resend.dev>'
```

## Development
```bash
npm install
npm run dev
```

## Deployment
Deploy to Vercel with the same environment variables configured in the project settings.
