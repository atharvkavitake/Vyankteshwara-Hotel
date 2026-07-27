export interface MenuItem {
  id: string;
  name: string;
  nameMarathi: string;
  description: string;
  priceFull: number;
  priceHalf?: number;
  isVeg: boolean;
  isEgg?: boolean;
  isPopular?: boolean;
  image: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  nameMarathi: string;
  items: MenuItem[];
}

export interface RestaurantConfig {
  name: string;
  nameMarathi: string;
  tagline: string;
  taglineMarathi: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  address: string;
  addressMarathi: string;
  openingHours: string;
  openingHoursMarathi: string;
  googleMapsEmbed: string;
  googleMapsLink: string;
  links: {
    swiggy: string;
    zomato: string;
  };
  marathiHighlights: string[];
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  reviews: {
    name: string;
    role: string;
    rating: number;
    text: string;
    avatar: string;
  }[];
  gallery: {
    id: string;
    title: string;
    image: string;
  }[];
}

export const restaurantConfig: RestaurantConfig = {
  name: "Vyankteshwara Hotel",
  nameMarathi: "हॉटेल व्यंकटेश्वरा",
  tagline: "Authentic Chinese Taste Loved by Kolhapur",
  taglineMarathi: "कोल्हापूरकरांच्या आवडीची चायनीज चव",
  phone: "+91 9518933525",
  phoneRaw: "+919518933525",
  whatsapp: "https://wa.me/919518933525",
  address: "Vidyapeeth Road, Rajarampuri, Kolhapur, Maharashtra 416008",
  addressMarathi: "विद्यापीठ रोड, राजारामपुरी, कोल्हापूर, महाराष्ट्र ४१६००८",
  openingHours: "11:30 AM - 11:00 PM (Daily)",
  openingHoursMarathi: "सकाळी ११:३० ते रात्री ११:०० (रोज)",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.8488319692484!2d74.24040777590822!3d16.68438188408226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc100142b78bf87%3A0xe54e6ffecb30f81d!2sRajarampuri%2C%20Kolhapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  googleMapsLink: "https://maps.google.com/?q=Rajarampuri+Kolhapur+Maharashtra",
  links: {
    swiggy: "", 
    zomato: "https://www.zomato.com/kolhapur/vyankteshwara-hotel-rajarampuri" 
  },
  marathiHighlights: [
    "कोल्हापूरकरांच्या आवडीची चायनीज चव.",
    "एकदा खाल तर पुन्हा याल.",
    "स्वच्छता, चव आणि उत्तम सेवा.",
    "मित्रांसोबत आणि कुटुंबासोबत जेवणासाठी उत्तम ठिकाण.",
    "गरमा गरम चायनीज, मनापासून सेवा.",
    "राजारामपुरीतील विश्वासाचं नाव."
  ],
  features: [
    {
      title: "Fresh Ingredients",
      description: "We use daily hand-picked fresh vegetables and quality meats to guarantee rich flavors.",
      icon: "Leaf"
    },
    {
      title: "Clean Kitchen",
      description: "Our kitchen follows strict hygiene guidelines with regular sanitization and clean cooking habits.",
      icon: "ShieldCheck"
    },
    {
      title: "Affordable Prices",
      description: "Generous portions of premium Indian-Chinese dishes at prices that keep you smiling.",
      icon: "IndianRupee"
    },
    {
      title: "Fast Service",
      description: "Minimizing wait times so you get your meals piping hot and ready to enjoy.",
      icon: "Zap"
    },
    {
      title: "Family Friendly",
      description: "A warm, comfortable dining space for you and your loved ones to share happy moments.",
      icon: "Users"
    },
    {
      title: "Experienced Chefs",
      description: "Specialized chefs masterfully blending traditional Chinese wok techniques with Indian spices.",
      icon: "UtensilsCrossed"
    }
  ],
  reviews: [
    {
      name: "Rahul Patil",
      role: "Local Guide",
      rating: 5,
      text: "The Chicken Triple Rice here is legendary! The gravy has the perfect thick consistency and deep garlic-chili flavor. Best Chinese place in Rajarampuri, highly recommended!",
      avatar: "RP"
    },
    {
      name: "Sneha Joshi",
      role: "Food Blogger",
      rating: 5,
      text: "Clean, hygienic kitchen and fast service. The Chicken Hakka Noodles were excellent, not oily at all, and loaded with tender chicken pieces. Very affordable as well!",
      avatar: "SJ"
    },
    {
      name: "Ajinkya Kulkarni",
      role: "Regular Customer",
      rating: 5,
      text: "Whenever my family craves Chinese, Vyankteshwara Hotel is our go-to. Their Chicken Lollipop Masala is exceptional. Authentic taste and wonderful staff.",
      avatar: "AK"
    },
    {
      name: "Priya Desai",
      role: "Kolhapur Resident",
      rating: 4,
      text: "Delicious taste, clean environment, and very reasonable rates. Their Egg Fried Rice and Chicken Hot & Sour Soup are a must-try during winters. 5 stars for taste!",
      avatar: "PD"
    }
  ],
  gallery: [
    { id: "g1", title: "Authentic Wok Tossing", image: "/images/gallery1.jpg" },
    { id: "g2", title: "Chicken Hakka Noodles", image: "/images/menu/chicken-hakka-noodles.webp" },
    { id: "g3", title: "Chicken Fried Rice", image: "/images/menu/chicken-fried-rice.webp" },
    { id: "g4", title: "Chicken Lollipop Dry", image: "/images/menu/chicken-lollipop-dry.webp" },
    { id: "g5", title: "Signature Manchow Soup", image: "/images/menu/chicken-manchow-soup.webp" },
    { id: "g6", title: "Premium Chef Special Setup", image: "/images/hero.jpg" }
  ]
};

