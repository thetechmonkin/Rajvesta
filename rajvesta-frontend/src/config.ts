interface Package {
  id: number;
  title: string;
  slug: string;
  duration: {
    days: number;
    nights: number;
    text: string;
  };
  inclusions: string[];
  route: string[];
  price: {
    original: number;
    discounted: number;
    currency: string;
  };
  tag: string;
  image: string;
  description: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    meals: string[];
  }[];
}

interface HomePageConfig {
  PUNCH_LINE: string;
  SLOGAN_LINE1: string;
  SLOGAN_LINE2: string;
}

interface Tab {
  id: string;
  label: string;
  key: 'byTraveller' | 'bestSellers';
}

interface JourneyCardData {
  id: string;
  title: string;
  slug: string;
  image: string;
  description: string;
}

interface StartYourJourneyConfig {
  SECTION_TITLE: string;
  TABS: Tab[];
  CARDS: {
    byTraveller: JourneyCardData[];
    bestSellers: JourneyCardData[];
  };
}

interface AppConfig {
  HOME_PAGE: HomePageConfig;
  CHAR_DHAM_PACKAGES: Package[];
  START_YOUR_JOURNEY: StartYourJourneyConfig;
}

const config: AppConfig = {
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
      image: "/assets/images/badrinath_tile.png",
      description:
        "Experience the sacred pilgrimage of Char Dham - the four holiest shrines in Hinduism. This comprehensive tour covers Yamunotri, Gangotri, Kedarnath, and Badrinath, offering spiritual enlightenment and natural beauty.",
      highlights: [
        "Visit four sacred temples of Char Dham",
        "Scenic cable car ride at Yamunotri",
        "Gangotri's pristine alpine beauty",
        "Kedarnath Temple at 3,600m altitude",
        "Badrinath - Lord Vishnu's abode",
        "Traditional hospitality and local cuisine",
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival in Haridwar",
          description: "Arrive at Haridwar. Check-in to hotel. Evening Ganga Aarti.",
          meals: ["Dinner"]
        },
        {
          day: 2,
          title: "Haridwar to Yamunotri",
          description: "Drive to Yamunotri. Visit Yamunotri Temple. Soak in hot springs.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 3,
          title: "Yamunotri to Gangotri",
          description: "Trek to Yamunotri source. Drive to Gangotri. Temple visit.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 4,
          title: "Gangotri Exploration",
          description: "Visit Bhairav Ghati and Ghatak Waterfall. Evening prayer ceremony.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 5,
          title: "Gangotri to Kedarnath",
          description: "Drive via Chopta. Check-in at Kedarnath. Temple darshan.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 6,
          title: "Kedarnath Yatra",
          description: "Trek to Kedarnath Temple. Explore Kedarnath Samadhi.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 7,
          title: "Kedarnath to Badrinath",
          description: "Descend from Kedarnath. Drive to Badrinath. Temple visit.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 8,
          title: "Badrinath Exploration",
          description: "Visit Mana Village, Vyas Cave, Saraswati River source.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 9,
          title: "Badrinath at Leisure",
          description: "Free day for additional temple visits and meditation.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 10,
          title: "Badrinath to Haridwar",
          description: "Scenic drive back to Haridwar via Devprayag.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 11,
          title: "Haridwar Departure",
          description: "Final Ganga Aarti and shopping. Transfer to station/airport.",
          meals: ["Breakfast"]
        },
        {
          day: 12,
          title: "Arrival",
          description: "Arrive at your destination.",
          meals: []
        }
      ]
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
      image: "/assets/images/kedarnath_tile.png",
      description:
        "A perfect blend of spiritual pilgrimage and adventure, exploring Kedarnath's holy temple, the picturesque Tungnath, and the beautiful hill station of Chopta.",
      highlights: [
        "Kedarnath Temple trek with stunning views",
        "Tungnath - highest Shiva temple in the world",
        "Chopta's lush meadows and forests",
        "Deoria Taal nature walk",
        "Chandrashila peak for panoramic views",
        "Authentic local experiences",
      ],
      itinerary: [
        {
          day: 1,
          title: "Delhi to Haridwar",
          description: "Travel from Delhi to Haridwar. Hotel check-in and rest.",
          meals: ["Lunch", "Dinner"]
        },
        {
          day: 2,
          title: "Haridwar to Kedarnath Base",
          description: "Drive to Sonprayag. Trek to Kedarnath Temple.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 3,
          title: "Kedarnath Exploration",
          description: "Explore Kedarnath Temple complex. Rest day.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 4,
          title: "Kedarnath to Chopta",
          description: "Trek down from Kedarnath. Drive to scenic Chopta.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 5,
          title: "Chopta & Tungnath Trek",
          description: "Trek to Tungnath Temple. Visit Chandrashila peak.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 6,
          title: "Departure",
          description: "Return to Delhi with unforgettable memories.",
          meals: ["Breakfast"]
        }
      ]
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
      image: "/assets/images/gangotri_tile.png",
      description:
        "An adventure-packed journey through Chopta's green meadows, featuring treks to Tungnath Temple, Chandrashila Peak, and the serene Deoria Taal lake.",
      highlights: [
        "Chopta - India's Mini Switzerland",
        "Deoria Taal trek through pine forests",
        "Chandrashila peak panoramic views",
        "Tungnath Temple - world's highest",
        "Alpine meadows and wildflowers",
        "Perfect for adventure seekers",
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival in Chopta",
          description: "Reach Chopta. Check-in to resort. Evening nature walk.",
          meals: ["Lunch", "Dinner"]
        },
        {
          day: 2,
          title: "Deoria Taal Trek",
          description: "Full day trek to beautiful Deoria Taal lake.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 3,
          title: "Tungnath & Chandrashila",
          description: "Trek to Tungnath Temple and Chandrashila peak.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 4,
          title: "Leisure & Exploration",
          description: "Explore local trails or rest at the resort.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 5,
          title: "Departure",
          description: "Return journey with lasting memories.",
          meals: ["Breakfast"]
        }
      ]
    }
  ],

  START_YOUR_JOURNEY: {
    SECTION_TITLE: "Start Your Journey",
    TABS: [
      {
        id: "by-traveller",
        label: "By Traveller",
        key: "byTraveller"
      },
      {
        id: "best-sellers",
        label: "Best Sellers",
        key: "bestSellers"
      }
    ],
    CARDS: {
      byTraveller: [
        {
          id: "1",
          title: "Solo Adventurer",
          slug: "solo-adventurer",
          image: "/assets/images/solo.jpg",
          description: "Perfect for independent travelers seeking personal transformation"
        },
        {
          id: "2",
          title: "Couple's Retreat",
          slug: "couples-retreat",
          image: "/assets/images/couple.jpg",
          description: "Romantic journeys designed for two souls"
        },
        {
          id: "3",
          title: "Family Pilgrimage",
          slug: "family-pilgrimage",
          image: "/assets/images/family.jpg",
          description: "Multi-generational experiences that bind families together"
        },
        {
          id: "4",
          title: "Group Exploration",
          slug: "group-exploration",
          image: "/assets/images/group.jpg",
          description: "Shared adventures with like-minded travelers"
        }
      ],
      bestSellers: [
        {
          id: "5",
          title: "Complete Char Dham",
          slug: "complete-char-dham",
          image: "/assets/images/char-dham.jpg",
          description: "The ultimate pilgrimage covering all four sacred shrines"
        },
        {
          id: "6",
          title: "Himalayan Serenity",
          slug: "himalayan-serenity",
          image: "/assets/images/himalayan.jpg",
          description: "Finding peace in the majestic mountains"
        },
        {
          id: "7",
          title: "Spiritual Awakening",
          slug: "spiritual-awakening",
          image: "/assets/images/spiritual.jpg",
          description: "Deep introspection at sacred sites"
        },
        {
          id: "8",
          title: "Adventure & Faith",
          slug: "adventure-faith",
          image: "/assets/images/adventure.jpg",
          description: "Combining thrilling treks with spiritual experiences"
        },
        {
          id: "9",
          title: "Valley of Gods",
          slug: "valley-of-gods",
          image: "/assets/images/valley.jpg",
          description: "Discover divinity in breathtaking landscapes"
        }
      ]
    }
  }
};

export default config;
