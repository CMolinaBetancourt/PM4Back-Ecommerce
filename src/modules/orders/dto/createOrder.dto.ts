import { ApiProperty } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, IsNotEmpty, IsUUID } from 'class-validator';
import { Products } from 'src/modules/products/entity/product.entity';

export class CreateOrderDTO {
  @IsNotEmpty({ message: 'User ID cannot be empty.' })
  @IsUUID('all', { message: 'The ID must be a valid UUID.' })
  userId: string;

  @ApiProperty({
    example: [{ id: '551039b9-ff5d-4a34-a2c4-ca570bf5346b' }],
    description: 'productId',
  })
  @IsArray({ message: 'Products must be an array.' })
  @ArrayNotEmpty({ message: 'Products array cannot be empty.' })
  products: Partial<Products>[];
}
