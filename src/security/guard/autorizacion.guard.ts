import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JWTPayload } from 'src/auth/interface/jwt_payload.interface';

@Injectable()
export class AutorizacionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requeridos = this.reflector.getAllAndOverride<string[]>(
      'roles_autorizados',
      [context.getHandler(), context.getClass()],
    );

    if (!requeridos) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const usuarioPayload: JWTPayload = request['usuario_payload'];
    const rolUsuario = usuarioPayload.rol;

    return requeridos.includes(rolUsuario);
  }
}
