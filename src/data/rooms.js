export const roomsData = [
  // --- TYPE 1: Standard Balcony (Ksh 9,500) ---
  {
    id: 'type-1-balcony',
    name: 'Type 1: Studio (Balcony)',
    price: 'KES 9,500',
    floor: 'Floors 1-5',
    size: 'Standard',
    availabilityCount: 2, // 6 total for 9.5k group
    locationNote: '1 Unit Per Floor',
    amenities: ['water', 'kplc', 'balcony'],
    financials: {
      rent: 9500,
      deposit: 14500,
      service: 0,
      total: 9500 + 14500
    },
    sections: {
      main: {
        hero: '/assets/Studio_type1/mainarea1.webp',
        description: 'Standard studio layout featuring a private balcony. Includes kitchen area, bathroom, and main living space. Electricity is KPLC Token.',
        gallery: ['/assets/Studio_type1/mainarea2.webp', '/assets/Studio_type1/mainarea3.webp', '/assets/Studio_type1/mainarea4.webp', '/assets/Studio_type1/mainarea.webp']
      },
      kitchen: { hero: '/assets/Studio_type1/mainarea1.webp', description: 'Fitted kitchen area.', gallery: [] },
      bathroom: { hero: '/assets/Studio_type1/bathroom1.webp', description: 'Standard bathroom.', gallery: ['/assets/Studio_type1/bathroom2.webp', '/assets/Studio_type1/bathroom.webp'] },
      balcony: { hero: '/assets/Studio_type1/balcony.webp', description: 'Private balcony.', gallery: [] }
    }
  },

  // --- TYPE 2: Premium Balcony (Ksh 10,500) ---
  {
    id: 'type-2-premium',
    name: 'Type 2: Premium Studio',
    price: 'KES 10,500',
    floor: 'Floors 1-5',
    size: 'Premium',
    availabilityCount: 8, // 15 total for 10.5k group
    locationNote: '1 Unit Per Floor',
    amenities: ['water', 'kplc', 'balcony'],
    financials: {
      rent: 10500,
      deposit: 15500,
      service: 0,
      total: 10500 + 15500
    },
    sections: {
      main: {
        hero: '/assets/Studio_type2/main1.webp',
        description: 'Upgraded studio unit with balcony. Features improved finishes and layout. Water billed at 180/- per unit.',
        gallery: ['/assets/Studio_type2/main2.webp', '/assets/Studio_type2/main3.webp', '/assets/Studio_type2/main4.webp']
      },
      kitchen: { hero: '/assets/Studio_type2/main1.webp', description: 'Modern kitchen fittings.', gallery: [] },
      bathroom: { hero: '/assets/Studio_type2/bathroom1.webp', description: 'Tiled bathroom.', gallery: ['/assets/Studio_type2/bathroom2.webp', '/assets/Studio_type2/bathroom3.webp', '/assets/Studio_type2/bathroom4.webp'] },
      balcony: { hero: '/assets/Studio_type2/balcony.webp', description: 'Private balcony.', gallery: [] }
    }
  },

  // --- TYPE 3: Large No-Balcony (Ksh 9,500) ---
  {
    id: 'type-3-large',
    name: 'Type 3: Large Studio',
    price: 'KES 9,500',
    floor: 'Floors 1-5',
    size: 'Large',
    availabilityCount: 2, // 6 total for 9.5k group
    locationNote: 'Largest Layout (No Balcony)',
    amenities: ['water', 'kplc'],
    financials: {
      rent: 9500,
      deposit: 14500,
      service: 0,
      total: 9500 + 14500
    },
    sections: {
      main: {
        hero: '/assets/Studio_type3/main1.webp',
        description: 'Our most spacious studio unit. While it has no balcony, the interior space is maximized for comfort.',
        gallery: ['/assets/Studio_type3/main2.webp', '/assets/Studio_type3/main3.webp']
      },
      kitchen: { hero: '/assets/Studio_type3/main1.webp', description: 'Large kitchen area.', gallery: [] },
      bathroom: { hero: '/assets/Studio_type3/bathroom1.webp', description: 'Spacious bathroom.', gallery: ['/assets/Studio_type3/bathroom2.webp'] }
    }
  },

  // --- TYPE 4: Standard No-Balcony (Ksh 9,500) ---
  {
    id: 'type-4-standard',
    name: 'Type 4: Standard Studio',
    price: 'KES 9,500',
    floor: 'Floors 1-5',
    size: 'Standard',
    availabilityCount: 2, // 6 total for 9.5k group
    locationNote: 'Indoor Layout',
    amenities: ['water', 'kplc'],
    financials: {
      rent: 9500,
      deposit: 14500,
      service: 0,
      total: 9500 + 14500
    },
    sections: {
      main: {
        hero: '/assets/Studio_type4/main1.webp',
        description: 'Cozy standard studio without balcony. Perfect for budget-conscious living without sacrificing quality.',
        gallery: ['/assets/Studio_type4/main2.webp', '/assets/Studio_type4/main3.webp', '/assets/Studio_type4/main4.webp', '/assets/Studio_type4/entrance.webp']
      },
      kitchen: { hero: '/assets/Studio_type4/kitchen area.webp', description: 'Compact kitchen.', gallery: [] },
      bathroom: { hero: '/assets/Studio_type4/bathroom1.webp', description: 'Standard bathroom.', gallery: ['/assets/Studio_type4/bathroom2.webp'] }
    }
  },

  // --- 1 BEDROOM (Ksh 15,000) ---
  {
    id: 'one-bedroom',
    name: '1-Bedroom Apartment',
    price: 'KES 15,000',
    floor: 'Exclusive',
    size: 'Full Apartment',
    availabilityCount: 2, // Vacant B2 and G2
    locationNote: 'Separate Bedroom',
    amenities: ['water', 'kplc', 'balcony', 'parking'],
    financials: {
      rent: 15000,
      deposit: 20000,
      service: 0,
      total: 15000 + 20000
    },
    sections: {
      main: {
        hero: '/1_Bedroom/room_1.webp',
        description: 'Complete 1-bedroom unit with separate sitting area, kitchen, and private balcony. Ideal for couples or small families.',
        gallery: ['/1_Bedroom/room_2.webp', '/1_Bedroom/main area_1.webp', '/1_Bedroom/balcony.webp']
      },
      kitchen: { hero: '/1_Bedroom/Kitchen_1.webp', description: 'Full sized kitchen.', gallery: ['/1_Bedroom/Kitchen_2.webp'] },
      bathroom: { hero: '/1_Bedroom/bathroom_1.webp', description: 'Private bathroom.', gallery: ['/1_Bedroom/bathroom_2.webp'] },
      balcony: { hero: '/1_Bedroom/balcony.webp', description: 'Private balcony.', gallery: [] }
    }
  },

  // --- NEW: TYPE 5 (Ksh 10,500) ---
  {
    id: 'type-5-premium',
    name: 'Type 5: Premium Studio',
    price: 'KES 10,500',
    floor: 'Floors 1-5',
    size: 'Premium',
    availabilityCount: 7, // 15 total for 10.5k group
    locationNote: '1 Unit Per Floor',
    amenities: ['water', 'kplc', 'balcony'],
    financials: {
      rent: 10500,
      deposit: 15500,
      service: 0,
      total: 10500 + 15500
    },
    sections: {
      main: {
        hero: '/assets/Studio_type5/main1.webp',
        description: 'Upgraded studio unit with balcony. Features improved finishes and layout. Water billed at 180/- per unit.',
        gallery: ['/assets/Studio_type5/main2.webp', '/assets/Studio_type5/entrace.webp']
      },
      kitchen: { hero: '/assets/Studio_type5/kitchen area.webp', description: 'Modern kitchen fittings.', gallery: [] },
      bathroom: { hero: '/assets/Studio_type5/bathroom1.webp', description: 'Tiled bathroom.', gallery: ['/assets/Studio_type5/bathroom.webp'] },
      balcony: { hero: '/assets/Studio_type5/balcony1.webp', description: 'Private balcony.', gallery: ['/assets/Studio_type5/balcony.webp'] }
    }
  },

  // --- NEW: TYPE 6 (Ksh 10,000) ---
  {
    id: 'type-6-premium',
    name: 'Type 6: Premium Studio',
    price: 'KES 10,000',
    floor: 'Floors 1-5',
    size: 'Premium',
    availabilityCount: 2, // 4 total for 10k group
    locationNote: '1 Unit Per Floor',
    amenities: ['water', 'kplc', 'balcony'],
    financials: {
      rent: 10000,
      deposit: 15000,
      service: 0,
      total: 10000 + 15000
    },
    sections: {
      main: {
        hero: '/assets/Studio_type6/main_area.webp',
        description: 'Upgraded studio unit with balcony. Features improved finishes and layout. Water billed at 180/- per unit.',
        gallery: []
      },
      kitchen: { hero: '/assets/Studio_type6/kitchenarea.webp', description: 'Modern kitchen fittings.', gallery: [] },
      bathroom: { hero: '/assets/Studio_type6/main_area.webp', description: 'Tiled bathroom.', gallery: [] },
      balcony: { hero: '/assets/Studio_type6/main_area.webp', description: 'Private balcony.', gallery: [] }
    }
  },

  // --- NEW: TYPE 7 (Ksh 10,000) ---
  {
    id: 'type-7-premium',
    name: 'Type 7: Premium Studio',
    price: 'KES 10,000',
    floor: 'Floors 1-5',
    size: 'Premium',
    availabilityCount: 2, // 4 total for 10k group
    locationNote: '1 Unit Per Floor',
    amenities: ['water', 'kplc', 'balcony'],
    financials: {
      rent: 10000,
      deposit: 15000,
      service: 0,
      total: 10000 + 15000
    },
    sections: {
      main: {
        hero: '/assets/General building/Studio_type7/main1.webp',
        description: 'Upgraded studio unit with balcony. Features improved finishes and layout. Water billed at 180/- per unit.',
        gallery: ['/assets/General building/Studio_type7/main2.webp', '/assets/General building/Studio_type7/main3.webp', '/assets/General building/Studio_type7/main4.webp']
      },
      kitchen: { hero: '/assets/General building/Studio_type7/main1.webp', description: 'Modern kitchen fittings.', gallery: [] },
      bathroom: { hero: '/assets/General building/Studio_type7/bathroom1.webp', description: 'Tiled bathroom.', gallery: ['/assets/General building/Studio_type7/bathroom2.webp'] },
      balcony: { hero: '/assets/General building/Studio_type7/balcony.webp', description: 'Private balcony.', gallery: [] }
    }
  }
];