import { Injectable } from '@nestjs/common';
import { CrearEntradaDTO } from './dto/crear.entrada.dto';
import { JWTPayload } from 'src/auth/interface/jwt_payload.interface';

@Injectable()
export class DiariosService {
  async crearEntrada(
    crearEntradaDTO: CrearEntradaDTO,
    usuarioPayload: JWTPayload,
  ) {
    const userName = usuarioPayload.user;
    const userId = usuarioPayload.sub;
    const contenido = crearEntradaDTO.contenido;
  }
}
