import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { IsString, MaxLength } from 'class-validator';
import { Throttle } from '@nestjs/throttler';
import { CompilerService } from './compiler.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ok } from '../common/response.helper';

class RunDto {
  @IsString()
  @MaxLength(10_000)
  code!: string;

  @IsString()
  language!: string; // reserved for multi-language support
}

@Controller('compiler')
export class CompilerController {
  constructor(private compiler: CompilerService) {}

  /** POST /api/compiler/run — 10 requests per minute per user */
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @UseGuards(JwtAuthGuard)
  @Post('run')
  async run(@Body() dto: RunDto) {
    const result = await this.compiler.run(dto.code);
    return ok(result);
  }
}
