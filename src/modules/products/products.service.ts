import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from './entity/product.entity';
import { Repository } from 'typeorm';
import { Categories } from '../categories/entity/categories.entity';
import * as dataProducts from '../../dataProducts.json';
import { CreateProductDTO } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
    @InjectRepository(Categories)
    private readonly categoriesRepository: Repository<Categories>,
  ) {}

  async seederService() {
    const categories: Categories[] = await this.categoriesRepository.find();
    const newProducts: Products[] = dataProducts.map((element) => {
      const category: Categories | undefined = categories.find(
        (category) => element.category === category.name,
      );
      const newProduct = new Products();
      newProduct.name = element.name;
      newProduct.description = element.description;
      newProduct.price = element.price;
      newProduct.stock = element.stock;
      newProduct.category = category!;

      return newProduct;
    });
    await this.productsRepository.upsert(newProducts, ['name']);

    return {
      message: 'Products seeded successfully',
      count: newProducts.length,
      newProducts,
    };
  }

  async getProductsService(page: number, limit: number): Promise<Products[]> {
    let products: Products[] = await this.productsRepository.find();
    const start = (page - 1) * limit;
    const end = start + limit;
    products = products.slice(start, end);
    return products;
  }

  async getProductByIdService(id: string): Promise<Products> {
    const product = await this.productsRepository.findOne({
      where: { id },
      relations: { category: true },
    });
    if (!product) {
      throw new NotFoundException(`Producto con id ${id} no fue encontrado`);
    }
    return product;
  }

  async createProductService(
    productData: CreateProductDTO,
  ): Promise<{ message: string; id: string }> {
    const existingProduct = await this.productsRepository.findOne({
      where: { name: productData.name },
    });
    if (existingProduct) {
      throw new ConflictException(
        `Ya existe un producto con el nombre ${productData.name}`,
      );
    }
    const newProduct = this.productsRepository.create({
      ...productData,
    });
    const createdProduct = await this.productsRepository.save(newProduct);
    return { message: 'Producto creado exitosamente', id: createdProduct.id };
  }

  async updateProductService(
    id: string,
    productData: Partial<Products>,
  ): Promise<Products> {
    const existingProduct = await this.productsRepository.findOne({
      where: { id },
    });

    if (!existingProduct) {
      throw new NotFoundException(`Producto con id ${id} no fue encontrado`);
    }
    await this.productsRepository.update(id, productData);

    const updatedProduct = await this.productsRepository.findOne({
      where: { id },
      relations: { category: true },
    });
    return updatedProduct!;
  }

  async assignCategoryToProductService(
    productId: string,
    categoryId: string,
  ): Promise<{ message: string; updatedProduct: Products }> {
    const product = await this.productsRepository.findOne({
      where: { id: productId },
    });
    if (!product) {
      throw new NotFoundException(
        `Producto con id ${productId} no fue encontrado`,
      );
    }

    const category = await this.categoriesRepository.findOne({
      where: { id: categoryId },
    });
    if (!category) {
      throw new NotFoundException(
        `Categoría con id ${categoryId} no fue encontrada`,
      );
    }
    await this.productsRepository.update(productId, {
      category: { id: categoryId } as Categories,
    });

    const updatedProduct = await this.productsRepository.findOne({
      where: { id: productId },
      relations: { category: true },
    });
    return {
      message: 'Categoría asignada exitosamente al producto',
      updatedProduct: updatedProduct!,
    };
  }
}
