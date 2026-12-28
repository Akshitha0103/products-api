
import 'dotenv/config';

import mongoose from 'mongoose';

import {Category,CategorySchema} from '../src/categories/schemas/category.schema.js';

import {Product,ProductSchema,} from '../src/products/schemas/product.schema.js';

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is missing in .env');
}

// Create models
const CategoryModel =
  mongoose.models[Category.name] ||
  mongoose.model(Category.name, CategorySchema);

const ProductModel =
  mongoose.models[Product.name] ||
  mongoose.model(Product.name, ProductSchema);

// Seed categories
const categories = [
  {
    name: 'Electronics',
    slug: 'electronics',
    isActive: true,
  },
  {
    name: 'Clothing',
    slug: 'clothing',
    isActive: true,
  },
  {
    name: 'Books',
    slug: 'books',
    isActive: true,
  },
];


// Seed products
const products = [
  {
    name: 'Laptop',
    sku: 'ELEC001',
    price: 50000,
    stock: 10,
    categorySlug: 'electronics',
    description: 'High performance laptop',
  },
  {
    name: 'Smartphone',
    sku: 'ELEC002',
    price: 25000,
    stock: 15,
    categorySlug: 'electronics',
    description: 'Android smartphone',
  },
  {
    name: 'Headphones',
    sku: 'ELEC003',
    price: 2000,
    stock: 30,
    categorySlug: 'electronics',
    description: 'Wireless headphones',
  },
  {
    name: 'Keyboard',
    sku: 'ELEC004',
    price: 1500,
    stock: 20,
    categorySlug: 'electronics',
    description: 'Mechanical keyboard',
  },
  {
    name: 'T-Shirt',
    sku: 'CLTH001',
    price: 500,
    stock: 50,
    categorySlug: 'clothing',
    description: 'Cotton T-shirt',
  },
  {
    name: 'Jeans',
    sku: 'CLTH002',
    price: 1500,
    stock: 25,
    categorySlug: 'clothing',
    description: 'Denim jeans',
  },
  {
    name: 'Jacket',
    sku: 'CLTH003',
    price: 3000,
    stock: 12,
    categorySlug: 'clothing',
    description: 'Casual jacket',
  },
  {
    name: 'Java Programming',
    sku: 'BOOK001',
    price: 700,
    stock: 20,
    categorySlug: 'books',
    description: 'Learn Java programming',
  },
  {
    name: 'Python Basics',
    sku: 'BOOK002',
    price: 600,
    stock: 18,
    categorySlug: 'books',
    description: 'Beginner Python book',
  },
  {
    name: 'Data Structures',
    sku: 'BOOK003',
    price: 800,
    stock: 15,
    categorySlug: 'books',
    description: 'Data structures and algorithms',
  },
];


async function seed() {
  try {
    await mongoose.connect(MONGODB_URI!);

    console.log('MongoDB connected');

    // Ensure unique indexes are ready
    await CategoryModel.init();
    await ProductModel.init();

    // 1. Seed categories
    for (const category of categories) {
      await CategoryModel.updateOne(
        { slug: category.slug },
        {
          $set: {
            name: category.name,
            isActive: category.isActive,
          },
        },
        { upsert: true },
      );
    }

    console.log('3 categories seeded');

    // 2. Seed products
    for (const product of products) {
      const category = await CategoryModel.findOne({
        slug: product.categorySlug,
      }).select('_id');

      if (!category) {
        throw new Error(
          `Category not found: ${product.categorySlug}`,
        );
      }

      await ProductModel.updateOne(
        { sku: product.sku },
        {
          $set: {
            name: product.name,
            price: product.price,
            stock: product.stock,
            categoryId: category._id,
            description: product.description,
          },
          $setOnInsert: {
            isArchived: false,
          },
        },
        { upsert: true },
      );
    }

    console.log('10 products seeded');
    console.log('Seeding completed successfully!');
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();