import { Injectable, NotFoundException } from '@nestjs/common';
import { Usuario } from './entities/usuario.entity';
import { RegistrarUsuarioDTO } from 'src/auth/dto/registrar.usuario.dto';
import { UsuariosMapper } from './mapper/usuarios.mapper';
import { Roles } from 'src/enum/roles.enum';

@Injectable()
export class UsuariosService {
  private usuarios: Usuario[] = [
    {
      id: 'df56d8e2-6b30-4560-bc2d-710a0948ed3c',
      username: 'nico',
      password_hash: '4118af4d1a8ac07d93f11ce4f3bf1f58',
      rol: Roles.USUARIO,
      active: true,
    },
  ];

  obtenerPorUsername(username: string) {
    const usuario = this.usuarios.find(
      (usuario) => usuario.username == username,
    );
    return usuario;
  }
  obtenerPorId(id: string) {
    const usuario = this.usuarios.find((usuario) => usuario.id == id);
    if (!usuario) throw new NotFoundException('Usuario no existe');
    return usuario;
  }

  insertarUsuario(
    registrarUsuarioDTO: RegistrarUsuarioDTO,
    password_hash: string,
  ) {
    const usuario = UsuariosMapper.toEntity(registrarUsuarioDTO, password_hash);
    this.usuarios.push(usuario);
    return usuario;
  }
}
