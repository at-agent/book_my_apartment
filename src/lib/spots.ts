export type SpotType = {
  id: string;
  name: string;
  description: string;
  capacity: number;
  amenities: string[];
  image: string;
  available: boolean;
  comfortLevel: 1 | 2 | 3 | 4 | 5; // 1 = basic, 5 = luxury
};

export const spots: SpotType[] = [
  {
    id: "guest-bed",
    name: "Guest Bedroom",
    description: "A comfortable queen-size guest bed with fresh linens, blackout curtains, and your own nightstand.",
    capacity: 2,
    amenities: ["Queen Bed", "Blackout Curtains", "Nightstand", "Closet Space"],
    image: "/apartment/bed_1.png",
    available: true,
    comfortLevel: 5,
  },
  {
    id: "main-bed",
    name: "Main Bedroom (When I'm Not Home)",
    description: "My personal bedroom - only available when I'm traveling. King-size bed with premium mattress.",
    capacity: 2,
    amenities: ["King Bed", "Premium Mattress", "TV", "En-suite Access", "Blackout Curtains"],
    image: "/apartment/bed_2.png",
    available: true,
    comfortLevel: 5,
  },
  {
    id: "air-mattress-1",
    name: "Air Mattress",
    description: "High-quality air mattress with built-in pump. Set up in the living room with privacy screen.",
    capacity: 2,
    amenities: ["Queen Air Mattress", "Privacy Screen", "Fresh Linens"],
    image: "/apartment/air_mattress_1.png",
    available: true,
    comfortLevel: 3,
  },
  {
    id: "couch-1",
    name: "Couch Spot #1",
    description: "Comfortable sectional couch spot with throw blankets and pillows.",
    capacity: 1,
    amenities: ["Sectional Couch", "Blankets", "Pillows", "TV Access"],
    image: "/apartment/couch_1.png",
    available: true,
    comfortLevel: 2,
  },
  {
    id: "couch-2",
    name: "Couch Spot #2",
    description: "The other end of the sectional - equally cozy with your own blanket and pillow set.",
    capacity: 1,
    amenities: ["Sectional Couch", "Blankets", "Pillows", "TV Access"],
    image: "/apartment/couch_2.png",
    available: true,
    comfortLevel: 2,
  },
];

export const apartmentInfo = {
  name: "Join Me in SF",
  tagline: "A Cozy Place to Crash",
  unit: "",
  building: "",
  address: "",
  neighborhood: "San Francisco",
  rating: 4.9,
  reviewCount: 42,
  description: `Welcome! I'm opening my doors to friends who need a place to crash in SF.

Located in a great neighborhood with easy access to public transit, amazing food, and nightlife. Whether you're here for a game, a concert, or just exploring the city - I've got you covered.

The apartment has a modern kitchen, cozy living room, and multiple sleeping options for groups of any size.`,
  nearbyAttractions: [
    "Public Transit - walkable",
    "Great Restaurants - nearby",
    "Bars & Nightlife - nearby",
    "Grocery Stores - nearby",
    "Parks & Recreation - nearby",
    "Coffee Shops - nearby",
  ],
  amenities: [
    { icon: "wifi", label: "Free High-Speed WiFi" },
    { icon: "tv", label: "Smart TV + Cable" },
    { icon: "kitchen", label: "Full Kitchen" },
    { icon: "coffee", label: "Coffee Maker" },
    { icon: "washer", label: "In-Unit Washer/Dryer" },
    { icon: "parking", label: "Garage Parking Available" },
    { icon: "ac", label: "A/C" },
    { icon: "heating", label: "Heating" },
  ],
  buildingAmenities: [
    "State-of-the-art Fitness Center",
    "Spin Room & Aerobic Room",
    "Indoor Basketball Court",
    "Climbing Wall",
    "Game Room",
    "Resident Lounge Areas",
    "Courtyards with BBQ Grills",
    "Bocce Ball Court",
    "Bike Storage",
    "EV Charging Outlets",
    "Rooftop Terrace",
  ],
  houseRules: [
    "No smoking inside",
    "Quiet hours after 10pm (it's an apartment building!)",
    "Clean up after yourself",
    "Let me know if anything breaks",
    "Be respectful to neighbors",
    "Treat it like your own home!",
  ],
  checkInTime: "3:00 PM",
  checkOutTime: "11:00 AM",
  maxGuests: 8,
  pricePerNight: 0, // Free for friends!
  galleryImages: [
    "/apartment/bed_1.png",
    "/apartment/bed_2.png",
    "/apartment/couch_1.png",
    "/apartment/couch_2.png",
    "/apartment/air_mattress_1.png",
  ],
  videoTour: "/apartment/tour.MOV",
};

export function getSpotById(id: string): SpotType | undefined {
  return spots.find((spot) => spot.id === id);
}

export function getAvailableSpots(): SpotType[] {
  return spots.filter((spot) => spot.available);
}

export function getTotalCapacity(): number {
  return spots.reduce((total, spot) => total + spot.capacity, 0);
}
