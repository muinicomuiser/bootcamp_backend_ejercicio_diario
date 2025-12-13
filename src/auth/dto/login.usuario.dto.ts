import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class LoginUsuarioDTO {
  @ApiProperty({ example: 'nico' })
  @IsString()
  username: string;
  @ApiProperty({ example: 'nico123' })
  @IsString()
  password: string;
}
