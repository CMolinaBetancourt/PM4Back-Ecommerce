// import { Injectable, NotFoundException } from '@nestjs/common';
// import { CreateUserDTO } from './dto/user.dto';

// export interface Iuser {
//   id: number;
//   email: string;
//   name: string;
//   password: string;
//   address: string;
//   phone: string;
//   country?: string;
//   city?: string;
// }

// @Injectable()
// export class UsersRepository {
//   private users: Iuser[] = [
//     {
//       id: 1,
//       email: 'kenji.tanaka@example.com',
//       name: 'Kenji Tanaka',
//       password: 'tanakaPwd!Japan',
//       address: 'Shibuya Crossing 1',
//       phone: '+819012345678',
//       country: 'Japón',
//       city: 'Tokio',
//     },
//     {
//       id: 2,
//       email: 'sofia.hernandez@example.com',
//       name: 'Sofía Hernández',
//       password: 'Sofi@2024MX',
//       address: 'Av. Reforma 101',
//       phone: '+525512345678',
//       country: 'México',
//       city: 'Ciudad de México',
//     },
//     {
//       id: 3,
//       email: 'li.wei@example.cn',
//       name: 'Li Wei',
//       password: 'LiWei#Pass88',
//       address: 'No. 8, Zhongguancun St',
//       phone: '+8613800138000',
//       country: 'China',
//       city: 'Beijing',
//     },
//     {
//       id: 4,
//       email: 'emily.smith@example.co.uk',
//       name: 'Emily Smith',
//       password: 'EmilyPassUK!2025',
//       address: '221B Baker Street',
//       phone: '+447911123456',
//       country: 'Reino Unido',
//       city: 'Londres',
//     },
//     {
//       id: 5,
//       email: 'amir.farouk@example.eg',
//       name: 'Amir Farouk',
//       password: 'Farouk#Cairo2023',
//       address: 'Tahrir Square 12',
//       phone: '+201112345678',
//       country: 'Egipto',
//       city: 'El Cairo',
//     },
//     {
//       id: 6,
//       email: 'lucas.martin@example.com.ar',
//       name: 'Lucas Martín',
//       password: 'LucasArg2025*',
//       address: 'Calle Florida 155',
//       phone: '+5491134567890',
//       country: 'Argentina',
//       city: 'Buenos Aires',
//     },
//   ];
//   identificador: number = 7;

//   getUsers(): Omit<Iuser, 'password'>[] {
//     return this.users;
//   }

//   getUserById(id: number): Omit<Iuser, 'password'> | undefined {
//     const user = this.users.find((user) => user.id === id);
//     if (!user) {
//       throw new NotFoundException(`Usuario con ID ${id} no encontrado.`);
//     }
//     // const { password, ...userWithoutPassword } = user;
//     // return userWithoutPassword;
//     return user;
//   }

//   createUser(userData: CreateUserDTO): Iuser {
//     const newUser: Iuser = {
//       id: this.identificador++,
//       ...userData,
//     };
//     this.users.push(newUser);
//     return newUser;
//   }

//   updateUser(id: number, userData: Partial<Iuser>): Iuser {
//     const userIndex = this.users.findIndex((user) => user.id === id);

//     if (userIndex === -1) {
//       throw new NotFoundException(
//         `Usuario con ID ${id} no encontrado para actualizar.`,
//       );
//     }

//     this.users[userIndex] = {
//       ...this.users[userIndex],
//       ...userData,
//     };

//     return this.users[userIndex];
//   }

//   deleteUser(id: number): Iuser {
//     const userIndex = this.users.findIndex((user) => user.id === id);

//     if (userIndex === -1) {
//       throw new NotFoundException(
//         `Usuario con ID ${id} no encontrado para eliminar.`,
//       );
//     }

//     const deletedUser = this.users[userIndex];
//     this.users.splice(userIndex, 1);
//     return deletedUser;
//   }
// }
