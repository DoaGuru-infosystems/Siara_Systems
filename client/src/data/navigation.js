import { serviceCategories } from './services'

/**
 * Main Navigation Configuration
 * Single source of truth for Navbar, MegaMenu, MobileMenu, and Footer
 */
export const navigationConfig = {
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    {
      label: 'Services',
      href: '/services',
      hasMegaMenu: true,
      categories: serviceCategories,
    },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Contact', href: '/contact' },
  ],
  cta: {
    label: "Let's Talk",
    href: '/contact',
  },
}

export default navigationConfig
