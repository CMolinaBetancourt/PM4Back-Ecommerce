import { Module } from '@nestjs/common';
import { FilesService } from './files.service';
import { FilesController } from './files.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Products } from '../products/entity/product.entity';
import { cloudinaryConfig } from 'src/config/cloudinary';
import { FilesRepository } from './files.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Products])],
  controllers: [FilesController],
  providers: [FilesService, cloudinaryConfig, FilesRepository],
  exports: [FilesService],
})
export class FilesModule {}
