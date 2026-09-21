import { Controller, Get, Param, UseGuards, Req } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ok } from '../common/response.helper';
import type { Request } from 'express';
import type { User } from '@prisma/client';

@Controller('courses')
export class CoursesController {
  constructor(private courses: CoursesService) {}

  /** GET /api/courses — all published courses with user progress */
  @Get()
  async findAll(@Req() req: Request) {
    const userId = (req.user as User | undefined)?.id;
    const data = await this.courses.findAll(userId);
    return ok(data);
  }

  /** GET /api/courses/:slug */
  @Get(':slug')
  async findOne(@Param('slug') slug: string, @Req() req: Request) {
    const userId = (req.user as User | undefined)?.id;
    const data = await this.courses.findOne(slug, userId);
    return ok(data);
  }

  /** GET /api/courses/:slug/lessons/:lessonSlug */
  @Get(':slug/lessons/:lessonSlug')
  async getLesson(
    @Param('slug') slug: string,
    @Param('lessonSlug') lessonSlug: string,
    @Req() req: Request,
  ) {
    const userId = (req.user as User | undefined)?.id;
    const data = await this.courses.getLesson(slug, lessonSlug, userId);
    return ok(data);
  }

  /** GET /api/courses/:slug/lessons/:lessonSlug/quiz */
  @Get(':slug/lessons/:lessonSlug/quiz')
  async getQuiz(
    @Param('slug') slug: string,
    @Param('lessonSlug') lessonSlug: string,
  ) {
    const data = await this.courses.getQuiz(slug, lessonSlug);
    return ok(data);
  }
}
