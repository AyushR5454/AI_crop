// src/data/mockData.js

export const cropPriceHistory = [
  { day: 'Mon', 'Local Market': 2400, 'Metro Mandi': 2550, 'Export Hub': 2600 },
  { day: 'Tue', 'Local Market': 2420, 'Metro Mandi': 2580, 'Export Hub': 2590 },
  { day: 'Wed', 'Local Market': 2410, 'Metro Mandi': 2600, 'Export Hub': 2620 },
  { day: 'Thu', 'Local Market': 2450, 'Metro Mandi': 2650, 'Export Hub': 2610 },
  { day: 'Fri', 'Local Market': 2480, 'Metro Mandi': 2700, 'Export Hub': 2650 },
  { day: 'Sat', 'Local Market': 2500, 'Metro Mandi': 2750, 'Export Hub': 2700 },
  { day: 'Sun', 'Local Market': 2520, 'Metro Mandi': 2800, 'Export Hub': 2720 },
];

export const aiInsight = {
  crop: "Wheat",
  recommendation: "STRONG SELL",
  targetMarket: "Metro Mandi",
  reasoning: "Prices at Metro Mandi have surged 9.8% this week due to regional supply shortages. Selling now maximizes profit before projected weekend surplus."
};

// Add this to the bottom of src/data/mockData.js

export const activeBuyers = [
  { id: 1, name: "AgriCorp Processing", type: "Wholesaler", distance: "45 km", bidPrice: 2750, volumeRequired: "50 Tons", rating: 4.8 },
  { id: 2, name: "FreshBake Mills", type: "Direct Mill", distance: "12 km", bidPrice: 2800, volumeRequired: "15 Tons", rating: 4.9 },
  { id: 3, name: "Global Export Ltd", type: "Exporter", distance: "120 km", bidPrice: 2650, volumeRequired: "200 Tons", rating: 4.5 },
  { id: 4, name: "Local Mandi Agent", type: "Broker", distance: "5 km", bidPrice: 2450, volumeRequired: "5 Tons", rating: 3.8 },
];