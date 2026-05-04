export type Kitchen = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  minimumOrder: string;
  imageUrl: string;
};

export const KITCHENS_BY_CITY: Record<string, Kitchen[]> = {
  Noida: [
    {
      id: "noida-biryani-box",
      name: "Biryani Box",
      cuisine: "Hyderabadi, Mughlai",
      rating: 4.5,
      deliveryTime: "25-30 min",
      minimumOrder: "Rs 149",
      imageUrl:
        "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "noida-wrap-station",
      name: "Wrap Station",
      cuisine: "Rolls, Fast Food",
      rating: 4.2,
      deliveryTime: "20-25 min",
      minimumOrder: "Rs 99",
      imageUrl:
        "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "noida-desi-bowl",
      name: "Desi Bowl Co.",
      cuisine: "North Indian, Thali",
      rating: 4.4,
      deliveryTime: "30-35 min",
      minimumOrder: "Rs 129",
      imageUrl:
        "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=900&q=80",
    },
  ],
  Delhi: [
    {
      id: "delhi-chaap-house",
      name: "Chaap House",
      cuisine: "Street Food, Tandoor",
      rating: 4.3,
      deliveryTime: "25-35 min",
      minimumOrder: "Rs 119",
      imageUrl:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "delhi-curry-lane",
      name: "Curry Lane",
      cuisine: "Punjabi, North Indian",
      rating: 4.6,
      deliveryTime: "30-40 min",
      minimumOrder: "Rs 159",
      imageUrl:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "delhi-momo-lab",
      name: "Momo Lab",
      cuisine: "Tibetan, Chinese",
      rating: 4.1,
      deliveryTime: "20-30 min",
      minimumOrder: "Rs 89",
      imageUrl:
        "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=80",
    },
  ],
  Ghaziabad: [
    {
      id: "ghaziabad-tiffin-tales",
      name: "Tiffin Tales",
      cuisine: "Homestyle, Thali",
      rating: 4.4,
      deliveryTime: "25-30 min",
      minimumOrder: "Rs 109",
      imageUrl:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "ghaziabad-pizza-vault",
      name: "Pizza Vault",
      cuisine: "Pizza, Italian",
      rating: 4.0,
      deliveryTime: "30-35 min",
      minimumOrder: "Rs 199",
      imageUrl:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "ghaziabad-kebab-cart",
      name: "Kebab Cart",
      cuisine: "Kebabs, Mughlai",
      rating: 4.5,
      deliveryTime: "25-35 min",
      minimumOrder: "Rs 139",
      imageUrl:
        "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80",
    },
  ],
};
