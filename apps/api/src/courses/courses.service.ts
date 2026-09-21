import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId?: string) {
    const courses = await this.prisma.course.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
      include: {
        lessons: { where: { published: true }, select: { id: true } },
      },
    });

    const progressMap = userId
      ? await this.buildProgressMap(userId)
      : {};

    return courses.map(({ lessons, ...c }) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      slug: c.slug,
      difficulty: c.difficulty,
      lessonCount: lessons.length,
      durationMinutes: c.durationMinutes,
      progress: progressMap[c.id] ?? 0,
    }));
  }

  async findOne(slug: string, userId?: string) {
    const course = await this.prisma.course.findUnique({
      where: { slug },
      include: {
        lessons: {
          where: { published: true },
          orderBy: { order: 'asc' },
          select: { id: true, title: true, slug: true, difficulty: true, durationMinutes: true, order: true, xpReward: true },
        },
      },
    });
    if (!course) throw new NotFoundException('Course not found');

    const completedIds = userId
      ? (await this.prisma.lessonProgress.findMany({ where: { userId, lessonId: { in: course.lessons.map((l) => l.id) } }, select: { lessonId: true } }))
          .map((p) => p.lessonId)
      : [];

    return {
      ...course,
      lessons: course.lessons.map((l) => ({
        ...l,
        completed: completedIds.includes(l.id),
      })),
    };
  }

  async getLesson(courseSlug: string, lessonSlug: string, userId?: string) {
    const lesson = await this.prisma.lesson.findFirst({
      where: { slug: lessonSlug, course: { slug: courseSlug }, published: true },
      include: {
        course: { select: { slug: true } },
        quiz: { select: { id: true } },
      },
    });
    if (!lesson) throw new NotFoundException('Lesson not found');

    // Determine prev/next lesson slugs
    const siblings = await this.prisma.lesson.findMany({
      where: { courseId: lesson.courseId, published: true },
      orderBy: { order: 'asc' },
      select: { slug: true, order: true },
    });

    const idx = siblings.findIndex((s) => s.slug === lessonSlug);
    const prevSlug = idx > 0 ? siblings[idx - 1].slug : null;
    const nextSlug = idx < siblings.length - 1 ? siblings[idx + 1].slug : null;

    return {
      ...lesson,
      hasQuiz: !!lesson.quiz,
      prevSlug,
      nextSlug,
    };
  }

  async getQuiz(courseSlug: string, lessonSlug: string) {
    const lesson = await this.prisma.lesson.findFirst({
      where: { slug: lessonSlug, course: { slug: courseSlug } },
      include: {
        quiz: {
          include: {
            questions: { orderBy: { order: 'asc' } },
          },
        },
      },
    });
    if (!lesson?.quiz) throw new NotFoundException('Quiz not found');
    return lesson.quiz;
  }

  // ── Internal helpers ─────────────────────────────────────────────────────

  private async buildProgressMap(userId: string): Promise<Record<string, number>> {
    // For each course, calculate completion %
    const allProgress = await this.prisma.lessonProgress.findMany({
      where: { userId },
      include: { lesson: { select: { courseId: true } } },
    });

    const totalByCourse: Record<string, number> = {};
    const doneByCourse: Record<string, number> = {};

    for (const p of allProgress) {
      const cid = p.lesson.courseId;
      doneByCourse[cid] = (doneByCourse[cid] ?? 0) + 1;
    }

    const courses = await this.prisma.course.findMany({ include: { _count: { select: { lessons: true } } } });
    for (const c of courses) totalByCourse[c.id] = c._count.lessons;

    const map: Record<string, number> = {};
    for (const [cid, done] of Object.entries(doneByCourse)) {
      const total = totalByCourse[cid] ?? 1;
      map[cid] = Math.round((done / total) * 100);
    }
    return map;
  }
}
