import { Injectable, NotFoundException } from '@nestjs/common';
import { Usuario } from './entities/usuario.entity';
import { RegistrarUsuarioDTO } from 'src/auth/dto/registrar.usuario.dto';
import { UsuariosMapper } from './mapper/usuarios.mapper';

@Injectable()
export class UsuariosService {
  private usuarios: Usuario[] = [];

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
