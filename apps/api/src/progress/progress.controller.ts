import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { IsString, IsInt, Min } from 'class-validator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ProgressService } from './progress.service';
import { ok } from '../common/response.helper';
import { User } from '@prisma/client';

class CompleteDto {
  @IsString() lessonId!: string;
}

class QuizResultDto {
  @IsString() quizId!: string;
  @IsInt() @Min(0) score!: number;
  @IsInt() @Min(1) total!: number;
}

@UseGuards(JwtAuthGuard)
@Controller('progress')
export class ProgressController {
  constructor(private progress: ProgressService) {}

  /** POST /api/progress/complete */
  @Post('complete')
  async complete(@Body() dto: CompleteDto, @CurrentUser() user: User) {
    const result = await this.progress.completeLesson(user.id, dto.lessonId);
    return ok(result);
  }

  /** POST /api/progress/quiz */
  @Post('quiz')
  async quiz(@Body() dto: QuizResultDto, @CurrentUser() user: User) {
    const result = await this.progress.saveQuizResult(user.id, dto.quizId, dto.score, dto.total);
    return ok(result);
  }
}
