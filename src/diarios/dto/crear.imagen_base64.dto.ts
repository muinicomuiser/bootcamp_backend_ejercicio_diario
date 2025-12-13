import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CrearImagenBase64DTO {
  @ApiProperty()
  @IsString()
  nombreArchivo: string;

  @ApiProperty()
  @IsString()
  contenidoBase64: string;
}
