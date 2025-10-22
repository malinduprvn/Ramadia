import mongoose from "mongoose";
import dotenv from "dotenv";
import MenuItem from "./models/MenuItem.js";

dotenv.config();

// Dummy menu data
const dummyMenuItems = [
  // Starters
  {
    name: 'Spring Rolls',
    category: 'Starters',
    price: 8.99,
    image: '🥟',
    description: 'Crispy vegetable spring rolls served with sweet chili sauce',
    available: true
  },
  {
    name: 'Garlic Bread',
    category: 'Starters',
    price: 6.99,
    image: '🥖',
    description: 'Toasted bread with garlic butter and herbs',
    available: true
  },
  {
    name: 'Chicken Wings',
    category: 'Starters',
    price: 12.99,
    image: '🍗',
    description: 'Spicy buffalo wings with blue cheese dip',
    available: true
  },
  {
    name: 'Soup of the Day',
    category: 'Starters',
    price: 7.99,
    image: '🥣',
    description: 'Fresh homemade soup with crusty bread',
    available: true
  },

  // Main Course
  {
    name: 'Margherita Pizza',
    category: 'Main Course',
    price: 16.99,
    image: '🍕',
    description: 'Classic tomato and mozzarella with fresh basil',
    available: true
  },
  {
    name: 'Grilled Steak',
    category: 'Main Course',
    price: 28.99,
    image: '🥩',
    description: 'Prime beef steak with seasonal vegetables',
    available: true
  },
  {
    name: 'Pasta Carbonara',
    category: 'Main Course',
    price: 18.99,
    image: '🍝',
    description: 'Creamy pasta with crispy bacon and parmesan',
    available: true
  },
  {
    name: 'Fish & Chips',
    category: 'Main Course',
    price: 19.99,
    image: '🐟',
    description: 'Beer battered fish with chunky fries',
    available: true
  },
  {
    name: 'Burger Deluxe',
    category: 'Main Course',
    price: 15.99,
    image: '🍔',
    description: 'Gourmet beef burger with all the fixings',
    available: true
  },
  {
    name: 'Chicken Curry',
    category: 'Main Course',
    price: 17.99,
    image: '🍛',
    description: 'Spicy curry with aromatic rice',
    available: true
  },

  // Beverages
  {
    name: 'Coca Cola',
    category: 'Beverages',
    price: 3.99,
    image: '🥤',
    description: 'Chilled soft drink',
    available: true
  },
  {
    name: 'Fresh Orange Juice',
    category: 'Beverages',
    price: 5.99,
    image: '🧃',
    description: 'Freshly squeezed orange juice',
    available: true
  },
  {
    name: 'Coffee',
    category: 'Beverages',
    price: 4.99,
    image: '☕',
    description: 'Premium roasted coffee',
    available: true
  },
  {
    name: 'Iced Tea',
    category: 'Beverages',
    price: 4.49,
    image: '🧊',
    description: 'Refreshing iced tea with lemon',
    available: true
  },
  {
    name: 'Milkshake',
    category: 'Beverages',
    price: 6.99,
    image: '🥛',
    description: 'Creamy chocolate or vanilla milkshake',
    available: true
  },

  // Desserts
  {
    name: 'Chocolate Cake',
    category: 'Desserts',
    price: 8.99,
    image: '🍰',
    description: 'Rich chocolate layer cake with ganache',
    available: true
  },
  {
    name: 'Ice Cream',
    category: 'Desserts',
    price: 6.99,
    image: '🍨',
    description: 'Three scoops of assorted flavors',
    available: true
  },
  {
    name: 'Cheesecake',
    category: 'Desserts',
    price: 9.99,
    image: '🧁',
    description: 'New York style cheesecake with berry compote',
    available: true
  },
  {
    name: 'Apple Pie',
    category: 'Desserts',
    price: 7.99,
    image: '🥧',
    description: 'Warm apple pie with vanilla ice cream',
    available: true
  },
  {
    name: 'Tiramisu',
    category: 'Desserts',
    price: 10.99,
    image: '🍮',
    description: 'Classic Italian coffee-flavored dessert',
    available: true
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing menu items
    await MenuItem.deleteMany({});
    console.log('🗑️  Cleared existing menu items');

    // Insert dummy data
    const insertedItems = await MenuItem.insertMany(dummyMenuItems);
    console.log(`✅ Inserted ${insertedItems.length} menu items`);

    // Display inserted items
    console.log('\n📋 Inserted Menu Items:');
    insertedItems.forEach(item => {
      console.log(`  ${item.image} ${item.name} - $${item.price} (${item.category})`);
    });

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
