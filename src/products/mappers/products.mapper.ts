import { Product } from "../entities/products.entity";

export class ProductsMapper {

  static toEntity(id: number, dto: any): Product {
    return new Product(
      id,
      dto.name,
      dto.price,
      dto.stock
    );
  }

  static toResponse(entity: Product) {
    return {
      id: entity.id,
      name: entity.name,
      price: entity.price,
      stock: entity.stock,
    };
  }
}
