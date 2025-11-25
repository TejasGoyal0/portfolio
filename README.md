# Portfolio Website

A modern, beautiful portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern glassmorphism design with gradient backgrounds
- 📱 Fully responsive design
- ✨ Smooth animations using Framer Motion
- 🚀 Built with Next.js 14 and TypeScript
- 🎯 All sections from the reference portfolio:
  - Hero/Introduction
  - About
  - Work Experience
  - Education
  - Skills
  - Projects
  - Positions of Responsibility
  - Achievements
  - Contact Form

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization

1. **Update Personal Information**: Edit the components in the `/components` directory to add your own information:
   - `Hero.tsx` - Update name and tagline
   - `About.tsx` - Update about section
   - `WorkExperience.tsx` - Update work experience data
   - `Education.tsx` - Update education details
   - `Skills.tsx` - Update skills list
   - `Projects.tsx` - Update projects
   - `Positions.tsx` - Update positions of responsibility
   - `Achievements.tsx` - Update achievements
   - `Contact.tsx` - Update contact information and social links

2. **Update Resume**: Place your resume PDF in the `public` folder and update the link in `Hero.tsx`

3. **Update Colors**: Modify the color scheme in `tailwind.config.js` and `globals.css`

4. **Update Metadata**: Edit `app/layout.tsx` to update the page title and description

## Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## License

MIT


