import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDTO } from './dto/category.dto';
import { Roles } from 'src/decorators/roles.decorator';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Role } from '../auth/roles.enum';
import { Categories } from './entity/categories.entity';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @ApiOperation({ summary: 'Seeds the database with example category data' })
  @Get('seeder')
  seeder() {
    return this.categoriesService.seederService();
  }

  @ApiOperation({ summary: 'Retrieves a list of all categories' })
  @Get()
  getCategories(
    @Query('page') page: string,
    @Query('limit') limit: string,
  ): Promise<Categories[]> {
    if (page && limit) {
      return this.categoriesService.getCategoriesService(+page, +limit);
    }
    return this.categoriesService.getCategoriesService(1, 5);
  }

  @ApiOperation({ summary: 'Retrieves a specific category by ID' })
  @Get(':id')
  getCategoriesById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Categories> {
    return this.categoriesService.getCategoriesByIdService(id);
  }

  @ApiOperation({ summary: 'Creates a new category' })
  @ApiBearerAuth()
  @Post()
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  addCategories(@Body() categoryData: CreateCategoryDTO) {
    return this.categoriesService.addCategoriesService(categoryData);
  }

  @ApiOperation({ summary: 'Updates an existing category by ID' })
  @ApiBearerAuth()
  @Put(':id')
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  updateCategoryById(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() categoryData: CreateCategoryDTO,
  ) {
    return this.categoriesService.updateCategoryByIdService(id, categoryData);
  }
}
