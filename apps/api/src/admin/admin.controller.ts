import {
  Controller, Get, Delete, Patch, Param, Body, UseGuards,
} from '@nestjs/common';
import { IsEnum } from 'class-validator';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { AdminService } from './admin.service';
import { ok } from '../common/response.helper';

class UpdateRoleDto {
  @IsEnum(Role) role!: Role;
}

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private admin: AdminService) {}

  /** GET /api/admin/stats */
  @Get('stats')
  async stats() {
    return ok(await this.admin.getStats());
  }

  /** GET /api/admin/users */
  @Get('users')
  async users() {
    return ok(await this.admin.getUsers());
  }

  /** DELETE /api/admin/users/:id */
  @Delete('users/:id')
  async deleteUser(@Param('id') id: string) {
    await this.admin.deleteUser(id);
    return ok({ deleted: true });
  }

  /** PATCH /api/admin/users/:id/role */
  @Patch('users/:id/role')
  async updateRole(@Param('id') id: string, @Body() dto: UpdateRoleDto) {
    await this.admin.updateRole(id, dto.role);
    return ok({ updated: true });
  }
}
