import { PickType } from '@nestjs/swagger';
import { CreateUserDTO } from 'src/modules/users/dto/user.dto';

export class LoginUserDTO extends PickType(CreateUserDTO, [
  'email',
  'password',
]) {}
