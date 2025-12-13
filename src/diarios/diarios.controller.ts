import {
  Body,
  Controller,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { CrearEntradaDTO } from './dto/crear.entrada.dto';
import { DiariosService } from './diarios.service';
import { AutenticacionGuard } from 'src/security/guard/autenticacion.guard';
import { RolesPermitidos } from 'src/security/decorator/roles.decorator';
import { Roles } from 'src/enum/roles.enum';
import { AutorizacionGuard } from 'src/security/guard/autorizacion.guard';
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CrearImagenBase64DTO } from './dto/crear.imagen_base64.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { CrearImagenBinarioDTO } from './dto/crear.imagen_binario.dto';

@ApiBearerAuth('Bearer')
@Controller('diarios')
export class DiariosController {
  constructor(private readonly diariosService: DiariosService) {}

  // Crear entrada de diario
  // El contenido se encripta y se guarda en un archivo txt
  // Aplica Guard de autenticación y autorización. Solo permite el ingreso al rol "usuario"
  @RolesPermitidos(Roles.USUARIO)
  @UseGuards(AutenticacionGuard, AutorizacionGuard)
  @Post('entrada')
  async crearEntrada(@Body() crearEntradaDTO: CrearEntradaDTO, @Req() request) {
    return await this.diariosService.crearEntrada(
      crearEntradaDTO,
      request.usuario_payload,
    );
  }

  // Agregar una imagen enviada codificada en base64
  @ApiOperation({summary: 'Agrega una imagen en directorio del usuario con base64'})
  @ApiResponse({status: 201, description: 'Imagen agregada'})
  @ApiResponse({status: 400, description: 'Cuerpo de la solicitud mal formadl'})
  @Post('imagen/base64')
  async agregarImagenBase64(
    @Body() crearImagenBase64DTO: CrearImagenBase64DTO,
  ) {
    return await this.diariosService.agregarImagenBase64(crearImagenBase64DTO);
  }
  
  // Agregar una imagen enviada en formato binario
  @ApiOperation({summary: 'Agrega una imagen en directorio del usuario con binario'})
  @ApiResponse({status: 201, description: 'Imagen agregada'})
  @ApiResponse({status: 400, description: 'Cuerpo de la solicitud mal formadl'})
  @ApiConsumes('multipart/form-data') // Para poder construir el DTO en Swagger con un formulario
  @UseInterceptors(FileInterceptor('archivo')) // El nombre debe coincidir con el campo donde viene el binario
  @Post('imagen/binario')
  async agregarImagenBinario(
    @Body() crearImagenBinarioDTO: CrearImagenBinarioDTO,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return await this.diariosService.agregarImagenBinario(
      crearImagenBinarioDTO,
      file,
    );
  }
}
