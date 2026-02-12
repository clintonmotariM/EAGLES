import { ShoppingCart, Coffee, MapPin } from 'lucide-react';

export const buildingData = {
  name: "The Heights Apartments",
  tagline: "Modern Living in Thika",
  rating: "4.8",
  photos: [
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
  ],
  hotspots: [
    { name: "QuickMart Thika", distance: "2 min walk", icon: ShoppingCart, img: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400" },
    { name: "Main Stage", distance: "10 min walk", icon: MapPin, img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400" }
  ]
};