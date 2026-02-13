export const roomsData = [
  // --- TYPE 1: Standard Balcony (Ksh 9,500) ---
  {
    id: 'type-1-balcony',
    name: 'Type 1: Studio (Balcony)',
    price: 'KES 9,500',
    floor: 'Floors 1-5',
    size: 'Standard',
    availabilityCount: 5, // "There are 5 type ones"
    locationNote: '1 Unit Per Floor',
    amenities: ['water', 'kplc', 'balcony'],
    financials: {
      rent: 9500,
      deposit: 12500,
      service: 0,
      total: 22000
    },
    sections: {
      main: {
        hero: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        description: 'Standard studio layout featuring a private balcony. Includes kitchen area, bathroom, and main living space. Electricity is KPLC Token.',
        gallery: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400']
      },
      kitchen: { hero: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800', description: 'Fitted kitchen area.', gallery: [] },
      bathroom: { hero: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800', description: 'Standard bathroom.', gallery: [] }
    }
  },

  // --- TYPE 2: Premium Balcony (Ksh 10,000) ---
  {
    id: 'type-2-premium',
    name: 'Type 2: Premium Studio',
    price: 'KES 10,000',
    floor: 'Floors 1-5',
    size: 'Premium',
    availabilityCount: 5,
    locationNote: '1 Unit Per Floor',
    amenities: ['water', 'kplc', 'balcony'],
    financials: {
      rent: 10000,
      deposit: 13000,
      service: 0,
      total: 23000
    },
    sections: {
      main: {
        hero: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
        description: 'Upgraded studio unit with balcony. Features improved finishes and layout. Water billed at 180/- per unit.',
        gallery: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400']
      },
      kitchen: { hero: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800', description: 'Modern kitchen fittings.', gallery: [] },
      bathroom: { hero: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800', description: 'Tiled bathroom.', gallery: [] }
    }
  },

  // --- TYPE 3: Large No-Balcony (Ksh 10,500) ---
  {
    id: 'type-3-large',
    name: 'Type 3: Large Studio',
    price: 'KES 10,500',
    floor: 'Floors 1-5',
    size: 'Large',
    availabilityCount: 5,
    locationNote: 'Largest Layout (No Balcony)',
    amenities: ['water', 'kplc'],
    financials: {
      rent: 10500,
      deposit: 13500,
      service: 0,
      total: 24000
    },
    sections: {
      main: {
        hero: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?w=800',
        description: 'Our most spacious studio unit. While it has no balcony, the interior space is maximized for comfort.',
        gallery: ['https://images.unsplash.com/photo-1594498653385-d5172c532c00?w=400']
      },
      kitchen: { hero: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800', description: 'Large kitchen area.', gallery: [] },
      bathroom: { hero: 'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=800', description: 'Spacious bathroom.', gallery: [] }
    }
  },

  // --- TYPE 4: Standard No-Balcony (Ksh 9,500) ---
  {
    id: 'type-4-standard',
    name: 'Type 4: Standard Studio',
    price: 'KES 9,500',
    floor: 'Floors 1-5',
    size: 'Standard',
    availabilityCount: 5,
    locationNote: 'Indoor Layout',
    amenities: ['water', 'kplc'],
    financials: {
      rent: 9500,
      deposit: 12500,
      service: 0,
      total: 22000
    },
    sections: {
      main: {
        hero: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800',
        description: 'Cozy standard studio without balcony. Perfect for budget-conscious living without sacrificing quality.',
        gallery: ['https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400']
      },
      kitchen: { hero: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=800', description: 'Compact kitchen.', gallery: [] },
      bathroom: { hero: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800', description: 'Standard bathroom.', gallery: [] }
    }
  },

  // --- 1 BEDROOM (Ksh 15,000) ---
  {
    id: 'one-bedroom',
    name: '1-Bedroom Apartment',
    price: 'KES 15,000',
    floor: 'Exclusive',
    size: 'Full Apartment',
    availabilityCount: 1, // "There is one type of 1 bedroom"
    locationNote: 'Separate Bedroom',
    amenities: ['water', 'kplc', 'balcony', 'parking'],
    financials: {
      rent: 15000,
      deposit: 15000,
      service: 0,
      total: 30000
    },
    sections: {
      main: {
        hero: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800',
        description: 'Complete 1-bedroom unit with separate sitting area, kitchen, and private balcony. Ideal for couples or small families.',
        gallery: ['https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=400']
      },
      kitchen: { hero: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800', description: 'Full sized kitchen.', gallery: [] },
      bathroom: { hero: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?w=800', description: 'Private bathroom.', gallery: [] },
      balcony: { hero: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800', description: 'Private balcony.', gallery: [] }
    }
  }
];