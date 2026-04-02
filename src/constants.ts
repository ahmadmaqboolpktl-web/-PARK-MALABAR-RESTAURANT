
export const BUSINESS_DETAILS = {
  name: "Park Malabar Restaurant Trivandrum",
  address: "Chalakuzhy Rd, Pottakkuzhi, Thiruvananthapuram, Kerala 695004",
  phone: "+91 79091 23366",
  whatsapp: "+91 79091 23366",
  email: "parkmalabarresto@gmail.com",
  rating: 4.6,
  reviewsCount: 955,
  priceRange: "₹200–₹400",
  openingHours: "11:00 AM – 10:30 PM (All Days)",
  googleMapsUrl: "https://www.google.com/maps/dir//Park+Malabar+Restaurant+Trivandrum,+Chalakuzhy+Rd,+Pottakkuzhi,+Thiruvananthapuram,+Kerala+695004/@8.5147817,76.9388832,17z"
};

export const MENU_CATEGORIES = [
  { id: 'rice-items', name: 'Rice Items' },
  { id: 'chicken-items', name: 'Chicken' },
  { id: 'beef-items', name: 'Beef' },
  { id: 'mutton-items', name: 'Mutton' },
  { id: 'fish-items', name: 'Fish' },
  { id: 'starters-non-veg', name: 'Starters (Non-Veg)' },
  { id: 'starters-veg', name: 'Starters (Veg)' },
  { id: 'main-course-veg', name: 'Main Course (Veg)' },
  { id: 'noodles', name: 'Noodles' },
  { id: 'breads', name: 'Breads' },
  { id: 'soups', name: 'Soups' },
  { id: 'salad', name: 'Salad' },
  { id: 'dessert', name: 'Dessert' },
  { id: 'shakes', name: 'Shakes' },
  { id: 'ice-cream-shakes', name: 'Ice Cream Shakes' },
  { id: 'mojito', name: 'Mojito' },
  { id: 'fresh-juice', name: 'Fresh Juice' },
  { id: 'chef-special', name: 'Chef Special' }
];

