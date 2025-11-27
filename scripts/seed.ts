import { drizzle } from "drizzle-orm/mysql2";
import { categories, products } from "../drizzle/schema";

async function seed() {
  const db = drizzle(process.env.DATABASE_URL!);

  console.log("Seeding database...");

  const categoryData = [
    { name: "Electronics", slug: "electronics", description: "Latest gadgets and electronics" },
    { name: "Clothing", slug: "clothing", description: "Fashion and apparel" },
    { name: "Home & Garden", slug: "home-garden", description: "Home improvement and garden supplies" },
    { name: "Sports", slug: "sports", description: "Sports equipment and gear" },
  ];

  console.log("Creating categories...");
  for (const cat of categoryData) {
    await db.insert(categories).values(cat);
  }

  const cats = await db.select().from(categories);
  const electronicsId = cats.find(c => c.slug === "electronics")?.id;
  const clothingId = cats.find(c => c.slug === "clothing")?.id;
  const homeId = cats.find(c => c.slug === "home-garden")?.id;
  const sportsId = cats.find(c => c.slug === "sports")?.id;

  const productData = [
    {
      name: "Wireless Headphones",
      slug: "wireless-headphones",
      description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
      price: 19999,
      categoryId: electronicsId,
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
      stock: 50,
      featured: true,
    },
    {
      name: "Smart Watch",
      slug: "smart-watch",
      description: "Fitness tracking smartwatch with heart rate monitor and GPS",
      price: 29999,
      categoryId: electronicsId,
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
      stock: 30,
      featured: true,
    },
    {
      name: "Cotton T-Shirt",
      slug: "cotton-t-shirt",
      description: "Comfortable 100% cotton t-shirt in various colors",
      price: 2499,
      categoryId: clothingId,
      imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
      stock: 100,
      featured: false,
    },
    {
      name: "Running Shoes",
      slug: "running-shoes",
      description: "Lightweight running shoes with superior cushioning",
      price: 8999,
      categoryId: sportsId,
      imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
      stock: 45,
      featured: true,
    },
    {
      name: "Yoga Mat",
      slug: "yoga-mat",
      description: "Non-slip yoga mat with carrying strap",
      price: 3499,
      categoryId: sportsId,
      imageUrl: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
      stock: 75,
      featured: false,
    },
    {
      name: "Coffee Maker",
      slug: "coffee-maker",
      description: "Programmable coffee maker with thermal carafe",
      price: 7999,
      categoryId: homeId,
      imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
      stock: 25,
      featured: true,
    },
    {
      name: "Desk Lamp",
      slug: "desk-lamp",
      description: "LED desk lamp with adjustable brightness",
      price: 4999,
      categoryId: homeId,
      imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
      stock: 60,
      featured: false,
    },
    {
      name: "Backpack",
      slug: "backpack",
      description: "Durable laptop backpack with multiple compartments",
      price: 5999,
      categoryId: clothingId,
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
      stock: 40,
      featured: false,
    },
  ];

  console.log("Creating products...");
  for (const product of productData) {
    await db.insert(products).values(product);
  }

  console.log("Seeding completed successfully!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
