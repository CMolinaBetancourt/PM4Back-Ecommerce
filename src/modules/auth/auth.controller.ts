import { Body, Controller, Get, Post, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.services';
import { CreateUserDTO, ResponseUserDTO } from '../users/dto/user.dto';
import { ExcludePasswordInterceptor } from 'src/interceptors/exclude-password.interceptor';
import { LoginUserDTO } from './dto/loginUser.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('auth')
@UseInterceptors(ExcludePasswordInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Registers a new user' })
  @Post('/signup')
  registerUser(
    @Body() user: CreateUserDTO,
  ): Promise<ResponseUserDTO | undefined> {
    return this.authService.registerService(user);
  }

  @ApiOperation({
    summary: 'Authenticates a user and provides an access token',
  })
  @Post('signin')
  signIn(@Body() credentials: LoginUserDTO) {
    return this.authService.signInService(credentials);
  }
}
