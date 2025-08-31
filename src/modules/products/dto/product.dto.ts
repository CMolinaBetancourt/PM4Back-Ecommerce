import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
  IsUUID,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateProductDTO {
  /**
   *@description product´s name
   *@example 'Portable bluetooth spearker'
   */
  @IsString({ message: 'Name must be a string.' })
  @IsNotEmpty({ message: 'Name cannot be empty.' })
  @MinLength(3, { message: 'Name must be at least 3 characters long.' })
  @MaxLength(50, { message: 'Name cannot exceed 50 characters.' })
  name: string;

  /**
   *@description product´s description
   *@example 'The best portable speaker'
   */
  @IsString({ message: 'Description must be a string.' })
  @IsNotEmpty({ message: 'Description cannot be empty.' })
  @MinLength(10, {
    message: 'Description must be at least 10 characters long.',
  })
  description: string;

  /**
   *@description product´s price
   *@example 200
   */
  @IsNumber({}, { message: 'Price must be a valid number.' })
  @IsPositive({ message: 'Price must be a positive number.' })
  price: number;

  /**
   *@description product´s stock
   *@example 2000
   */
  @IsNumber({}, { message: 'Stock must be a valid number.' })
  @Min(0, { message: 'Stock cannot be negative.' })
  stock: number;

  /**
   *@description product´s picture
   *@example
   */
  @IsOptional()
  @IsUrl({}, { message: 'Image URL must be a valid URL.' })
  imgUrl?: string;
}
