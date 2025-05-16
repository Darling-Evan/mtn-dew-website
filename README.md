# Mountain Dew Fan Website

A modern, interactive website showcasing Mountain Dew flavors, built with Next.js and enhanced with AI assistance. This project demonstrates the power of combining human creativity with AI tools to create engaging web experiences.

## Features

### Interactive Flavor Showcase

- Dynamic flavor cards with smooth animations
- Interactive 3D card flipping to reveal "Did You Know?" facts
- Progressive loading of flavors as you scroll
- Responsive design that works on all devices

### Immersive UI Elements

- Animated mountain background with parallax zoom effect
- Glowing text effects and smooth transitions
- Semi-transparent overlays for better readability
- Interactive bottle image on the home page

### Navigation

- Responsive navbar with smooth transitions
- Transparent navbar on specific pages
- Footer with quick links and contact information
- Smooth page transitions

## Technical Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Images**: Next.js Image Optimization
- **Development**: TypeScript for type safety

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── flavors/           # Flavors showcase
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── Footer.tsx         # Site footer
│   ├── Hero.tsx           # Home page hero section
│   ├── MountainBackground.tsx  # Animated background
│   ├── Navbar.tsx         # Navigation bar
│   └── StaticMountainBackground.tsx  # Static background
└── public/               # Static assets
    └── images/          # Image files
```

## Key Components

### MountainBackground

- Implements a parallax zoom effect based on scroll position
- Uses CSS transforms for smooth performance
- Includes gradient overlays for text readability

### Flavor Cards

- Built with Framer Motion for smooth animations
- Implements 3D card flipping using CSS transforms
- Progressive loading with viewport detection
- Responsive grid layout

### Navbar

- Transparent on specific pages
- Smooth background transitions
- Mobile-responsive with hamburger menu
- Active page indicators

## Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Performance Optimizations

- Image optimization using Next.js Image component
- Lazy loading for off-screen content
- Priority loading for above-the-fold images
- Smooth animations with hardware acceleration
- Efficient state management for interactive elements

## Future Enhancements

- Add more Mountain Dew flavors
- Implement flavor filtering and search
- Add user reviews and ratings
- Create a flavor comparison feature
- Add more interactive elements

## Credits

- Created with AI assistance using Cursor IDE and GPT-4
- Images and content are for demonstration purposes only
- Not affiliated with PepsiCo or Mountain Dew

## License

This project is created for educational and demonstration purposes only. All Mountain Dew related trademarks and copyrights belong to PepsiCo.
