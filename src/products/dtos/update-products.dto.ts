import { 
  IsNotEmpty, 
  MinLength, 
  IsNumber, 
  Min, 
  IsOptional, 
  IsString 
} from 'class-validator';

export class UpdateProductsDto {

  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  name: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsNumber()
  @Min(0, { message: 'El precio no puede ser negativo' })
  price: number;

  @IsNumber()
  @Min(0, { message: 'El stock no puede ser negativo' })
  stock: number;
}
