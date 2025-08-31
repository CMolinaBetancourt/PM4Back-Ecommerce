import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Put,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { ExcludePasswordInterceptor } from 'src/interceptors/exclude-password.interceptor';
import { AuthGuard } from '../auth/auth.guard';
import { Users } from './entity/user.entity';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from '../auth/roles.enum';
import { RolesGuard } from '../auth/roles.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ExcludeUserStatusInterceptor } from 'src/interceptors/exclude-userStatus.interceptor';
import { CreateUserDTO } from './dto/user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({ summary: 'Retrieves a list of all users' })
  @ApiBearerAuth()
  @Get()
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  @UseInterceptors(ExcludePasswordInterceptor)
  getUsers(
    @Query('page') page: string,
    @Query('limit') limit: string,
  ): Promise<Users[]> {
    if (page && limit) {
      return this.usersService.getUsersService(+page, +limit);
    }
    return this.usersService.getUsersService(1, 5);
  }

  @ApiOperation({ summary: 'Retrieves a specific user by ID' })
  @ApiBearerAuth()
  @Get(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(ExcludePasswordInterceptor, ExcludeUserStatusInterceptor)
  getUserById(@Param('id', ParseUUIDPipe) id: string): Promise<Users> {
    return this.usersService.getUserByIdService(id);
  }

  @Get(':id/firstUser')
  getFirstUser() {
    return this.usersService.getFirstUserService();
  }

  @ApiOperation({ summary: 'Updates an existing user by ID' })
  @ApiBearerAuth()
  @Put(':id')
  @UseGuards(AuthGuard)
  updateUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() userData: Partial<CreateUserDTO>,
  ): Promise<{ id: string }> {
    return this.usersService.updateUserService(id, userData);
  }

  @ApiOperation({ summary: 'Inactives a user by ID' })
  @ApiBearerAuth()
  @Put(':id/inactive')
  @UseGuards(AuthGuard)
  inactiveUser(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<{ id: string; message: string }> {
    return this.usersService.inactiveUserService(id);
  }

  @Put(':id/admin')
  updateRole(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() { isAdmin }: { isAdmin: boolean },
  ) {
    return this.usersService.updateRoleService(id, isAdmin);
  }
}
