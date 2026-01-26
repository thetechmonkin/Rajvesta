const config = {
  HOME_PAGE: {
    PUNCH_LINE: "Refined. Reserved. Remarkable.",
    SLOGAN_LINE1: "Crafting Timeless Journeys",
    SLOGAN_LINE2: "for the Discerning Traveler",
  },

  CHAR_DHAM_PACKAGES: [
    {
      id: 1,
      title: "Char Dham Yatra From Delhi",
      slug: "char-dham-yatra-delhi",
      duration: {
        days: 12,
        nights: 11,
        text: "12 Days & 11 Nights",
      },
      inclusions: ["Hotel", "Sightseeing", "Cab", "Meal"],
      route: ["Haridwar", "Yamunotri", "Gangotri", "Kedarnath", "Badrinath"],
      price: {
        original: 45000,
        discounted: 38999,
        currency: "₹",
      },
      tag: "Best Seller",
      image: "/src/assets/images/badrinath_tile.png",
    },
    {
      id: 2,
      title: "Kedarnath Tungnath Chopta From Delhi",
      slug: "kedarnath-tungnath-chopta",
      duration: {
        days: 6,
        nights: 5,
        text: "6 Days & 5 Nights",
      },
      inclusions: ["Hotel", "Sightseeing", "Cab", "Meal"],
      route: ["Haridwar", "Kedarnath", "Tungnath"],
      price: {
        original: 24000,
        discounted: 18500,
        currency: "₹",
      },
      tag: "Trending",
      image: "/src/assets/images/kedarnath_tile.png",
    },
    {
      id: 3,
      title: "Chopta-Tungnath-Chandrashila with Deoria Taal Trek",
      slug: "chopta-tungnath-chandrashila",
      duration: {
        days: 5,
        nights: 4,
        text: "5 Days & 4 Nights",
      },
      inclusions: ["Hotel", "Sightseeing", "Cab", "Meal"],
      route: ["Chopta", "Deoria Taal", "Chandrashila", "Tungnath"],
      price: {
        original: 18000,
        discounted: 14999,
        currency: "₹",
      },
      tag: "Adventure",
      image: "/src/assets/images/gangotri_tile.png",
    },
    {
      id: 4,
      title: "Kedarnath Yatra From Delhi",
      slug: "kedarnath-yatra-delhi",
      duration: {
        days: 5,
        nights: 4,
        text: "5 Days & 4 Nights",
      },
      inclusions: ["Hotel", "Sightseeing", "Train", "Meal"],
      route: ["Devprayag", "Dhari Devi", "Kedarnath"],
      price: {
        original: 16500,
        discounted: 13500,
        currency: "₹",
      },
      tag: "Budget Friendly",
      image: "/src/assets/images/badrinath_tile.png",
    },
  ],
};

export default config;
