import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create organization
  const organization = await prisma.organization.upsert({
    where: { id: 'default-org' },
    update: {},
    create: {
      id: 'default-org',
      name: 'Demo Organization',
    },
  })

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@tally.com' },
    update: {},
    create: {
      email: 'admin@tally.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
      organizationId: organization.id,
    },
  })

  // Create sample locations
  const warehouse = await prisma.location.create({
    data: {
      name: 'Main Warehouse',
      organizationId: organization.id,
    },
  })

  const room1 = await prisma.location.create({
    data: {
      name: 'Storage Room A',
      parentId: warehouse.id,
      organizationId: organization.id,
    },
  })

  const shelf1 = await prisma.location.create({
    data: {
      name: 'Shelf 1',
      parentId: room1.id,
      organizationId: organization.id,
    },
  })

  // Create sample items
  await prisma.item.createMany({
    data: [
      {
        name: 'Steel Beams',
        category: 'Construction Materials',
        quantity: 150,
        locationId: shelf1.id,
        status: 'OK',
        organizationId: organization.id,
      },
      {
        name: 'Concrete Mix',
        category: 'Construction Materials',
        quantity: 45,
        locationId: room1.id,
        status: 'LOW',
        organizationId: organization.id,
      },
      {
        name: 'Safety Helmets',
        category: 'Safety Equipment',
        quantity: 200,
        locationId: warehouse.id,
        status: 'OK',
        organizationId: organization.id,
      },
    ],
  })

  console.log('Seed data created successfully!')
  console.log('Admin user: admin@tally.com / admin123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
