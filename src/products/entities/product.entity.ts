import { BaseEntity } from 'src/core/entities/base.entity';
import { Entity, Column } from 'typeorm';

@Entity('products')
export class ProductEntity extends BaseEntity {

  @Column({ type: 'varchar', length: 200, nullable: false })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;

  @Column({ type: 'int', nullable: false })
  stock: number;
}
