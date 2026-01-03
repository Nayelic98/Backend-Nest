import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../entities/users.entity';
import { Repository } from 'typeorm';
import { UserResponsiveDto } from '../dtos/user-responsive.dto';
import { User } from '../models/user.model';
import { CreateUserDto } from '../dtos/create-user.dto';
import { UpdateUserDto } from '../dtos/update-user.dto';
import { PartialUpdateUserDto } from '../dtos/partial-update-user.dto';
import { NotFoundException } from 'src/exceptions/domain/not-found.exception';
import { Injectable } from '@nestjs/common';
import { BadRequestException } from 'src/exceptions/domain/bad-request.exception';
@Injectable()
export class UsersService {
    constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}
    /**
   * Obtener todos los usuarios (enfoque funcional)
   */
  async findAll(): Promise<UserResponsiveDto[]> {

    
  return (await this.userRepository.find())
    .map(User.fromEntity)
    .map(user => user.toResponseDto());
}

  /**
   * Obtener un usuario por ID (enfoque funcional con manejo de errores)
   */
  async findOne(id: number): Promise<UserResponsiveDto> {
  const user = await this.userRepository.findOne({ where: { id } });
  
  if (!user) {
    throw new NotFoundException(`Usuario no encontrado con ID: ${id}`);
  }
  
  return User.fromEntity(user).toResponseDto();
}

  /**
   * Crear usuario (flujo funcional)
   */
 /**
 * Crear usuario (flujo funcional + reglas de negocio)
 */
async create(dto: CreateUserDto): Promise<UserResponsiveDto> {

  // ❗ Regla de negocio: email único (NO confiar en el controller)
  const exists = await this.userRepository.exist({
    where: { email: dto.email },
  });

  if (exists) {
    throw new BadRequestException('El email ya está registrado');
  }

  // Flujo funcional: DTO → Domain → Entity → Save → Domain → DTO
  const user = User.fromDto(dto);      // DTO → Domain
  const entity = user.toEntity();      // Domain → Entity
  const saved = await this.userRepository.save(entity);

  return User.fromEntity(saved).toResponseDto();
}


  /**
   * Actualizar usuario completo (PUT)
   */
  async update(id: number, dto: UpdateUserDto): Promise<UserResponsiveDto> {
    const entity = await this.userRepository.findOne({ where: { id } });

    if (!entity) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Flujo funcional con transformaciones
    const updated = User.fromEntity(entity)  // Entity → Domain
      .update(dto)                           // Aplicar cambios
      .toEntity();                           // Domain → Entity

    const saved = await this.userRepository.save(updated);
    
    return User.fromEntity(saved).toResponseDto();
  }

  /**
   * Actualizar parcialmente (PATCH)
   */
  async partialUpdate(id: number, dto: PartialUpdateUserDto): Promise<UserResponsiveDto> {
    const entity = await this.userRepository.findOne({ where: { id } });

    if (!entity) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const updated = User.fromEntity(entity)
      .partialUpdate(dto)
      .toEntity();

    const saved = await this.userRepository.save(updated);
    
    return User.fromEntity(saved).toResponseDto();
  }

  /**
   * Eliminar usuario
   */
  async delete(id: number): Promise<void> {
    const result = await this.userRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
  }
}
