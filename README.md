# Akhilesh Yadav - Portfolio Website

A modern, responsive developer portfolio website built with React, TypeScript, Vite, and TailwindCSS.

## Features

- 🎨 Modern, clean design with dark/light theme toggle
- ⚡ Fast development with Vite
- 🎭 Smooth animations and transitions
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🌙 Dark mode support
- ⌨️ TypeScript for type safety
- 🎯 Accessible UI components (Radix UI)
- 📦 Pre-built component library

## Sections

- **Hero** - Animated introduction with typing effect
- **About** - Skills and experience overview
- **Projects** - Featured projects with descriptions
- **Tech Stack** - Technologies and tools
- **AI Tools** - AI/ML technologies and frameworks
- **Certifications** - Professional certifications
- **Contact** - Contact form and social links

## Prerequisites

- Node.js (v16 or higher)
- pnpm (or npm/yarn)

## Installation

1. Navigate to the project directory:
```bash
cd client
```

2. Install dependencies:
```bash
pnpm install
```

Or if using npm:
```bash
npm install
```

Or if using yarn:
```bash
yarn install
```

## Development

Start the development server:

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`

## Build for Production

Build the project:

```bash
pnpm build
```

The optimized production files will be in the `dist/` folder.

## Preview Production Build

Preview the production build locally:

```bash
pnpm preview
```

## Project Structure

```
client/
├── components/           # Reusable UI components
│   ├── ui/              # Radix UI components
│   ├── Layout.tsx       # Main layout wrapper
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Projects.tsx     # Projects showcase
│   ├── TechStack.tsx    # Tech stack display
│   ├── AITools.tsx      # AI/ML tools section
│   ├── Certifications.tsx # Certifications
│   └── Contact.tsx      # Contact form
├── pages/               # Page components
│   ├── Index.tsx        # Home page
│   └── NotFound.tsx     # 404 page
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── App.tsx              # Main app component
├── global.css           # Global styles
├── index.html           # HTML entry point
├── vite.config.ts       # Vite configuration
├── tailwind.config.ts   # TailwindCSS configuration
├── tsconfig.json        # TypeScript configuration
├── postcss.config.js    # PostCSS configuration
└── package.json         # Project dependencies

```

## Customization

### Update Personal Information

Edit `client/components/Hero.tsx` and other components to update:
- Name and title
- Bio and description
- Project details
- Contact information
- Social media links

### Modify Colors

Edit `client/global.css` to change the color scheme:
- Update CSS variables in `:root` for light theme
- Update CSS variables in `.dark` for dark theme

### Add New Projects

Edit `client/components/Projects.tsx` and add new project objects to the `projects` array.

## Deployment

### Deploy to Netlify

1. Build the project:
```bash
pnpm build
```

2. Drag and drop the `dist/` folder to Netlify

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Set build command to: `pnpm build`
4. Set output directory to: `dist`

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Radix UI** - Accessible components
- **React Router** - Client-side routing
- **Lucide React** - Icons
- **Framer Motion** - Animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Author

**Akhilesh Yadav**
- Full Stack Engineer at Infosys
- [GitHub](https://github.com/akhilesh)
- [LinkedIn](https://linkedin.com/in/akhilesh)
