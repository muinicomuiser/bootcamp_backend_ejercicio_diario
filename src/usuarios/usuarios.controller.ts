import { Controller } from '@nestjs/common';
import { Usuario } from './entities/usuario.entity';

@Controller('usuarios')
export class UsuariosController {
  private usuarios: Usuario[] = [];
}
