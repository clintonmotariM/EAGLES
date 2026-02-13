import { ShoppingCart, MapPin, Church, Building2, Store } from 'lucide-react';

export const buildingData = {
  name: "Eagles Apartments",
  tagline: "Secure & Convenient Living in Thika",
  rating: "5.0",
  photos: [
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800", // Exterior view
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", // Rooftop vibe
    "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800"  // Parking area
  ],
  hotspots: [
    { 
      name: "Thika Town", 
      distance: "Walking Distance", 
      icon: Building2, 
      img: "https://images.unsplash.com/photo-1449824913929-2b362616d336?w=400" 
    },
    { 
      name: "Nearby Supermarket", 
      distance: "2 min walk", 
      icon: ShoppingCart, 
      img: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400" 
    },
    { 
      name: "Local Market", 
      distance: "Nearby", 
      icon: Store, 
      img: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400" 
    },
    { 
      name: "Community Church", 
      distance: "Nearby", 
      icon: Church, 
      img: "https://images.unsplash.com/photo-1561516942-12797e685f09?w=400" 
    }
  ]
};