import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CrearEntradaDTO {
  @ApiProperty({
    description: 'Contenido del texto de la entrada del diario',
    example: 'Hoy me caí de la cama jajaj',
  })
  @IsString()
  contenido: string;
}
