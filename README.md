# Mountain Dew Fan Website

A modern, interactive website showcasing Mountain Dew flavors, built with Next.js and enhanced with AI assistance.

## Features

### Interactive Flavor Showcase

- Dynamic flavor cards with 3D flip animations
- Smooth scroll-based fade effects for flavor cards
- Detailed flavor information with ingredients and descriptions
- Responsive grid layout for optimal viewing on all devices

### Immersive UI Elements

- Animated mountain background with parallax scrolling
- Interactive bottle image in hero section with hover effects
- Smooth page transitions and loading states
- Modern glassmorphism design elements

### Navigation & User Experience

- Responsive navigation bar with mobile menu
- Smooth scrolling to sections
- Interactive hover effects on all buttons and links
- Consistent styling across all pages

### Promotions Page

- Dedicated page for current promotions and new flavors
- Interactive promotion cards with hover effects
- External links to promotion details
- Newsletter subscription for updates

### Contact & Social Integration

- Contact form with validation
- Social media integration (Instagram, LinkedIn)
- Interactive hover effects on social links
- Professional contact information display

## Technical Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Icons**: Custom SVG icons
- **Images**: Next.js Image optimization

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── flavors/           # Flavors page
│   ├── promotions/        # Promotions page
│   ├── about/            # About page
│   └── contact/          # Contact page
├── components/            # Reusable components
│   ├── Navbar.tsx        # Navigation component
│   ├── Footer.tsx        # Footer component
│   ├── Hero.tsx          # Hero section
│   └── MountainBackground.tsx  # Animated background
└── styles/               # Global styles
```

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

For docker:

5. docker-compose build

6. docker-compose up -d

7. docker-compose down

## Performance Optimizations

- Image optimization using Next.js Image component
- Lazy loading for images and components
- Efficient animations using Framer Motion
- Responsive design for all screen sizes
- Optimized SVG icons

## Future Enhancements

- [ ] Add user authentication
- [ ] Implement a blog section
- [ ] Add more interactive features
- [ ] Integrate with a backend for dynamic content
- [ ] Add more social media integrations
- [ ] Implement a search functionality

## Credits

- Created by Evan Darling
- Built with Next.js and AI assistance
- Design inspired by Mountain Dew's brand identity

## License

This project is for demonstration purposes only. Mountain Dew is a registered trademark of PepsiCo. This website is not affiliated with PepsiCo.

---

Feel free to connect with me:

- Instagram: [@evan_darling77](https://www.instagram.com/evan_darling77/)
- LinkedIn: [Evan Darling](https://www.linkedin.com/in/evan-darling-b2a704266/)
