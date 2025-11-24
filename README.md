# Személyes Portfólió

A modern, responsive személyes portfólió Next.js 14-gyel, TypeScript-szel és Tailwind CSS-sel készítve.

## Features

- ⚡ Built with Next.js 14 App Router
- 🎨 Modern, clean design with Tailwind CSS
- 📱 Fully responsive
- 🌙 Dark mode support
- ⚙️ TypeScript for type safety
- 🚀 Optimized for performance

## Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Home page
├── components/
│   ├── Navigation.tsx   # Navigation bar
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Projects.tsx     # Projects showcase
│   └── Contact.tsx      # Contact form
└── public/              # Static assets
```

## Customization

1. Update your personal information in the components:
   - `components/Hero.tsx` - Name and title
   - `components/About.tsx` - About text and skills
   - `components/Projects.tsx` - Your projects
   - `components/Contact.tsx` - Contact email and social links

2. Update metadata in `app/layout.tsx`:
   - Title and description

3. Add your images to the `public/` folder and reference them in components

## Build for Production

```bash
npm run build
npm start
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

