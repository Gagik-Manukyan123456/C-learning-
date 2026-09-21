import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  async completeLesson(userId: string, lessonId: string) {
    const lesson = await this.prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) return { message: 'Lesson not found' };

    // Upsert prevents duplicate completion entries
    await this.prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      create: { userId, lessonId },
      update: { completedAt: new Date() },
    });

    // Award XP
    await this.prisma.user.update({
      where: { id: userId },
      data: { xp: { increment: lesson.xpReward } },
    });

    // Check and award achievements
    await this.checkAchievements(userId);

    return { xpEarned: lesson.xpReward };
  }

  async saveQuizResult(userId: string, quizId: string, score: number, total: number) {
    await this.prisma.quizResult.create({ data: { userId, quizId, score, total } });

    // Bonus XP for passing (>= 70%)
    if (score / total >= 0.7) {
      await this.prisma.user.update({ where: { id: userId }, data: { xp: { increment: 25 } } });
    }

    return { saved: true };
  }

  private async checkAchievements(userId: string) {
    const completedCount = await this.prisma.lessonProgress.count({ where: { userId } });

    const milestones: Record<number, string> = {
      1: 'first_lesson',
      10: 'ten_lessons',
      50: 'fifty_lessons',
    };

    const key = milestones[completedCount];
    if (!key) return;

    const achievement = await this.prisma.achievement.findUnique({ where: { key } });
    if (!achievement) return;

    await this.prisma.userAchievement.upsert({
      where: { userId_achievementId: { userId, achievementId: achievement.id } },
      create: { userId, achievementId: achievement.id },
      update: {},
    });
  }
}
