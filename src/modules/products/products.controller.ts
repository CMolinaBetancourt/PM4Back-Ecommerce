import {
  Body,
  Controller,
  Delete,
  FileTypeValidator,
  Get,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  //UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Products } from './entity/product.entity';
import { AuthGuard } from '../auth/auth.guard';
import { CreateProductDTO } from './dto/product.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from '../auth/roles.enum';
import { RolesGuard } from '../auth/roles.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @ApiOperation({ summary: 'Seeds the database with example product data' })
  @Get('/seeder')
  seeder() {
    return this.productsService.seederService();
  }

  @ApiOperation({ summary: 'Retrieves a list of all products' })
  @Get()
  getProducts(
    @Query('page') page: string,
    @Query('limit') limit: string,
  ): Promise<Products[]> {
    if (page && limit) {
      return this.productsService.getProductsService(+page, +limit);
    }
    return this.productsService.getProductsService(1, 5);
  }

  @ApiOperation({ summary: 'Retrieves a specific product by ID' })
  @Get(':id')
  getProductById(@Param('id', ParseUUIDPipe) id: string): Promise<Products> {
    return this.productsService.getProductByIdService(id);
  }

  @ApiOperation({ summary: 'Creates a new product' })
  @ApiBearerAuth()
  @Post()
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  createProduct(
    @Body() productData: CreateProductDTO,
  ): Promise<{ message: string; id: string }> {
    return this.productsService.createProductService(productData);
  }

  @ApiOperation({ summary: 'Updates an existing product by ID' })
  @ApiBearerAuth()
  @Put(':id')
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  updateProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() productData: Partial<Products>,
  ): Promise<Products> {
    return this.productsService.updateProductService(id, productData);
  }

  @ApiOperation({ summary: 'Assigns or updates the category of a product' })
  @ApiBearerAuth()
  @Put(':id/category/:categoryId')
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  assignCategoryToProduct(
    @Param('id', ParseUUIDPipe) productId: string,
    @Param('categoryId', ParseUUIDPipe) categoryId: string,
  ): Promise<{ message: string; updatedProduct: Products }> {
    return this.productsService.assignCategoryToProductService(
      productId,
      categoryId,
    );
  }
}
