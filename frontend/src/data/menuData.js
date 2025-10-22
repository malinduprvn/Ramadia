export const menuCategories = ['Starters', 'Mains', 'Drinks', 'Desserts'];

export const menuItems = [
  // Starters
  {
    id: 1,
    name: 'Spring Rolls',
    category: 'Starters',
    price: 8.99,
    image: '🥟',
    description: 'Crispy vegetable spring rolls'
  },
  {
    id: 2,
    name: 'Garlic Bread',
    category: 'Starters',
    price: 6.99,
    image: '🥖',
    description: 'Toasted bread with garlic butter'
  },
  {
    id: 3,
    name: 'Chicken Wings',
    category: 'Starters',
    price: 12.99,
    image: '🍗',
    description: 'Spicy buffalo wings'
  },
  {
    id: 4,
    name: 'Soup of the Day',
    category: 'Starters',
    price: 7.99,
    image: '🥣',
    description: 'Fresh homemade soup'
  },

  // Mains
  {
    id: 5,
    name: 'Margherita Pizza',
    category: 'Mains',
    price: 16.99,
    image: '🍕',
    description: 'Classic tomato and mozzarella'
  },
  {
    id: 6,
    name: 'Grilled Steak',
    category: 'Mains',
    price: 28.99,
    image: '🥩',
    description: 'Prime beef with vegetables'
  },
  {
    id: 7,
    name: 'Pasta Carbonara',
    category: 'Mains',
    price: 18.99,
    image: '🍝',
    description: 'Creamy pasta with bacon'
  },
  {
    id: 8,
    name: 'Fish & Chips',
    category: 'Mains',
    price: 19.99,
    image: '🐟',
    description: 'Battered fish with fries'
  },
  {
    id: 9,
    name: 'Burger Deluxe',
    category: 'Mains',
    price: 15.99,
    image: '🍔',
    description: 'Gourmet beef burger'
  },
  {
    id: 10,
    name: 'Chicken Curry',
    category: 'Mains',
    price: 17.99,
    image: '🍛',
    description: 'Spicy curry with rice'
  },

  // Drinks
  {
    id: 11,
    name: 'Coca Cola',
    category: 'Drinks',
    price: 3.99,
    image: '🥤',
    description: 'Chilled soft drink'
  },
  {
    id: 12,
    name: 'Fresh Orange Juice',
    category: 'Drinks',
    price: 5.99,
    image: '🧃',
    description: 'Freshly squeezed'
  },
  {
    id: 13,
    name: 'Coffee',
    category: 'Drinks',
    price: 4.99,
    image: '☕',
    description: 'Premium roasted coffee'
  },
  {
    id: 14,
    name: 'Iced Tea',
    category: 'Drinks',
    price: 4.49,
    image: '🧊',
    description: 'Refreshing iced tea'
  },
  {
    id: 15,
    name: 'Milkshake',
    category: 'Drinks',
    price: 6.99,
    image: '🥛',
    description: 'Creamy milkshake'
  },

  // Desserts
  {
    id: 16,
    name: 'Chocolate Cake',
    category: 'Desserts',
    price: 8.99,
    image: '🍰',
    description: 'Rich chocolate layer cake'
  },
  {
    id: 17,
    name: 'Ice Cream',
    category: 'Desserts',
    price: 6.99,
    image: '🍨',
    description: 'Three scoops assorted'
  },
  {
    id: 18,
    name: 'Cheesecake',
    category: 'Desserts',
    price: 9.99,
    image: '🧁',
    description: 'New York style cheesecake'
  },
  {
    id: 19,
    name: 'Apple Pie',
    category: 'Desserts',
    price: 7.99,
    image: '🥧',
    description: 'Warm apple pie with cream'
  },
  {
    id: 20,
    name: 'Tiramisu',
    category: 'Desserts',
    price: 10.99,
    image: '🍮',
    description: 'Classic Italian dessert'
  }
];

export const tables = Array.from({ length: 10 }, (_, i) => ({
  number: i + 1,
  status: 'available' // available, occupied
}));
