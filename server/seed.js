require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  { name: 'Wireless Headphones', description: 'Over-ear bluetooth headphones with noise cancellation.', price: 59.99, image: 'https://picsum.photos/seed/headphones/400/400', category: 'electronics', stock: 25 },
  { name: 'Smart Watch', description: 'Fitness tracking smart watch with heart rate monitor.', price: 89.99, image: 'https://picsum.photos/seed/watch/400/400', category: 'electronics', stock: 15 },
  { name: 'Running Shoes', description: 'Lightweight running shoes for daily training.', price: 45.5, image: 'https://picsum.photos/seed/shoes/400/400', category: 'fashion', stock: 30 },
  { name: 'Backpack', description: 'Durable travel backpack with laptop compartment.', price: 34.99, image: 'https://picsum.photos/seed/backpack/400/400', category: 'fashion', stock: 20 },
  { name: 'Coffee Maker', description: 'Automatic drip coffee maker, 12-cup capacity.', price: 39.99, image: 'https://picsum.photos/seed/coffee/400/400', category: 'home', stock: 12 },
  { name: 'Desk Lamp', description: 'LED desk lamp with adjustable brightness.', price: 19.99, image: 'https://picsum.photos/seed/lamp/400/400', category: 'home', stock: 40 },
  { name: 'Bluetooth Speaker', description: 'Portable waterproof bluetooth speaker.', price: 29.99, image: 'https://picsum.photos/seed/speaker/400/400', category: 'electronics', stock: 22 },
  { name: 'Sunglasses', description: 'UV protection polarized sunglasses.', price: 15.99, image: 'https://picsum.photos/seed/sunglasses/400/400', category: 'fashion', stock: 35 },
  { name: 'Yoga Mat', description: 'Non-slip yoga mat, 6mm thick.', price: 22.5, image: 'https://picsum.photos/seed/yoga/400/400', category: 'fitness', stock: 18 },
  { name: 'Water Bottle', description: 'Insulated stainless steel water bottle, 750ml.', price: 12.99, image: 'https://picsum.photos/seed/bottle/400/400', category: 'fitness', stock: 50 },
  { name: 'Laptop Stand', description: 'Adjustable aluminum laptop stand.', price: 27.99, image: 'https://picsum.photos/seed/laptopstand/400/400', category: 'electronics', stock: 16 },
  { name: 'Ceramic Mug Set', description: 'Set of 4 ceramic coffee mugs.', price: 18.99, image: 'https://picsum.photos/seed/mug/400/400', category: 'home', stock: 28 },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Product.deleteMany({});
    console.log('Old products removed');

    await Product.insertMany(products);
    console.log(`${products.length} products inserted successfully`);

    process.exit();
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
};

seedDB();
