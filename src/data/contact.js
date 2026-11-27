/**
 * SIARASYSTEMS — Contact Details Configuration (Single Source of Truth)
 * NOTE: Placeholder values per project policy.
 * Replace with verified operational credentials before production launch.
 */

export const contactConfig = {
  placeholder: true,

  // Phone channels
  phone: {
    raw: "+000000000000",
    display: "+00 000 000 0000",
  },

  // WhatsApp channels
  whatsapp: {
    raw: "000000000000",
    display: "+00 000 000 0000",
    prefilledMessage:
      "Hello Siarasystems! I would like to discuss a project with your team.",
  },

  // Email address
  email: "contact@example.com",

  // Working hours
  workingHours: "10:00 AM - 06:00 PM",
  workingDays: "Mon - Fri",

  // Office address
  address: "Siarasystems Enterprise Park, Innovation Corridor, Tech Hub",

  // Placeholder office branches for contact cards
  placeholderBranches: [
    {
      id: 1,
      city: "Primary Hub",
      badge: "Sample",
      email: "contact@example.com",
      phone: "+00 000 000 0000",
      phoneRaw: "+000000000000",
      address: "Siarasystems Enterprise Park, Innovation Corridor, Tech Hub",
    },
    {
      id: 2,
      city: "Digital Operations",
      badge: "Sample",
      email: "contact@example.com",
      phone: "+00 000 000 0000",
      phoneRaw: "+000000000000",
      address: "Technology Pavilion, Silicon Avenue, Suite 400",
    },
  ],

  // Social channels (pointing to # as specified)
  socialLinks: [
    { name: "Twitter", icon: "fa-brands fa-x-twitter", href: "#" },
    { name: "LinkedIn", icon: "fa-brands fa-linkedin-in", href: "#" },
    { name: "Facebook", icon: "fa-brands fa-facebook-f", href: "#" },
    { name: "Instagram", icon: "fa-brands fa-instagram", href: "#" },
  ],
};

export default contactConfig;
