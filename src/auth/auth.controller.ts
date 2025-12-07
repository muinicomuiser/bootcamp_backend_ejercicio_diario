import { Body, Controller, Post } from '@nestjs/common';
import { RegistrarUsuarioDTO } from './dto/registrar.usuario.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('registro')
  async registro(@Body() registrarUsuarioDTO: RegistrarUsuarioDTO) {
    return await this.authService.registrar(registrarUsuarioDTO);
  }
}
