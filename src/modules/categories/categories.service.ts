import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as dataProducts from '../../dataProducts.json';
import { InjectRepository } from '@nestjs/typeorm';
import { Categories } from './entity/categories.entity';
import { Repository } from 'typeorm';
import { CreateCategoryDTO } from './dto/category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Categories)
    private readonly categoriesRepository: Repository<Categories>,
  ) {}

  async seederService() {
    const categoriesNames = new Set(
      dataProducts.map((element) => element.category),
    );
    const categoriesArray = Array.from(categoriesNames);
    const categories = categoriesArray.map((category) => ({ name: category }));

    await this.categoriesRepository.upsert(categories, ['name']);

    return {
      message: 'Categories seeded successfully',
      count: categoriesArray.length,
      categories: categoriesArray,
    };
  }

  async getCategoriesByIdService(id: string): Promise<Categories> {
    const categoryById = await this.categoriesRepository.findOne({
      where: { id },
    });
    if (!categoryById) {
      throw new NotFoundException(`Categoría con ${id} no existe`);
    }
    return categoryById;
  }

  async getCategoriesService(
    page: number,
    limit: number,
  ): Promise<Categories[]> {
    let categories: Categories[] = await this.categoriesRepository.find();
    const start = (page - 1) * limit;
    const end = start + limit;
    categories = categories.slice(start, end);
    return categories;
  }

  async addCategoriesService(categoryData: CreateCategoryDTO) {
    const existingCategory = await this.categoriesRepository.findOne({
      where: { name: categoryData.name },
    });

    if (existingCategory) {
      throw new ConflictException(
        `Category '${categoryData.name}' already exists`,
      );
    }
    const category = this.categoriesRepository.create({
      name: categoryData.name,
    });
    await this.categoriesRepository.save(category);
    return { message: 'Category successfully added', category };
  }

  async updateCategoryByIdService(id: string, categoryData: CreateCategoryDTO) {
    await this.categoriesRepository.update(id, categoryData);
    const updatedCategory = await this.categoriesRepository.findOne({
      where: { id },
    });
    if (!updatedCategory) {
      throw new NotFoundException(`Categoría con id ${id} no existe`);
    }
    await this.categoriesRepository.update(id, categoryData);
    return { message: 'Category successfully updated', updatedCategory };
  }
}
