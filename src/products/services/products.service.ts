import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProductEntity } from '../entities/product.entity';
import { ProductsResponseDto } from '../dtos/products-response.dto';
import { Product } from '../models/product.model';
import { CreateProductDto } from '../dtos/create-products.dto';
import { UpdateProductsDto } from '../dtos/update-products.dto';
import { PartialUpdateProductsDto } from '../dtos/partial-update-products.dto';
import { NotFoundException } from 'src/exceptions/domain/not-found.exception';
import { ConflictException } from 'src/exceptions/domain/conflict.exception';


@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  /**
   * Obtener todos los productos (enfoque funcional)
   */
  async findAll(): Promise<ProductsResponseDto[]> {
    return (await this.productRepository.find())
      .map(Product.fromEntity)
      .map(product => product.toResponseDto());
  }

  /**
   * Obtener un producto por ID
   */
  async findOne(id: number): Promise<ProductsResponseDto> {
    const entity = await this.productRepository.findOne({ where: { id } });

    if (!entity) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return Product.fromEntity(entity).toResponseDto();
  }

  /**
   * Crear producto
   
   */
  async create(dto: CreateProductDto): Promise<ProductsResponseDto> {
  const exists = await this.productRepository.findOne({
    where: { name: dto.name },
  });

  if (exists) {
    throw new ConflictException(
      `Product with name "${dto.name}" already exists`,
    );
  }

  const product = Product.fromDto(dto);
  const entity = product.toEntity();
  const saved = await this.productRepository.save(entity);

  return Product.fromEntity(saved).toResponseDto();
}

  /**
   * Actualizar producto completo (PUT)
   */
 
async partialUpdate(
  id: number,
  dto: PartialUpdateProductsDto,
): Promise<ProductsResponseDto> {
  const entity = await this.productRepository.findOne({ where: { id } });

  if (!entity) {
    throw new NotFoundException(`Product with ID ${id} not found`);
  }

  const updatedEntity = Product.fromEntity(entity)
    .partialUpdate(dto)
    .toEntity();

  await this.productRepository.save(updatedEntity);

  const freshEntity = await this.productRepository.findOne({ where: { id } });

  return Product.fromEntity(freshEntity!).toResponseDto();
}

  /**
   * Actualización parcial (PATCH)
   */
 async update(
  id: number,
  dto: UpdateProductsDto,
): Promise<ProductsResponseDto> {
  const entity = await this.productRepository.findOne({ where: { id } });

  if (!entity) {
    throw new NotFoundException(`Product with ID ${id} not found`);
  }

  const updatedEntity = Product.fromEntity(entity)
    .update(dto)
    .toEntity();

  await this.productRepository.save(updatedEntity);

  const freshEntity = await this.productRepository.findOne({ where: { id } });

  return Product.fromEntity(freshEntity!).toResponseDto();
}

  /**
   * Eliminar producto
   */
  async delete(id: number): Promise<{ message: string }> {
  const result = await this.productRepository.delete(id);

  if (result.affected === 0) {
    throw new NotFoundException(`Product with ID ${id} not found`);
  }

  return { message: 'Deleted successfully' };
}

}
