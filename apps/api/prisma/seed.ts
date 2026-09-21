/**
 * Prisma seed script — creates sample courses, lessons, and achievements.
 * Run with: npx ts-node prisma/seed.ts
 */
import { PrismaClient, Difficulty } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding…');

  // Achievements
  await prisma.achievement.createMany({
    data: [
      { key: 'first_lesson', title: 'First Step', description: 'Complete your first lesson', icon: '🎯', xpBonus: 10 },
      { key: 'ten_lessons', title: 'Getting Serious', description: 'Complete 10 lessons', icon: '🔥', xpBonus: 50 },
      { key: 'fifty_lessons', title: 'C++ Veteran', description: 'Complete 50 lessons', icon: '🏆', xpBonus: 200 },
    ],
    skipDuplicates: true,
  });

  // Beginner course
  const beginner = await prisma.course.upsert({
    where: { slug: 'cpp-beginner' },
    create: {
      title: 'C++ for Beginners',
      description: 'Learn the fundamentals of C++ from scratch. No prior experience needed.',
      slug: 'cpp-beginner',
      difficulty: Difficulty.BEGINNER,
      durationMinutes: 240,
      published: true,
      order: 1,
    },
    update: {},
  });

  // Sample lessons
  const lessons = [
    {
      title: 'Hello, World!',
      slug: 'hello-world',
      content: '<h2>Your First C++ Program</h2><p>Every C++ program starts with a <code>main()</code> function. The <code>cout</code> object lets you print text to the console.</p>',
      codeExample: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!" << std::endl;\n    return 0;\n}',
      difficulty: Difficulty.BEGINNER,
      durationMinutes: 10,
      order: 1,
      xpReward: 50,
    },
    {
      title: 'Variables & Data Types',
      slug: 'variables-and-types',
      content: '<h2>Storing Data</h2><p>C++ is statically typed. You must declare the type of every variable before using it.</p>',
      codeExample: '#include <iostream>\n\nint main() {\n    int age = 25;\n    double pi = 3.14159;\n    std::string name = "Alice";\n    bool isLearning = true;\n\n    std::cout << name << " is " << age << " years old.\\n";\n    return 0;\n}',
      difficulty: Difficulty.BEGINNER,
      durationMinutes: 15,
      order: 2,
      xpReward: 50,
    },
    {
      title: 'Control Flow',
      slug: 'control-flow',
      content: '<h2>Making Decisions</h2><p>Use <code>if/else</code>, <code>for</code>, and <code>while</code> to control program execution.</p>',
      codeExample: '#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i % 2 == 0)\n            std::cout << i << " is even\\n";\n        else\n            std::cout << i << " is odd\\n";\n    }\n    return 0;\n}',
      difficulty: Difficulty.BEGINNER,
      durationMinutes: 20,
      order: 3,
      xpReward: 75,
    },
  ];

  for (const l of lessons) {
    await prisma.lesson.upsert({
      where: { courseId_slug: { courseId: beginner.id, slug: l.slug } },
      create: { ...l, courseId: beginner.id, published: true },
      update: {},
    });
  }

  console.log('✅ Seed complete');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
