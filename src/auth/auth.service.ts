import { BadRequestException, Injectable } from '@nestjs/common';
import { RegistrarUsuarioDTO } from './dto/registrar.usuario.dto';
import { UsuariosService } from 'src/usuarios/usuarios.service';
import * as Crypto from 'crypto';
import * as dotenv from 'dotenv';
import { JWTPayload } from './interface/jwt_payload.interface';
import { JwtService } from '@nestjs/jwt';
dotenv.config({});

@Injectable()
export class AuthService {
  private modo_hash: string = process.env.MODO_HASH ?? 'md5';

  constructor(
    private readonly usuariosService: UsuariosService,
    private jwtService: JwtService,
  ) {}

  async registrar(registrarUsuarioDTO: RegistrarUsuarioDTO) {
    const usuario = this.usuariosService.obtenerPorUsername(
      registrarUsuarioDTO.username,
    );
    if (usuario) throw new BadRequestException('Nombre de usuario ya existe');
    const password_hash = Crypto.createHash(this.modo_hash)
      .update(registrarUsuarioDTO.password)
      .digest('hex');

    const usuarioRegistrado = this.usuariosService.insertarUsuario(
      registrarUsuarioDTO,
      password_hash,
    );

    const jwtPayload: JWTPayload = {
      rol: usuarioRegistrado.rol,
      sub: usuarioRegistrado.id,
      user: usuarioRegistrado.username,
    };

    return {
      access_token: await this.jwtService.signAsync(jwtPayload),
    };
  }
}
