import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as Crypto from 'crypto';
import * as dotenv from 'dotenv';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { UsuariosService } from 'src/usuarios/usuarios.service';
import { GetAccessTokenDTO } from './dto/get.access_token.dto';
import { RegistrarUsuarioDTO } from './dto/registrar.usuario.dto';
import { JWTPayload } from './interface/jwt_payload.interface';
dotenv.config({});

@Injectable()
export class AuthService {
  private modo_hash: string = process.env.MODO_HASH ?? 'md5';

  constructor(
    private readonly usuariosService: UsuariosService,
    private jwtService: JwtService,
  ) {}

  // Registro de usuario
  async registrar(registrarUsuarioDTO: RegistrarUsuarioDTO) {
    // Creación del hash para la contraseña
    const password_hash = this.generarPasswordHash(
      registrarUsuarioDTO.password,
    );

    // Inserción del usuario nuevo
    const usuarioRegistrado = this.usuariosService.insertarUsuario(
      registrarUsuarioDTO,
      password_hash,
    );

    // El contenido que tendrá el JWT
    const jwtPayload: JWTPayload = {
      rol: usuarioRegistrado.rol,
      sub: usuarioRegistrado.id,
      user: usuarioRegistrado.username,
    };

    // Creación del JWT para responder al registro de usuario
    const respuestaLogin: GetAccessTokenDTO = new GetAccessTokenDTO();
    respuestaLogin.access_token = await this.jwtService.signAsync(jwtPayload);
    return respuestaLogin;
  }

  // Login
  async login(usuario: Usuario) {
    // El login solo se encarga de componer el Payload del JWT y retornar el token
    const jwtPayload: JWTPayload = {
      rol: usuario.rol,
      sub: usuario.id,
      user: usuario.username,
    };

    const respuestaLogin: GetAccessTokenDTO = new GetAccessTokenDTO();
    respuestaLogin.access_token = await this.jwtService.signAsync(jwtPayload);
    return respuestaLogin;
  }

  // Método auxiliar para generar el hash de un string
  generarPasswordHash(password: string) {
    return Crypto.createHash(this.modo_hash).update(password).digest('hex');
  }
}
