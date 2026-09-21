import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '@prisma/client';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const [totalUsers, totalCourses, totalLessons, activeToday] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.course.count(),
      this.prisma.lesson.count(),
      this.prisma.user.count({
        where: { lastActiveDate: { gte: new Date(Date.now() - 86_400_000) } },
      }),
    ]);

    const recentSignups = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: { id: true, name: true, email: true, createdAt: true },
    });

    return {
      totalUsers,
      totalCourses,
      totalLessons,
      totalCompilations: 0, // Would track via a CompilationLog model in v2
      activeUsersToday: activeToday,
      recentSignups: recentSignups.map((u) => ({
        ...u,
        createdAt: u.createdAt.toISOString(),
      })),
    };
  }

  async getUsers() {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true, name: true, email: true, role: true, xp: true, createdAt: true, avatar: true,
      },
    });
    return users.map((u) => ({ ...u, createdAt: u.createdAt.toISOString() }));
  }

  async deleteUser(id: string) {
    await this.prisma.user.delete({ where: { id } });
  }

  async updateRole(id: string, role: Role) {
    await this.prisma.user.update({ where: { id }, data: { role } });
  }
}
