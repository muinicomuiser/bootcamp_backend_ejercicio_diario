import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { CrearEntradaDTO } from './dto/crear.entrada.dto';
import { DiariosService } from './diarios.service';
import { AutenticacionGuard } from 'src/security/guard/autenticacion.guard';
import { RolesPermitidos } from 'src/security/decorator/roles.decorator';
import { Roles } from 'src/enum/roles.enum';
import { AutorizacionGuard } from 'src/security/guard/autorizacion.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth('Bearer')
@Controller('diarios')
export class DiariosController {
  constructor(private readonly diariosService: DiariosService) {}


  // TO DO
  // Endpoint de crear entrada de diario
  // Aplica Guard de autenticación y autorización. Solo permite el ingreso al rol "usuario"
  @RolesPermitidos(Roles.USUARIO)
  @UseGuards(AutenticacionGuard, AutorizacionGuard)
  @Post('entrada')
  async crearEntrada(@Body() crearEntradaDTO: CrearEntradaDTO, @Req() request) {
    return await 'Usuario autenticado y autorizado';
  }
}
