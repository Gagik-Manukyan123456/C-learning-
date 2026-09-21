import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getDashboard(userId: string) {
    const [user, completedCount, totalLessons, recentProgress, achievements] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: userId } }),
      this.prisma.lessonProgress.count({ where: { userId } }),
      this.prisma.lesson.count({ where: { published: true } }),
      this.prisma.lessonProgress.findMany({
        where: { userId },
        orderBy: { completedAt: 'desc' },
        take: 5,
        include: { lesson: { select: { id: true, title: true } } },
      }),
      this.prisma.userAchievement.findMany({
        where: { userId },
        include: { achievement: true },
        take: 10,
      }),
    ]);

    const overallProgress = totalLessons > 0
      ? Math.round((completedCount / totalLessons) * 100)
      : 0;

    return {
      xp: user?.xp ?? 0,
      streak: user?.streak ?? 0,
      completedLessons: completedCount,
      totalLessons,
      overallProgress,
      recentLessons: recentProgress.map((p) => ({
        id: p.lesson.id,
        title: p.lesson.title,
        completedAt: p.completedAt.toISOString(),
      })),
      achievements: achievements.map((ua) => ({
        id: ua.achievement.id,
        title: ua.achievement.title,
        icon: ua.achievement.icon,
      })),
    };
  }
}
