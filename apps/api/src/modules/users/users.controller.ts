import { Controller, Post, Get, Patch, Body, Param, Req, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Controller('v1/users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles('superadmin', 'admin')
  @HttpCode(HttpStatus.CREATED)
  async createUser(@Body() dto: CreateUserDto) {
    return this.usersService.createUser(dto);
  }

  @Get(':id')
  @Roles('superadmin', 'admin', 'supervisor', 'agent')
  async getUserById(@Param('id') id: string, @Req() req: any) {
    return this.usersService.getUserById(id, req.user.workspaceId);
  }

  @Patch(':id')
  @Roles('superadmin', 'admin')
  async updateUser(@Param('id') id: string, @Req() req: any, @Body() dto: UpdateUserDto) {
    return this.usersService.updateUser(id, req.user.workspaceId, dto);
  }
}
