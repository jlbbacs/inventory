import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

// 1. Initialize the connection pool (ensure DATABASE_URL is in your .env)
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

// 2. Pass the adapter as the required argument
const prisma = new PrismaClient({ adapter });

async function main() {
  const demoUserId = "287224a1-f97a-496e-a2c6-dac831617d84";

  console.log("Seeding data...");

  await prisma.product.createMany({
    data: Array.from({ length: 20 }).map((_, i) => ({
      userId: demoUserId,
      name: `Product ${i + 1}`,
      // Prisma Decimal accepts the string from .toFixed(2)
      price: (Math.random() * 90 + 10).toFixed(2), 
      quantity: Math.floor(Math.random() * 20),
      lowStackAt: 5,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 5)),
    })),
  });

  console.log('✅ Seed data created successfully');
  console.log(`Created products for User ID: ${demoUserId}`);
}



main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    // 3. Clean up both the Prisma client and the database pool
    await prisma.$disconnect();
    await pool.end();
  });