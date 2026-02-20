import { ShoppingCart, MapPin, Church, Building2, Store } from 'lucide-react';

export const buildingData = {
  name: "Eagles Apartments",
  tagline: "Secure & Convenient Living in Thika",
  rating: "5.0",
  photos: [
    "/assets/General building/evarest_1.webp", // Exterior view
    "/assets/General building/evarest_2.webp", // Rooftop vibe
    "/assets/General building/evarest_3.webp"  // Parking area
  ],
  hotspots: [
    {
      name: "Thika Town",
      distance: "Walking Distance",
      icon: Building2,
      img: "/assets/General building/evarest_4.webp"
    },
    {
      name: "Nearby Supermarket",
      distance: "2 min walk",
      icon: ShoppingCart,
      img: "/assets/General building/evarest_6.webp"
    },
    {
      name: "Local Market",
      distance: "Nearby",
      icon: Store,
      img: "/assets/General building/evarest_7.webp"
    },
    {
      name: "Community Church",
      distance: "Nearby",
      icon: Church,
      img: "/assets/General building/evarest_8.webp"
    }
  ]
};