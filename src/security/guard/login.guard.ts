import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as dotenv from 'dotenv';
import { Observable } from 'rxjs';
import { AuthService } from 'src/auth/auth.service';
import { LoginUsuarioDTO } from 'src/auth/dto/login.usuario.dto';
import { UsuariosService } from 'src/usuarios/usuarios.service';
dotenv.config({});

/** Guard para validar los intentos de Login. Comprueba que el usuario exista y que las credenciales sean válidas. */
@Injectable()
export class LoginGuard implements CanActivate {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly authService: AuthService,
  ) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // Obtención del request
    const request = context.switchToHttp().getRequest();

    // Obtención del DTO desde dentro del request
    const loginUsuarioDTO = request.body as LoginUsuarioDTO;

    // Comprobación de si el usuario existe
    const usuario = this.usuariosService.obtenerPorUsername(
      loginUsuarioDTO.username,
    );
    // Si no existe, se lanza un error
    if (!usuario) throw new UnauthorizedException('Credenciales no válidas');

    // Creación de hash de la contraseña del Login para comparar
    // Se usa método definido en el service
    const password_hash = this.authService.generarPasswordHash(
      loginUsuarioDTO.password,
    );

    // Comparación de hashes de contraseñas
    // Si no son iguales se lanza un error
    if (password_hash != usuario.password_hash)
      throw new UnauthorizedException('Credenciales no válidas');

    // Se agrega el usuario encontrado dentro del request, para apreovechar que ya se encontró y no volver a buscarlo en el service
    request['usuario'] = usuario;
    return true;
  }
}
