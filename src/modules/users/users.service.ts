import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './entity/user.entity';
import { Repository, UpdateValuesMissingError } from 'typeorm';
import { Orders } from '../orders/entity/order.entity';
import { CreateUserDTO } from './dto/user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    @InjectRepository(Orders)
    private readonly ordersRepository: Repository<Orders>,
  ) {}

  async getUsersService(page: number, limit: number): Promise<Users[]> {
    let users = await this.usersRepository.find();
    const start = (page - 1) * limit;
    const end = start + limit;
    return (users = users.slice(start, end));
  }

  async getUserByIdService(id: string): Promise<Users> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: { order: true },
    });
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  async getFirstUserService() {
    const user = await this.usersRepository.find({
      order: { id: 'ASC' },
      take: 1,
    });

    if (!user.length) {
      throw new NotFoundException(`No user found`);
    }
    return user[0];
  }

  async updateUserService(
    id: string,
    userData: Partial<CreateUserDTO>,
  ): Promise<{ id: string }> {
    const existingUser = await this.usersRepository.findOne({
      where: { id },
    });
    if (!existingUser) {
      throw new NotFoundException(`Usuario con id ${id} no fue encontrado`);
    }
    await this.usersRepository.update(id, userData);
    return { id };
  }

  async inactiveUserService(
    id: string,
  ): Promise<{ id: string; message: string }> {
    const userToInactivate = await this.usersRepository.findOne({
      where: { id, isActive: true },
      relations: { order: true },
    });

    if (!userToInactivate) {
      throw new NotFoundException(
        `Usuario con id ${id} no fue encontrado o ya está inactivo`,
      );
    }
    await this.usersRepository.update(id, { isActive: false });

    return { id, message: ` Usuario con ${id} ha sido inactivado` };
  }

  async updateRoleService(id: string, isAdmin: boolean) {
    const user = await this.usersRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User with ${id} not found`);
    }
    const updateUserRole = await this.usersRepository.update(id, { isAdmin });
    return updateUserRole;
  }
}
