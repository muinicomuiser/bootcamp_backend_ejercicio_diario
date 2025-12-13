import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as dontenv from 'dotenv';
import { JWTPayload } from 'src/auth/interface/jwt_payload.interface';
dontenv.config({});

/** Guard para validar el JWT de un usuario */
@Injectable()
export class AutenticacionGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Primero: acceder al request y al header de autenticación: 'authorization'
    const request = context.switchToHttp().getRequest();
    const bearer_token: string | undefined = request.headers['authorization'];
    // Validar que exista el header
    if (!bearer_token) throw new UnauthorizedException();
    const token_util = bearer_token.split(' ')[1];

    try {
      // Validar la parte útil del token
      const payload: JWTPayload = await this.jwtService.verifyAsync(
        token_util,
        {
          secret: process.env.CLAVE_PARA_FIRMAR ?? 'clavesecreta',
        },
      );

      // Guardar el payload del JWT en el request, para ser usado más adelante
      request['usuario_payload'] = payload;
    } catch {
      throw new UnauthorizedException();
    }
    return true;
  }
}

// Los header de autorización suelen tener esta forma: 
// 'authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2wiOiJ1c3VhcmlvIiwic3ViIjoiZjg4N2U0ODgtOWQ0Yy00ZDg0LWEwYTItZjZhZTdhNzMwYzZjIiwidXNlciI6Im5pY28iLCJpYXQiOjE3NjUwMjg2ODEsImV4cCI6MTc2NTA2NDY4MX0.9G5v9Xo9y5zxFJphSSRo-swtQOLiAJZs17pcHYwRv4c'
