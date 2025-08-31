import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../users/entity/user.entity';
import { Repository } from 'typeorm';
import { LoginUserDTO } from './dto/loginUser.dto';
import * as bcrypt from 'bcrypt';
import { CreateUserDTO, ResponseUserDTO } from '../users/dto/user.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    private readonly jwtService: JwtService,
  ) {}

  async registerService(user: CreateUserDTO) {
    const { confirmPassword, ...userWithoutPassword } = user;

    const findUser = await this.usersRepository.findOneBy({
      email: user.email,
    });
    if (findUser) {
      throw new BadRequestException(
        `A user with the email ${user.email} already exists.`,
      );
    }
    const hashedPassword = await bcrypt.hash(user.password, 10);

    const createUser = this.usersRepository.create({
      ...userWithoutPassword,
      password: hashedPassword,
    });

    const savedUser = await this.usersRepository.save(createUser);
    const responseUser: ResponseUserDTO = {
      id: savedUser.id,
      name: savedUser.name,
      email: savedUser.email,
    };
    return responseUser;
  }

  async signInService(credentials: LoginUserDTO) {
    const { email, password } = credentials;

    const userFound = await this.usersRepository.findOneBy({ email });

    if (!userFound) {
      throw new BadRequestException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(
      credentials.password,
      userFound.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = {
      id: userFound.id,
      email: userFound.email,
      isAdmin: userFound.isAdmin,
    };

    const token = this.jwtService.sign(payload);

    return {
      token,
      message: `User ${userFound.email} signed in successfully`,
      user: {
        id: userFound.id,
      },
    };
  }
}
