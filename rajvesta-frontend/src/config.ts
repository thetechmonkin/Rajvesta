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
        "Tungnath Temple trek with rhododendrons",
        "Chandrashila Peak for sunrise views",
        "Deoria Taal alpine lake",
        "Rich biodiversity and wildlife",
        "Camping under starry skies",
      ],
      itinerary: [
        {
          day: 1,
          title: "Arrival in Chopta",
          description: "Arrive in Chopta. Settle into accommodation. Evening nature walk.",
          meals: ["Lunch", "Dinner"]
        },
        {
          day: 2,
          title: "Tungnath Trek",
          description: "Trek to Tungnath Temple (3,680m). Return to base.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 3,
          title: "Chandrashila & Deoria Taal",
          description: "Trek to Chandrashila Peak. Visit Deoria Taal lake.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 4,
          title: "Adventure Day",
          description: "Paragliding or nature photography. Evening bonfire.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 5,
          title: "Departure",
          description: "Return journey with cherished memories.",
          meals: ["Breakfast"]
        }
      ]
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
      image: "/assets/images/badrinath_tile.png",
      description:
        "An affordable yet enriching pilgrimage to Lord Shiva's sacred abode at Kedarnath, combining train travel with scenic mountain views.",
      highlights: [
        "Kedarnath Temple at 3,600m altitude",
        "Dhari Devi Temple on the way",
        "Scenic train journey from Delhi",
        "Local hospitality and cuisine",
        "Spiritual experience at lower cost",
        "Professional guide assistance",
      ],
      itinerary: [
        {
          day: 1,
          title: "Delhi to Haridwar by Train",
          description: "Travel by train from Delhi. Arrive in Haridwar. Hotel check-in.",
          meals: ["Lunch", "Dinner"]
        },
        {
          day: 2,
          title: "Haridwar to Kedarnath Base",
          description: "Drive to Sonprayag. Start trek to Kedarnath.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 3,
          title: "Kedarnath Temple Darshan",
          description: "Visit Kedarnath Temple. Explore temple complex and surroundings.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 4,
          title: "Return Journey Begins",
          description: "Trek down from Kedarnath. Rest in base camp.",
          meals: ["Breakfast", "Lunch", "Dinner"]
        },
        {
          day: 5,
          title: "Train Back to Delhi",
          description: "Travel back to Haridwar and return to Delhi by train.",
          meals: ["Breakfast"]
        }
      ]
    },
  ],

  START_YOUR_JOURNEY: {
    SECTION_TITLE: "Start Your Journey",
    TABS: [
      {
        id: "by-traveller",
        label: "By Traveller",
        key: "byTraveller",
      },
      {
        id: "best-sellers",
        label: "Best Sellers",
        key: "bestSellers",
      },
    ],
    CARDS: {
      byTraveller: [
        {
          id: "family",
          title: "Family",
          slug: "family-packages",
          image: "https://picsum.photos/600/400?random=1",
          description: "Perfect vacations for families with kids and elders",
        },
        {
          id: "couple",
          title: "Couple",
          slug: "couple-packages",
          image: "https://picsum.photos/600/400?random=2",
          description: "Romantic getaways for lovebirds and honeymooners",
        },
        {
          id: "group",
          title: "Group",
          slug: "group-packages",
          image: "https://picsum.photos/600/400?random=3",
          description: "Amazing adventures for friends and group travelers",
        },
        {
          id: "mice",
          title: "MICE",
          slug: "mice-packages",
          image: "https://picsum.photos/600/400?random=4",
          description: "Corporate trips, incentives, and team-building events",
        },
        {
          id: "solo",
          title: "Solo",
          slug: "solo-packages",
          image: "https://picsum.photos/600/400?random=5",
          description: "Self-discovery journeys for independent travelers",
        },
      ],
      bestSellers: [
        {
          id: "laddakh",
          title: "Laddakh",
          slug: "laddakh-packages",
          image: "https://picsum.photos/600/400?random=6",
          description: "High altitude adventure in the land of pristine beauty",
        },
        {
          id: "char-dham",
          title: "Char Dham",
          slug: "char-dham-packages",
          image: "https://picsum.photos/600/400?random=7",
          description: "Sacred pilgrimage to India's holiest temples",
        },
        {
          id: "kedarnath",
          title: "Kedarnath",
          slug: "kedarnath-packages",
          image: "https://picsum.photos/600/400?random=8",
          description: "Spiritual journey to the abode of Lord Shiva",
        },
      ],
    },
  },

  WHY_RAJVESTA: {
    SECTION_TITLE: "WHY RAJVESTA?",
    FEATURES: [
      {
        id: 1,
        icon: "✓",
        title: "AWARD-WINNING PLANNERS",
        description: "Decades of collective experience designing transformative journeys",
      },
      {
        id: 2,
        icon: "✓",
        title: "NO-OBLIGATION QUOTES",
        description: "Personalized itineraries without hidden charges or commitments",
      },
      {
        id: 3,
        icon: "✓",
        title: "NO PLANNING FEES",
        description: "Expert guidance at no cost to you",
      },
      {
        id: 4,
        icon: "✓",
        title: "24/7 ON THE GROUND SUPPORT",
        description: "Round-the-clock assistance from our dedicated travel experts",
      },
      {
        id: 5,
        icon: "✓",
        title: "EXPERT PRIVATE GUIDES",
        description: "Exclusive access to sacred sites and off-the-beaten-path destinations",
      },
    ],
    TRUSTPILOT: {
      rating: "4.9",
      stars: 5,
      label: "EXCELLENT",
      text: "on Trustpilot",
    },
  },

  CTA_SECTION: {
    TITLE: "Have questions? We have the answers.",
    SUBTITLE: "Together, let’s create a journey that speaks to your soul.",
    CTA_TEXT: "Create Your Journey",
    DESCRIPTION: "Connect with our expert curators today and discover why thousands of discerning travelers trust Rajvesta for their most meaningful adventures.",
  },
};

export default config;