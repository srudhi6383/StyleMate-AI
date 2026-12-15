export const SUBCATEGORIES: Record<string, string[]> = {
  Tops: [
    "T-shirt", "Shirt", "Blouse",
    "Crop top", "Tank top", "Sweater",
  ],

  Bottoms: [
    "Jeans", "Trousers", "Leggings",
    "Shorts", "Skirt", "Palazzo",
  ],

  Dresses: [
    "Mini dress", "Midi dress", "Maxi dress",
    "Gown", "Jumpsuit",
  ],

  Traditional: [
    "Kurti", "Saree", "Salwar suit", "Lehenga",
    "Anarkali", "Dupatta", "Dhoti", "Sherwani",
  ],

  Outerwear: [
    "Jacket", "Blazer", "Coat",
    "Cardigan", "Hoodie",
  ],

  Activewear: [
    "Sports top", "Track pants",
    "Yoga pants", "Tracksuit",
  ],

  Footwear: [
    "Sneakers", "Heels", "Sandals",
    "Flats", "Boots", "Loafers",
  ],

  Accessories: [
    "Handbag", "Jewellery", "Watch", "Belt",
    "Scarf", "Sunglasses", "Hat",
  ],

  Other: ["Other"],
};

export const CATEGORIES = Object.keys(SUBCATEGORIES);

export const WARDROBE_COLORS = [
  { name: "Black", hex: "#252525" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Beige", hex: "#DCCBB8" },
  { name: "Brown", hex: "#795548" },
  { name: "Pink", hex: "#E9A5B3" },
  { name: "Red", hex: "#C43C43" },
  { name: "Blue", hex: "#4169A1" },
  { name: "Green", hex: "#84946B" },
  { name: "Purple", hex: "#9874AD" },
  { name: "Yellow", hex: "#EDCC65" },
  { name: "Grey", hex: "#969696" },
  { name: "Orange", hex: "#E39A50" },
  { name: "Cream", hex: "#FFFDD0" },
  { name: "Navy", hex: "#172554" },
  { name: "Maroon", hex: "#800000" },
  {
    name: "Multicolor",
    hex: "linear-gradient(135deg, red, yellow, blue)",
  },
  { name: "Other", hex: "#D6D3D1" },
];

export const PATTERNS = [
  "Solid", "Striped", "Checked", "Floral",
  "Printed", "Polka dot", "Geometric",
  "Embroidered", "Other",
];

export const OCCASIONS = [
  "Casual", "Office", "Formal", "Party",
  "Wedding", "Festive", "Travel", "Date",
  "Workout", "Home",
];

export const SEASONS = [
  "Summer", "Winter", "Monsoon",
  "Spring", "Autumn", "All seasons",
];

export const MATERIALS = [
  "Cotton", "Linen", "Silk", "Denim",
  "Polyester", "Wool", "Rayon", "Chiffon",
  "Georgette", "Leather", "Other", "Unknown",
];

export const SORT_OPTIONS = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "Name A–Z", value: "nameAsc" },
  { label: "Name Z–A", value: "nameDesc" },
  { label: "Most worn", value: "mostWorn" },
];