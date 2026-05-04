export type FoodItem = {
  id: string;
  kitchenId: string;
  name: string;
  description: string;
  price: string;
  isVeg: boolean;
  rating: number;
  imageUrl: string;
};

export const FOOD_ITEMS_BY_KITCHEN: Record<string, FoodItem[]> = {
  "noida-biryani-box": [
    {
      id: "hyderabadi-chicken-biryani",
      kitchenId: "noida-biryani-box",
      name: "Hyderabadi Chicken Biryani",
      description: "Aromatic basmati rice layered with slow-cooked chicken.",
      price: "Rs 249",
      isVeg: false,
      rating: 4.6,
      imageUrl:
        "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "veg-dum-biryani",
      kitchenId: "noida-biryani-box",
      name: "Veg Dum Biryani",
      description: "Spiced vegetables, saffron rice, raita, and salan.",
      price: "Rs 199",
      isVeg: true,
      rating: 4.3,
      imageUrl:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80",
    },
  ],
  "noida-wrap-station": [
    {
      id: "paneer-tikka-wrap",
      kitchenId: "noida-wrap-station",
      name: "Paneer Tikka Wrap",
      description: "Smoky paneer, onions, mint mayo, and soft rumali wrap.",
      price: "Rs 139",
      isVeg: true,
      rating: 4.4,
      imageUrl:
        "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "chicken-seekh-wrap",
      kitchenId: "noida-wrap-station",
      name: "Chicken Seekh Wrap",
      description: "Juicy seekh kebab, pickled onions, and house chutney.",
      price: "Rs 159",
      isVeg: false,
      rating: 4.2,
      imageUrl:
        "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80",
    },
  ],
  "noida-desi-bowl": [
    {
      id: "rajma-rice-bowl",
      kitchenId: "noida-desi-bowl",
      name: "Rajma Rice Bowl",
      description: "Comforting rajma served over steamed rice.",
      price: "Rs 149",
      isVeg: true,
      rating: 4.5,
      imageUrl:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "butter-chicken-bowl",
      kitchenId: "noida-desi-bowl",
      name: "Butter Chicken Bowl",
      description: "Creamy butter chicken with jeera rice.",
      price: "Rs 229",
      isVeg: false,
      rating: 4.6,
      imageUrl:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    },
  ],
  "delhi-chaap-house": [
    {
      id: "malai-chaap",
      kitchenId: "delhi-chaap-house",
      name: "Malai Chaap",
      description: "Creamy tandoori chaap finished with butter and herbs.",
      price: "Rs 189",
      isVeg: true,
      rating: 4.3,
      imageUrl:
        "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "achari-chaap-roll",
      kitchenId: "delhi-chaap-house",
      name: "Achari Chaap Roll",
      description: "Tangy chaap roll with onions and spicy chutney.",
      price: "Rs 129",
      isVeg: true,
      rating: 4.1,
      imageUrl:
        "https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&w=600&q=80",
    },
  ],
  "delhi-curry-lane": [
    {
      id: "dal-makhani-combo",
      kitchenId: "delhi-curry-lane",
      name: "Dal Makhani Combo",
      description: "Slow-cooked dal makhani with rice and lachha paratha.",
      price: "Rs 219",
      isVeg: true,
      rating: 2,
      imageUrl:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "punjabi-chicken-curry",
      kitchenId: "delhi-curry-lane",
      name: "Punjabi Chicken Curry",
      description: "Homestyle chicken curry served with butter naan.",
      price: "Rs 259",
      isVeg: false,
      rating: 4.7,
      imageUrl:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    },
  ],
  "delhi-momo-lab": [
    {
      id: "veg-steam-momos",
      kitchenId: "delhi-momo-lab",
      name: "Veg Steam Momos",
      description: "Classic steamed momos with fiery red chutney.",
      price: "Rs 99",
      isVeg: true,
      rating: 4.0,
      imageUrl:
        "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "chicken-kurkure-momos",
      kitchenId: "delhi-momo-lab",
      name: "Chicken Kurkure Momos",
      description: "Crunchy fried momos tossed in peri peri seasoning.",
      price: "Rs 169",
      isVeg: false,
      rating: 4.4,
      imageUrl:
        "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=600&q=80",
    },
  ],
  "ghaziabad-tiffin-tales": [
    {
      id: "ghar-wali-thali",
      kitchenId: "ghaziabad-tiffin-tales",
      name: "Ghar Wali Thali",
      description: "Dal, sabzi, rice, roti, salad, and pickle.",
      price: "Rs 139",
      isVeg: true,
      rating: 4.4,
      imageUrl:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "egg-curry-meal",
      kitchenId: "ghaziabad-tiffin-tales",
      name: "Egg Curry Meal",
      description: "Egg curry with rice, roti, and salad.",
      price: "Rs 159",
      isVeg: false,
      rating: 4.2,
      imageUrl:
        "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?auto=format&fit=crop&w=600&q=80",
    },
  ],
  "ghaziabad-pizza-vault": [
    {
      id: "farmhouse-pizza",
      kitchenId: "ghaziabad-pizza-vault",
      name: "Farmhouse Pizza",
      description: "Capsicum, onion, tomato, sweet corn, and mozzarella.",
      price: "Rs 249",
      isVeg: true,
      rating: 4.1,
      imageUrl:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "bbq-chicken-pizza",
      kitchenId: "ghaziabad-pizza-vault",
      name: "BBQ Chicken Pizza",
      description: "BBQ chicken, onions, jalapenos, and cheese.",
      price: "Rs 299",
      isVeg: false,
      rating: 4.3,
      imageUrl:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    },
  ],
  "ghaziabad-kebab-cart": [
    {
      id: "galouti-kebab",
      kitchenId: "ghaziabad-kebab-cart",
      name: "Galouti Kebab",
      description: "Soft minced kebabs served with ulte tawe ka paratha.",
      price: "Rs 239",
      isVeg: false,
      rating: 4.6,
      imageUrl:
        "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "hara-bhara-kebab",
      kitchenId: "ghaziabad-kebab-cart",
      name: "Hara Bhara Kebab",
      description: "Spinach and peas kebab with mint chutney.",
      price: "Rs 169",
      isVeg: true,
      rating: 4.2,
      imageUrl:
        "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=600&q=80",
    },
  ],
};
