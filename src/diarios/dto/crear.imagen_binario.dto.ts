import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CrearImagenBinarioDTO {
  @ApiProperty()
  @IsString()
  nombreArchivo: string;

  @ApiProperty({
    type: 'string',
    format: 'binary',
  })
  archivo: Express.Multer.File;
}
