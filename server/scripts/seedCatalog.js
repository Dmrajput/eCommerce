const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const Category = require('../src/models/Category');
const Product = require('../src/models/Product');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const categories = [
  { name: 'Fruits & Vegetables', sortOrder: 1, icon: '🥦' },
  { name: 'Dairy & Bakery', sortOrder: 2, icon: '🥛' },
  { name: 'Snacks & Beverages', sortOrder: 3, icon: '🍪' },
  { name: 'Staples & Pantry', sortOrder: 4, icon: '🧂' },
  { name: 'Personal Care', sortOrder: 5, icon: '🧴' }
];

const products = [
  {
    name: 'Fresh Bananas',
    description: 'Farm-fresh bananas with natural sweetness, ideal for breakfast and smoothies.',
    brand: 'Fresh Valley',
    images: ['https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Fruits & Vegetables',
    featured: true,
    dealOfDay: true,
    minOrderQty: 1,
    maxOrderQty: 12,
    discountType: 'percent',
    discountValue: 10,
    variants: [
      { label: '1 Dozen', size: '12 pcs', price: 59, compareAtPrice: 69, stock: 120, sku: 'BAN-12', default: true },
      { label: '2 Dozen', size: '24 pcs', price: 109, compareAtPrice: 129, stock: 80, sku: 'BAN-24' }
    ],
    tags: ['fruits', 'fresh', 'daily']
  },
  {
    name: 'Organic Tomatoes',
    description: 'Juicy tomatoes sourced from local farms for salads, curries, and cooking.',
    brand: 'Local Harvest',
    images: ['https://images.unsplash.com/photo-1546470427-e4726bcb49f9?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Fruits & Vegetables',
    featured: true,
    variants: [
      { label: '500 g', size: 'Half Kg', price: 28, compareAtPrice: 35, stock: 200, sku: 'TOM-500', default: true },
      { label: '1 kg', size: '1 Kg', price: 52, compareAtPrice: 64, stock: 140, sku: 'TOM-1000' }
    ],
    tags: ['vegetables', 'organic', 'daily essentials']
  },
  {
    name: 'Fresh Milk',
    description: 'Pasteurized milk packed for daily use with a rich and creamy texture.',
    brand: 'Daily Dairy',
    images: ['https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Dairy & Bakery',
    dealOfDay: true,
    variants: [
      { label: '500 ml', size: 'Bottle', price: 28, compareAtPrice: 32, stock: 150, sku: 'MIL-500', default: true },
      { label: '1 L', size: 'Pouch', price: 54, compareAtPrice: 60, stock: 110, sku: 'MIL-1000' }
    ],
    tags: ['milk', 'dairy', 'breakfast']
  },
  {
    name: 'Brown Bread',
    description: 'Soft multigrain bread for sandwiches, toast, and quick meals.',
    brand: 'Bake House',
    images: ['https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Dairy & Bakery',
    featured: false,
    variants: [
      { label: '1 Pack', size: '400 g', price: 42, compareAtPrice: 48, stock: 70, sku: 'BRD-1', default: true }
    ],
    tags: ['bakery', 'bread', 'breakfast']
  },
  {
    name: 'Potato Chips',
    description: 'Crispy salted chips for a quick snack break.',
    brand: 'Crunchy Bites',
    images: ['https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Snacks & Beverages',
    featured: true,
    variants: [
      { label: '90 g', size: 'Small Pack', price: 20, compareAtPrice: 25, stock: 300, sku: 'CHP-90', default: true },
      { label: '180 g', size: 'Family Pack', price: 38, compareAtPrice: 45, stock: 220, sku: 'CHP-180' }
    ],
    tags: ['snacks', 'chips', 'tea-time']
  },
  {
    name: 'Cold Coffee',
    description: 'Chilled coffee drink with a rich, smooth taste.',
    brand: 'Chill Cup',
    images: ['https://images.unsplash.com/photo-1517701550927-30cf4ba1cb2f?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Snacks & Beverages',
    dealOfDay: true,
    variants: [
      { label: '250 ml', size: 'Bottle', price: 42, compareAtPrice: 49, stock: 90, sku: 'CCF-250', default: true }
    ],
    tags: ['beverages', 'coffee', 'drink']
  },
  {
    name: 'Basmati Rice',
    description: 'Premium long-grain rice for everyday meals and special dishes.',
    brand: 'Grain Gold',
    images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Staples & Pantry',
    featured: true,
    variants: [
      { label: '1 kg', size: 'Bag', price: 98, compareAtPrice: 115, stock: 180, sku: 'RICE-1', default: true },
      { label: '5 kg', size: 'Bag', price: 459, compareAtPrice: 520, stock: 70, sku: 'RICE-5' }
    ],
    tags: ['rice', 'staples', 'grocery']
  },
  {
    name: 'Sunflower Oil',
    description: 'Refined cooking oil suitable for frying, sautéing, and daily cooking.',
    brand: 'Pure Drop',
    images: ['https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Staples & Pantry',
    variants: [
      { label: '1 L', size: 'Bottle', price: 145, compareAtPrice: 165, stock: 95, sku: 'OIL-1', default: true }
    ],
    tags: ['oil', 'cooking', 'pantry']
  },
  {
    name: 'Hand Wash',
    description: 'Gentle hand wash with a refreshing citrus fragrance.',
    brand: 'Clean Wave',
    images: ['https://images.unsplash.com/photo-1614632537190-23e5d5a4d4cb?auto=format&fit=crop&w=1200&q=80'],
    categoryName: 'Personal Care',
    dealOfDay: true,
    variants: [
      { label: '250 ml', size: 'Bottle', price: 89, compareAtPrice: 99, stock: 60, sku: 'HW-250', default: true }
    ],
    tags: ['personal care', 'hygiene', 'cleaning']
  }
];

async function seedCatalog() {
  await connectDB();

  const existingCategories = await Category.find();
  const categoryMap = new Map(existingCategories.map((category) => [category.name, category]));

  for (const categoryData of categories) {
    const existing = categoryMap.get(categoryData.name);
    if (existing) {
      await Category.findByIdAndUpdate(existing._id, categoryData, { new: true });
    } else {
      const created = await Category.create(categoryData);
      categoryMap.set(created.name, created);
    }
  }

  await Product.deleteMany({});

  const productDocs = products.map((product) => ({
    ...product,
    category: categoryMap.get(product.categoryName)?._id,
    discountType: product.discountType || 'none',
    discountValue: product.discountValue || 0,
    isActive: true
  }));

  for (const doc of productDocs) {
    delete doc.categoryName;
  }

  await Product.insertMany(productDocs);

  console.log(`Seeded ${categories.length} categories and ${products.length} products`);
  await mongoose.connection.close();
}

seedCatalog().catch(async (error) => {
  console.error(error.message);
  await mongoose.connection.close();
  process.exit(1);
});