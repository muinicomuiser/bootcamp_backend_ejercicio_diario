import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LoginGuard } from 'src/security/guard/login.guard';
import { AuthService } from './auth.service';
import { GetAccessTokenDTO } from './dto/get.access_token.dto';
import { LoginUsuarioDTO } from './dto/login.usuario.dto';
import { RegistrarUsuarioDTO } from './dto/registrar.usuario.dto';
import { ValidarRegistrarUsuarioPipe } from './pipes/validar-registrar-usuario.pipe';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Registro de usuario
  @ApiOperation({ summary: 'Registra un usuario nuevo' })
  @ApiResponse({
    status: 201,
    description: 'Usuario registrado',
    type: GetAccessTokenDTO,
  })
  @ApiResponse({ status: 409, description: 'El nombre de usuario ya existe' })
  @ApiResponse({
    status: 400,
    description: 'Cuerpo de la solicitud mal formado',
  })
  @Post('registro')
  async registro(
    @Body(ValidarRegistrarUsuarioPipe) registrarUsuarioDTO: RegistrarUsuarioDTO,
  ) {
    return await this.authService.registrar(registrarUsuarioDTO);
  }

  // Login
  @ApiOperation({ summary: 'Iniciar sesión' })
  @ApiResponse({
    status: 201,
    description: 'Token de sesión',
    type: GetAccessTokenDTO,
  })
  @ApiResponse({ status: 401, description: 'Credenciales no válidas' })
  @ApiResponse({
    status: 400,
    description: 'Cuerpo de la solicitud mal formado',
  })
  @Post('login')
  @UseGuards(LoginGuard)
  async login(@Body() _loginUsuarioDTO: LoginUsuarioDTO, @Req() request) {
    return await this.authService.login(request.usuario);
  }
}
