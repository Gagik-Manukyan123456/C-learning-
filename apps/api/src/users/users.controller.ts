import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { UsersService } from './users.service';
import { ok } from '../common/response.helper';
import { User } from '@prisma/client';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  /** GET /api/users/me */
  @Get('me')
  async getMe(@CurrentUser() user: User) {
    return ok(user);
  }

  /** GET /api/users/dashboard — aggregated dashboard stats */
  @Get('dashboard')
  async dashboard(@CurrentUser() user: User) {
    const data = await this.users.getDashboard(user.id);
    return ok(data);
  }
}
