import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // 1. Создаем базовые категории
  const categories = [
    { name: 'Textbooks & Notes', slug: 'textbooks' },
    { name: 'Electronics & Calculators', slug: 'electronics' },
    { name: 'Lab & Art Supplies', slug: 'supplies' },
    { name: 'Dorm & Living', slug: 'dorm' },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  // 2. Создаем тестового пользователя-студента
  const user = await prisma.user.upsert({
    where: { email: 'student@example.edu' },
    update: {},
    create: {
      email: 'student@example.edu',
      fullName: 'Alex River',
      campusLocation: 'North Campus Dorm A',
      rating: 4.9,
    },
  });

  // Получаем категорию электроники
  const electronics = await prisma.category.findUnique({
    where: { slug: 'electronics' },
  });

  if (electronics) {
    // 3. Создаем тестовый лот (например, графический калькулятор TI-84)
    await prisma.listing.create({
      data: {
        ownerId: user.id,
        categoryId: electronics.id,
        title: 'TI-84 Plus CE Graphing Calculator',
        description: 'Perfect condition with charging cable. Ideal for Calculus and Statistics courses.',
        dailyRateCents: 500, // $5.00/day
        depositCents: 2000,  // $20.00 deposit
        status: 'active',
        images: {
          create: [
            {
              imageUrl: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=800',
              isPrimary: true,
              orderIndex: 0,
            },
          ],
        },
      },
    });
  }

  console.log('✅ Seed finished successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });