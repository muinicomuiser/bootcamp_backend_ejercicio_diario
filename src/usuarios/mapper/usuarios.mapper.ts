import { RegistrarUsuarioDTO } from 'src/auth/dto/registrar.usuario.dto';
import { Usuario } from '../entities/usuario.entity';
import { randomUUID } from 'node:crypto';
import { Roles } from 'src/enum/roles.enum';

export class UsuariosMapper {
  static toEntity(dto: RegistrarUsuarioDTO, password_hash: string) {
    const usuario = new Usuario();
    usuario.username = dto.username;
    usuario.active = true;
    usuario.id = randomUUID();
    usuario.password_hash = password_hash;
    usuario.rol = Roles.USUARIO;
    return usuario;
  }
}
