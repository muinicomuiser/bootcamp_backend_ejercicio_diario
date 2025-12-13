import { ConflictException, Injectable, PipeTransform } from '@nestjs/common';
import { UsuariosService } from 'src/usuarios/usuarios.service';
import { RegistrarUsuarioDTO } from '../dto/registrar.usuario.dto';

/** Pipe para comprobar si el nombre de usuario que se intenta registrar ya existe */
@Injectable()
export class ValidarRegistrarUsuarioPipe implements PipeTransform {
  constructor(private readonly usuariosService: UsuariosService) {}
  transform(registrarUsuarioDTO: RegistrarUsuarioDTO) {
    // Búsqueda de usuario según nombre
    const usuarioExiste = this.usuariosService.obtenerPorUsername(
      registrarUsuarioDTO.username,
    );

    // Si existe se lanza un error de conflicto (código 409)
    if (usuarioExiste)
      throw new ConflictException('El nombre de usuario ya está registrado');

    // Se retorna el dto para continuar con el flujo de registro
    return registrarUsuarioDTO;
  }
}
