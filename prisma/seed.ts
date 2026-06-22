import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { allProducts } from "./products-data";

const prisma = new PrismaClient();

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.product.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash("Admin@123", 12);
  const customerPassword = await bcrypt.hash("Customer@123", 12);

  await prisma.user.create({
    data: {
      email: "admin@callistus.com",
      password: adminPassword,
      name: "Calisstus Admin",
      role: Role.ADMIN,
      phone: "+1 555 0100",
      address: "1 Luxury Avenue",
      city: "Milan",
      country: "Italy",
      postalCode: "20121",
    },
  });

  await prisma.user.create({
    data: {
      email: "customer@callistus.com",
      password: customerPassword,
      name: "John Calisstus",
      role: Role.CUSTOMER,
      phone: "+1 555 0200",
      address: "42 Fashion Street",
      city: "New York",
      country: "USA",
      postalCode: "10001",
    },
  });

  for (const product of allProducts) {
    await prisma.product.create({ data: product });
  }

  console.log(`Database seeded with ${allProducts.length} products!`);
  console.log("Admin: admin@callistus.com / Admin@123");
  console.log("Customer: customer@callistus.com / Customer@123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