export const MENU_ITEMS = {
  'rice-items': [
    { 
      name: 'Chicken Biriyani', 
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=2070&auto=format&fit=crop",
      description: 'Aromatic Malabar chicken biryani', 
      price: '₹200', 
      tag: 'Best Seller' 
    },
    { name: 'Beef Biriyani', description: 'Flavorful beef biryani', price: '₹220', tag: 'Popular' },
    { name: 'Mutton Biriyani', description: 'Rich mutton biryani', price: '₹300', tag: 'Chef\'s Special' },
    { name: 'Fish Biriyani', description: 'Delicious fish biryani', price: '₹300' },
    { name: 'Prawns Biriyani', description: 'Spicy prawns biryani', price: '₹310' }
  ],
  'chicken-items': [
    { 
      name: 'Alfaham Chicken', 
      image: "https://images.unsplash.com/photo-1626645738196-c2a7c8d08f58?q=80&w=2070&auto=format&fit=crop",
      description: 'Arabian style grilled chicken with Malabar spices', 
      price: '₹240', 
      tag: 'Must Try' 
    },
    { name: 'Egg Masala', description: 'Spicy egg curry', price: '₹100' },
    { name: 'Egg Roast', description: 'Kerala style egg roast', price: '₹120' },
    { name: 'Malabar Chicken Curry', description: 'Traditional chicken curry', price: '₹190', tag: 'Legendary' },
    { name: 'Chicken Roast', description: 'Spicy chicken roast', price: '₹220', tag: 'Popular' },
    { name: 'Chicken Chettinad', description: 'South Indian style chicken', price: '₹240' }
  ],
  'beef-items': [
    { name: 'Nadan Beef Curry', description: 'Traditional beef curry', price: '₹200', tag: 'Must Try' },
    { name: 'Beef Roast', description: 'Spicy beef roast', price: '₹230', tag: 'Best Seller' },
    { name: 'Beef Masala', description: 'Beef cooked in thick gravy', price: '₹230' },
    { name: 'Beef Thengakothu', description: 'Beef with coconut chunks', price: '₹240' },
    { name: 'Beef Varutharacha Curry', description: 'Roasted coconut beef curry', price: '₹240' }
  ],
  'mutton-items': [
    { name: 'Mutton Pepper Masala', description: 'Spicy mutton with pepper', price: '₹350', tag: 'Spicy' },
    { name: 'Mutton Roast', description: 'Tender mutton roast', price: '₹350' },
    { name: 'Mutton Kurma', description: 'Creamy mutton curry', price: '₹350' },
    { name: 'Mutton Pepper Fry', description: 'Dry mutton pepper fry', price: '₹360' },
    { name: 'Mutton Varutharacha Curry', description: 'Roasted coconut mutton curry', price: '₹370' }
  ],
  'fish-items': [
    { name: 'Fish Mango Curry', description: 'Tangy fish curry with mango', price: 'As Per Size', tag: 'Seasonal' },
    { name: 'Fish Moli', description: 'Creamy coconut fish curry', price: 'As Per Size' },
    { name: 'Fish Mulakittathu', description: 'Spicy red fish curry', price: 'As Per Size' },
    { name: 'Malabar Fish Curry', description: 'Traditional Malabar fish curry', price: 'As Per Size' },
    { name: 'Prawns Roast', description: 'Spicy prawns roast', price: 'As Per Size' },
    { name: 'Prawns Dry Fry', description: 'Crispy prawns fry', price: 'As Per Size' },
    { name: 'Chilly Prawns', description: 'Indo-Chinese style prawns', price: 'As Per Size' }
  ],
  'starters-non-veg': [
    { name: 'Chicken 65', description: 'Classic spicy fried chicken', price: '₹260', tag: 'Popular' },
    { name: 'Honey Glazed Sesame Chicken', description: 'Sweet and savory chicken', price: '₹260' },
    { name: 'Chicken Kondattam', description: 'Spicy Malabar chicken starter', price: '₹280' },
    { name: 'Chicken Jallikattu', description: 'Spicy and tangy chicken', price: '₹280' },
    { name: 'Dragon Chicken', description: 'Spicy glazed chicken', price: '₹300', tag: 'Chef\'s Choice' }
  ],
  'starters-veg': [
    { name: 'French Fries', description: 'Crispy potato fries', price: '₹120' },
    { name: 'Gobi 65', description: 'Spicy fried cauliflower', price: '₹170' },
    { name: 'Baby Corn Salt And Pepper', description: 'Crispy baby corn', price: '₹190' },
    { name: 'Chilli Mushroom Dry', description: 'Spicy mushroom starter', price: '₹200' },
    { name: 'Chilli Paneer Dry', description: 'Spicy paneer starter', price: '₹210' }
  ],
  'main-course-veg': [
    { name: 'Veg Kurma', description: 'Mixed vegetable curry', price: '₹90' },
    { name: 'Dal Fry', description: 'Tempered lentils', price: '₹130' },
    { name: 'Dal Tadka', description: 'Lentils with garlic tempering', price: '₹140' },
    { name: 'Gobi Manchurian Gravy', description: 'Cauliflower in manchurian sauce', price: '₹170' },
    { name: 'Gobi Manchurian Dry', description: 'Dry cauliflower manchurian', price: '₹180' }
  ],
  'noodles': [
    { name: 'Veg Noodles', description: 'Stir-fried veg noodles', price: '₹150' },
    { name: 'Egg Noodles', description: 'Stir-fried egg noodles', price: '₹180' },
    { name: 'Chicken Noodles', description: 'Stir-fried chicken noodles', price: '₹190' },
    { name: 'Mix Noodles', description: 'Mixed meat and veg noodles', price: '₹210' },
    { name: 'Prawns Noodles', description: 'Stir-fried prawns noodles', price: '₹220' }
  ],
  'breads': [
    { name: 'Kerala Porotta', description: 'Flaky layered flatbread', price: '₹15', tag: 'Must Have' },
    { name: 'Wheat Porotta', description: 'Healthy wheat flatbread', price: '₹20' },
    { name: 'Chapathi', description: 'Soft whole wheat bread', price: '₹15' },
    { name: 'Pathiri', description: 'Thin rice pancake', price: '₹10' },
    { name: 'Orotti', description: 'Thick rice flatbread', price: '₹12' }
  ],
  'soups': [
    { name: 'Clear Veg Soup', description: 'Light vegetable soup', price: '₹100' },
    { name: 'Clear Chicken Soup', description: 'Light chicken soup', price: '₹110' },
    { name: 'Sweet Corn Veg Soup', description: 'Creamy corn soup', price: '₹120' },
    { name: 'Sweet Corn Chicken Soup', description: 'Creamy chicken corn soup', price: '₹140' },
    { name: 'Hot And Sour Veg Soup', description: 'Spicy and tangy veg soup', price: '₹120' }
  ],
  'salad': [
    { name: 'Green Salad', description: 'Fresh garden salad', price: '₹90' },
    { name: 'Boiled Vegetables', description: 'Healthy steamed veggies', price: '₹130' },
    { name: 'Toast Salad', description: 'Salad with toasted bread', price: '₹140' },
    { name: 'Chicken Hawai Salad', description: 'Chicken and pineapple salad', price: '₹180' }
  ],
  'dessert': [
    { name: 'Fruit Salad', description: 'Mixed fresh fruits', price: '₹180' },
    { name: 'Fruit With Ice Cream', description: 'Fruits with vanilla scoop', price: '₹220' },
    { name: 'Royal Falooda', description: 'Rich layered dessert drink', price: '₹180', tag: 'Signature' },
    { name: 'Dry Fruit Falooda', description: 'Falooda with premium dry fruits', price: '₹240' },
    { name: 'Mango Falooda', description: 'Mango flavored falooda', price: '₹220' }
  ],
  'shakes': [
    { name: 'Sharjah Shake', description: 'Classic banana and milk shake', price: '₹90' },
    { name: 'Dates Shake', description: 'Healthy dates shake', price: '₹90' },
    { name: 'Pomegranate Shake', description: 'Fresh pomegranate shake', price: '₹90' },
    { name: 'Apple Shake', description: 'Fresh apple shake', price: '₹100' },
    { name: 'Papaya Shake', description: 'Fresh papaya shake', price: '₹90' }
  ],
  'ice-cream-shakes': [
    { name: 'Vanilla Shake', description: 'Creamy vanilla shake', price: '₹80' },
    { name: 'Strawberry Shake', description: 'Sweet strawberry shake', price: '₹90' },
    { name: 'Butterscotch Shake', description: 'Rich butterscotch shake', price: '₹110' },
    { name: 'Tender Coconut Shake', description: 'Refreshing coconut shake', price: '₹110' },
    { name: 'Chocolate Shake', description: 'Indulgent chocolate shake', price: '₹110' }
  ],
  'mojito': [
    { name: 'Passion Fruit Mojito', description: 'Tropical passion fruit mojito', price: '₹110' },
    { name: 'Green Apple Mojito', description: 'Crisp green apple mojito', price: '₹110' },
    { name: 'Blue Curacao Mojito', description: 'Classic blue mojito', price: '₹120' },
    { name: 'Black Current Mojito', description: 'Sweet black current mojito', price: '₹120' },
    { name: 'Guava Mojito', description: 'Refreshing guava mojito', price: '₹110' }
  ],
  'fresh-juice': [
    { name: 'Lime Juice', description: 'Freshly squeezed lime', price: '₹30' },
    { name: 'Mint Lime', description: 'Lime with fresh mint', price: '₹40' },
    { name: 'Grape Lime', description: 'Lime with fresh grapes', price: '₹40' },
    { name: 'Pineapple Lime', description: 'Lime with fresh pineapple', price: '₹40' },
    { name: 'Mosambi Juice', description: 'Fresh sweet lime juice', price: '₹70' }
  ],
  'chef-special': [
    { name: 'Alleppey Chicken Curry', description: 'Signature chicken curry', price: 'As Per Order', tag: 'Chef\'s Special' },
    { name: 'Alleppey Fish Curry', description: 'Signature fish curry', price: 'As Per Order', tag: 'Chef\'s Special' },
    { name: 'Beef Kurma', description: 'Special beef kurma', price: 'As Per Order', tag: 'Chef\'s Special' },
    { name: 'Kandhari Tawa Grilled Fish', description: 'Spicy grilled fish', price: 'As Per Order', tag: 'Chef\'s Special' },
    { 
      name: 'Tawa Grilled Chicken', 
      image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=2070&auto=format&fit=crop",
      description: 'Spicy grilled chicken', 
      price: 'As Per Order', 
      tag: 'Chef\'s Special' 
    },
    { name: 'Kali Mirch Chicken', description: 'Black pepper chicken', price: 'As Per Order', tag: 'Chef\'s Special' }
  ]
};

export const REVIEWS = [
  { name: "Rahul S.", rating: 5, comment: "Best food in Trivandrum 🔥", date: "2 days ago" },
  { name: "Anjali M.", rating: 5, comment: "Affordable and delicious", date: "1 week ago" },
  { name: "Kiran K.", rating: 4, comment: "Loved the Chicken Biriyani", date: "3 days ago" }
];
