import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  Validate,
} from 'class-validator';
import { MatchPassword } from 'src/helpers/matchPassword';

export class CreateUserDTO {
  /**
   *@description user´s email
   *@example maria.garcia@example.es
   */
  @IsEmail({}, { message: 'Email must be valid.' })
  @IsNotEmpty({ message: 'Email cannot be empty.' })
  email: string;

  /**
   *@description user´s name
   *@example 'María García'
   */
  @IsString({ message: 'Name must be a string.' })
  @IsNotEmpty({ message: 'Name cannot be empty.' })
  @MinLength(3, { message: 'Name must be at least 3 characters long.' })
  @MaxLength(80, { message: 'Name cannot exceed 80 characters.' })
  name: string;

  /**
   *@description user´s password
   *@example MariaPass2025!
   */
  @IsString({ message: 'Password must be a string.' })
  @IsNotEmpty({ message: 'Password cannot be empty.' })
  @MinLength(8, { message: 'Password must be at least 8 characters long.' })
  @MaxLength(15, { message: 'Password cannot exceed 15 characters.' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/, {
    message:
      'The password must contain at least one lowercase letter, one uppercase letter, one number, and one special character. !@#$%^&* .',
  })
  password: string;

  /**
   *@description user´s password
   *@example MariaPass2025!
   */
  @Validate(MatchPassword, ['password'])
  confirmPassword: string;

  /**
   *@description user´s address
   *@example 'Calle Gran Vía 10'
   */

  @IsString({ message: 'Address must be a string.' })
  @IsNotEmpty({ message: 'Address cannot be empty.' })
  @MinLength(3, { message: 'Address must be at least 3 characters long.' })
  @MaxLength(80, { message: 'Address cannot exceed 80 characters.' })
  address: string;

  /**
   *@description user´s phone number
   *@example 34600112233
   */

  @IsNotEmpty({ message: 'Phone number cannot be empty.' })
  @IsNumber({}, { message: 'Phone must be a valid number.' })
  phone: number;

  /**
   *@description user´s country
   *@example España
   */
  @IsString({ message: 'Country must be a string.' })
  @IsNotEmpty({ message: 'Country cannot be empty.' })
  @MinLength(5, { message: 'Country must be at least 5 characters long.' })
  @MaxLength(20, { message: 'Country cannot exceed 20 characters.' })
  country: string;

  /**
   *@description user´s city
   *@example Madrid
   */
  @IsString({ message: 'City must be a string.' })
  @IsNotEmpty({ message: 'City cannot be empty.' })
  @MinLength(5, { message: 'City must be at least 5 characters long.' })
  @MaxLength(20, { message: 'City cannot exceed 20 characters.' })
  city: string;

  /**
   *@description user´s role
   *@example
   */
  @IsEmpty({ message: 'isAdmin should be empty' })
  isAdmin?: boolean;

  /**
   *@description user´s status
   *@example
   */
  @IsEmpty({ message: 'isActive should be empty' })
  isActive?: boolean;
}

export class ResponseUserDTO {
  id: string;
  name: string;
  email: string;
}