export const menuCategories: MenuCategory[] = [
  {
    id: "noodles",
    name: "Chinese Noodles",
    nameMarathi: "चिकन नुडल्स स्पेशल",
    items: [
      {
        id: "n1",
        name: "Chicken Hakka Noodles",
        nameMarathi: "चिकन हक्का नुडल्स",
        description: "Classic stir-fried noodles with crisp vegetables and seasoned shredded chicken.",
        priceFull: 70,
        priceHalf: 40,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-hakka-noodles.webp"
      },
      {
        id: "n2",
        name: "Chicken Shejwan Noodles",
        nameMarathi: "चिकन शेजवान नुडल्स",
        description: "Stir-fried noodles tossed in spicy homemade Schezwan sauce with chicken.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-schezwan-noodles.webp"
      },
      {
        id: "n3",
        name: "Chicken Hongkong Noodles",
        nameMarathi: "चिकन हॉंगकॉंग नुडल्स",
        description: "Stir-fried noodles cooked with sweet-savory Hong Kong spices, chicken, and dry red chilies.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-hongkong-noodles.webp"
      },
      {
        id: "n4",
        name: "Chicken Singapore Noodles",
        nameMarathi: "चिकन सिंगापूर नुडल्स",
        description: "Curry-flavored stir-fried noodles with chicken, light vegetables, and a touch of sweet and spice.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-singapore-noodles.webp"
      },
      {
        id: "n5",
        name: "Chicken Manchurian Noodles Gravy",
        nameMarathi: "चिकन मंचुरीअन नुडल्स",
        description: "Pan-fried noodles topped with rich, thick dark Manchurian sauce containing minced chicken balls.",
        priceFull: 90,
        priceHalf: 50,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-manchurian-noodles.png"
      },
      {
        id: "n6",
        name: "Chicken Triple Noodles Gravy",
        nameMarathi: "चिकन ट्रिपल नुडल्स",
        description: "Combination of noodles and fried rice served with a spicy chicken gravy and fried egg on top.",
        priceFull: 90,
        priceHalf: 50,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-triple-noodles.webp"
      },
      {
        id: "n7",
        name: "Chicken Sangai Noodles",
        nameMarathi: "चिकन संगाई नुडल्स",
        description: "Stir-fried noodles tossed in a special sweet, sour, and fiery sauce with chicken strips.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-sangai-noodles.png"
      }
    ]
  },
  {
    id: "rice",
    name: "Rice Specials",
    nameMarathi: "चिकन राईस स्पेशल",
    items: [
      {
        id: "r1",
        name: "Chicken Fried Rice",
        nameMarathi: "चिकन फ्राईड राईस",
        description: "Flavorful stir-fried basmati rice cooked with chicken shreds, eggs, and dynamic green onions.",
        priceFull: 70,
        priceHalf: 40,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-fried-rice.webp"
      },
      {
        id: "r2",
        name: "Chicken Shejwan Rice",
        nameMarathi: "चिकन शेजवान राईस",
        description: "Fiery fried rice tossed in homemade pungent garlic-chili Schezwan sauce.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-schezwan-rice.webp"
      },
      {
        id: "r3",
        name: "Chicken Manchurian Rice Gravy",
        nameMarathi: "चिकन मंचुरीअन राईस ग्रेव्ही",
        description: "Savory fried rice paired with a rich and dark Manchurian chicken meatball gravy.",
        priceFull: 100,
        priceHalf: 60,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-manchurian-rice.webp"
      },
      {
        id: "r4",
        name: "Chicken Triple Rice Gravy",
        nameMarathi: "चिकन ट्रिपल राईस ग्रेव्ही",
        description: "A hearty combo of fried rice, noodles, crispy noodles, served with a hot, spicy chicken gravy.",
        priceFull: 100,
        priceHalf: 60,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-triple-rice.webp"
      },
      {
        id: "r5",
        name: "Chicken Combination Rice",
        nameMarathi: "चिकन कॉम्बिनेशन राईस",
        description: "A balanced mixture of classic stir-fried noodles and rice with chicken.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-combination-rice.png"
      },
      {
        id: "r6",
        name: "Chicken Combination Shejwan Rice",
        nameMarathi: "चिकन कॉम्बिनेशन शेजवान राईस",
        description: "Spicy Schezwan version combining both noodles and fried rice in one dynamic tray.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-combination-rice.png"
      },
      {
        id: "r7",
        name: "Chicken Hongkong Rice",
        nameMarathi: "चिकन हॉंगकॉंग राईस",
        description: "Fragrant rice tossed with subtle spices, chicken, cashew nuts, and dried red chilies.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-hongkong-rice.webp"
      },
      {
        id: "r8",
        name: "Chicken Singapore Rice",
        nameMarathi: "चिकन सिंगापूर राईस",
        description: "Rice stir-fried with mild curry powder, green peppers, onion, and chicken strips.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-singapore-rice.png"
      },
      {
        id: "r9",
        name: "Chicken Garden Rice Gravy",
        nameMarathi: "चिकन गार्डन राईस ग्रेव्ही",
        description: "Chef's special fried rice loaded with garden-fresh greens and topped with aromatic egg-whites gravy.",
        priceFull: 100,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-garden-rice.png"
      },
      {
        id: "r10",
        name: "Chicken 1000 (Thousand) Rice Gravy",
        nameMarathi: "चिकन १००० (थाउजंड) राईस ग्रेव्ही",
        description: "Premium double-layer rice served with a special red-spiced garlic gravy and chopped chicken pieces.",
        priceFull: 120,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-thousand-rice.png"
      }
    ]
  },
  {
    id: "soups",
    name: "Soups",
    nameMarathi: "चिकन सूप स्पेशल",
    items: [
      {
        id: "s1",
        name: "Chicken Manchow Soup",
        nameMarathi: "चिकन मंचाव सूप",
        description: "A thick, spicy, and sour dark brown soup loaded with chicken, vegetables, garlic, and crispy noodles.",
        priceFull: 40,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-manchow-soup.webp"
      },
      {
        id: "s2",
        name: "Chicken Hot & Sour Soup",
        nameMarathi: "चिकन हॉट अँड सॉर सूप",
        description: "Spicy and tangy soup loaded with chicken shreds, vinegar, chili oil, and fresh spring vegetables.",
        priceFull: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-hot-and-sour-soup.webp"
      },
      {
        id: "s3",
        name: "Chicken Noodles Soup",
        nameMarathi: "चिकन नुडल्स सूप",
        description: "A soothing, clear, comforting chicken broth loaded with soft noodles and tender chicken shreds.",
        priceFull: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-noodle-soup.webp"
      },
      {
        id: "s4",
        name: "Chicken Shejwan Soup",
        nameMarathi: "चिकन शेजवान सूप",
        description: "Spicy and pungent red soup enriched with ginger, garlic, and hot Schezwan peppercorns.",
        priceFull: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/schezwan-chicken-soup.webp"
      },
      {
        id: "s5",
        name: "Chicken Long Fung Soup",
        nameMarathi: "चिकन लॉग फॉंग सूप",
        description: "Thick lemon-coriander base chicken soup whisked with egg drops and sliced fresh mushrooms.",
        priceFull: 40,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/lung-fung-soup.webp"
      }
    ]
  },
  {
    id: "starters",
    name: "Starters / Snacks",
    nameMarathi: "चिकन स्नॅक्स स्पेशल",
    items: [
      {
        id: "st1",
        name: "Chicken Lollipop (Dry)",
        nameMarathi: "चिकन लॉलीपॉप ड्राय",
        description: "Crispy fried chicken drumettes marinated in spices and served hot with spicy Schezwan chutney.",
        priceFull: 80,
        priceHalf: 50,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-lollipop-dry.webp"
      },
      {
        id: "st2",
        name: "Chicken Lollipop (Masala)",
        nameMarathi: "चिकन लॉलीपॉप मसाला",
        description: "Chicken lollipops tossed in a rich, spicy, and tangy masala paste with chopped onions.",
        priceFull: 80,
        priceHalf: 50,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-lollipop-masala.webp"
      },
      {
        id: "st3",
        name: "Chicken Lollipop (Gravy)",
        nameMarathi: "चिकन लॉलीपॉप ग्रेव्ही",
        description: "Juicy chicken lollipops dipped and served in a hot, thick chili-garlic Chinese gravy.",
        priceFull: 80,
        priceHalf: 50,
        isVeg: false,
        isPopular: false,
        image: "/images/menu/chicken-lollipop-gravy.webp"
      },
      {
        id: "st4",
        name: "Chicken Chinese Bhel",
        nameMarathi: "चिकन चायनीज भेळ",
        description: "Super crispy fried noodles tossed with chicken shreds, colorful veggies, and hot Schezwan sauce.",
        priceFull: 80,
        priceHalf: 50,
        isVeg: false,
        isPopular: true,
        image: "/images/menu/chicken-chinese-bhel.webp"
      }
    ]
  },
  {
    id: "egg-specials",
    name: "Egg Specials",
    nameMarathi: "अंडी स्पेशल",
    items: [
      {
        id: "e1",
        name: "Egg Fried Rice",
        nameMarathi: "अंडा राईस",
        description: "Fluffy basmati rice tossed with scrambled eggs, fresh carrots, onions, and light soy sauce.",
        priceFull: 70,
        priceHalf: 40,
        isVeg: false,
        isEgg: true,
        isPopular: false,
        image: "/images/menu/egg-fried-rice.webp"
      },
      {
        id: "e2",
        name: "Egg Schezwan Rice",
        nameMarathi: "अंडा सेजवान राईस",
        description: "Stir-fried rice loaded with fluffy scrambled eggs and tossed in fiery garlic-chili Schezwan sauce.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isEgg: true,
        isPopular: false,
        image: "/images/menu/egg-schezwan-rice.webp"
      },
      {
        id: "e3",
        name: "Egg Hakka Noodles",
        nameMarathi: "अंडा हक्का नुडल्स",
        description: "Wok-tossed noodles with colorful vegetables, scrambled eggs, and light aromatics.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isEgg: true,
        isPopular: false,
        image: "/images/menu/egg-hakka-noodles.webp"
      },
      {
        id: "e4",
        name: "Egg Schezwan Noodles",
        nameMarathi: "अंडा सेजवान नुडल्स",
        description: "Spicy stir-fried noodles cooked with scrambled eggs, crunchy onions, and bold Schezwan chutney.",
        priceFull: 80,
        priceHalf: 40,
        isVeg: false,
        isEgg: true,
        isPopular: false,
        image: "/images/menu/egg-schezwan-noodles.webp"
      }
    ]
  }
];
