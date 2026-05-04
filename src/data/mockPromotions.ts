export type Promotion = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  imageUrl: string;
};

export const PROMOTIONS: Promotion[] = [
  {
    id: "weekend-feast",
    title: "Weekend Feast",
    subtitle: "Up to 50% off on biryani, rolls and thalis",
    badge: "Limited time",
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "free-delivery",
    title: "Free Delivery",
    subtitle: "No delivery fee on your first Desi Haat order",
    badge: "New users",
    imageUrl:
      "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "combo-deals",
    title: "Combo Deals",
    subtitle: "Meals starting at Rs 129 from nearby kitchens",
    badge: "Best value",
    imageUrl:
      "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1000&q=80",
  },
];
