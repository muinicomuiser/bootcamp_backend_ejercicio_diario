import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JWTPayload } from 'src/auth/interface/jwt_payload.interface';

/** Guard para autorizar el acceso según roles */
@Injectable()
export class AutorizacionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {

    // Obtención de la lista de roles permitidos, definidos en el decorador de roles
    const requeridos = this.reflector.getAllAndOverride<string[]>(
      'roles_autorizados',
      [context.getHandler(), context.getClass()],
    );

    // Si no se definen roles en el decorador, se permite el acceso automáticamente
    if (!requeridos) {
      return true;
    }

    // Obtención del payload de usuario que se obtuvo en el guard de autenticación
    const request = context.switchToHttp().getRequest();
    const usuarioPayload: JWTPayload = request['usuario_payload'];
    const rolUsuario = usuarioPayload.rol;

    // Retorna true si el rol del usuario se encuentra dentro de los permitidos, y false si no
    return requeridos.includes(rolUsuario);
  }
}
