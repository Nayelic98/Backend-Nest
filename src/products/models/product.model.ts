import { CreateProductDto } from '../dtos/create-products.dto';
import { PartialUpdateProductsDto } from '../dtos/partial-update-products.dto';
import { ProductsResponseDto } from '../dtos/products-response.dto';
import { UpdateProductsDto } from '../dtos/update-products.dto';
import { ProductEntity } from '../entities/product.entity';


export class Product {
  constructor(
    public id: number,
    public name: string,
    public description: string,
    public price: number,
    public stock: number,
    public createdAt: Date,
  ) {}

  // ================= FACTORY METHODS =================

  static fromDto(dto: CreateProductDto): Product {
    return new Product(
      0,
      dto.name,
      dto.description ?? '',
      dto.price,
      dto.stock,
      new Date(),
    );
  }

  static fromEntity(entity: ProductEntity): Product {
    return new Product(
      entity.id,
      entity.name,
      entity.description,
      Number(entity.price),
      entity.stock,
      entity.createdAt, // 🔥 AQUÍ ESTABA EL PROBLEMA
    );
  }

  // ================= CONVERSION METHODS =================

  toEntity(): ProductEntity {
    const entity = new ProductEntity();

    if (this.id > 0) {
      entity.id = this.id;
    }

    entity.name = this.name;
    entity.description = this.description;
    entity.price = this.price;
    entity.stock = this.stock;

    return entity;
  }

  toResponseDto(): ProductsResponseDto {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      price: this.price,
      stock: this.stock,
      createdAt: this.createdAt.toISOString(), // ✔️ ya no es undefined
    };
  }

  // ================= UPDATE METHODS =================

  update(dto: UpdateProductsDto): Product {
    this.name = dto.name;
    this.price = dto.price;
    this.stock = dto.stock;
    return this;
  }

  partialUpdate(dto: PartialUpdateProductsDto): Product {
    if (dto.name !== undefined) this.name = dto.name;
    if (dto.description !== undefined) this.description = dto.description ?? '';
    if (dto.price !== undefined) this.price = dto.price;
    if (dto.stock !== undefined) this.stock = dto.stock;
    return this;
  }
}