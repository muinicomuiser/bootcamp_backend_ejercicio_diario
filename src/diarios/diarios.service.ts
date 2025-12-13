import { Injectable } from '@nestjs/common';
import { CrearEntradaDTO } from './dto/crear.entrada.dto';
import { JWTPayload } from 'src/auth/interface/jwt_payload.interface';
import * as Crypto from 'crypto';
import { promises as fsPromises } from 'fs';
import { CrearImagenBase64DTO } from './dto/crear.imagen_base64.dto';
import { CrearImagenBinarioDTO } from './dto/crear.imagen_binario.dto';

@Injectable()
export class DiariosService {
  private rutaFisicos: string = './archivos';
  private passwordCifrado: string;
  private iv: Buffer<ArrayBuffer>;
  private modo = 'AES-256-CBC';
  constructor() {
    this.passwordCifrado = 'jijihuhugygyftftdrdrsesepokijuhy'; // Clave secreta de cifrado con 32 caracteres

    // Opciones para definir el iv:
    // this.iv = Crypto.randomBytes(16);
    // this.iv = Buffer.from('2LwHvIUFTUQWMB+xa6fQYQ==', 'base64');
    this.iv = Buffer.from([
      216, 188, 7, 188, 133, 5, 77, 68, 22, 48, 31, 177, 107, 167, 208, 97,
    ]);
  }

  /** Agrega una entrada nueva de diario para el usuario. La encripta y la guarda en un archivo */
  async crearEntrada(
    crearEntradaDTO: CrearEntradaDTO,
    usuarioPayload: JWTPayload,
  ) {
    const userName = usuarioPayload.user;
    const contenido = crearEntradaDTO.contenido;

    // Crear elemento cifrador
    let cipher = Crypto.createCipheriv(
      this.modo,
      Buffer.from(this.passwordCifrado),
      this.iv,
    );

    // Cifrar contenido
    const textoEncriptadoBytes = Buffer.concat([
      cipher.update(contenido),
      cipher.final(),
    ]);

    // Crear directorio para guardar archivo
    await fsPromises.mkdir(`${this.rutaFisicos}/${userName}`, {
      recursive: true,
    });

    // Guardar archivo encriptado
    await fsPromises.writeFile(
      `${this.rutaFisicos}/${userName}/${Date.now()}.txt`,
      textoEncriptadoBytes,
    );
  }

  /** Método para desencriptar contenido guardado */
  private desencriptar(encriptado: Buffer<ArrayBuffer>) {
    let decipher = Crypto.createDecipheriv(
      this.modo,
      Buffer.from(this.passwordCifrado),
      this.iv,
    );
    let decrypted = Buffer.concat([
      decipher.update(encriptado),
      decipher.final(),
    ]);
    console.log('Contenido desencriptado: ' + decrypted);
  }

  /** Procesa el contenido recibido en base64 y guarda el archivo */
  async agregarImagenBase64(crearImagenBase64DTO: CrearImagenBase64DTO) {

    // Extracción de la parte útil del contenido base64
    const contenidoBase64 = crearImagenBase64DTO.contenidoBase64;
    const contenidoUtil: string = contenidoBase64.split(',')[1];

    // Bytes a partir del contenido en base64
    const buffer = Buffer.from(contenidoUtil, 'base64');
    
    // Crear directorio para guardar archivo
    // Se usa "recursive" para crear toda la jerarquía de directorios si no existen
    await fsPromises.mkdir(`${this.rutaFisicos}/imagenes`, {
      recursive: true,
    });
    
    // Escribir el archivo en el directorio creado
    await fsPromises.writeFile(
      `${this.rutaFisicos}/imagenes/${crearImagenBase64DTO.nombreArchivo}.jpg`,
      buffer,
    );
  }

  /** Guardar un binario recibido */
  async agregarImagenBinario(
    crearImagenBinarioDTO: CrearImagenBinarioDTO,
    file: Express.Multer.File,
  ) {
    const nombreArchivo = crearImagenBinarioDTO.nombreArchivo;
    
    // Extraer el conjunto de bytes que vienen dentro del archivo
    const buffer = file.buffer;

    // Crear directorio para guardar archivo
    await fsPromises.mkdir(`${this.rutaFisicos}/imagenes`, {
      recursive: true,
    });

    // Escribir el archivo en el directorio creado
    await fsPromises.writeFile(
      `${this.rutaFisicos}/imagenes/${nombreArchivo}.jpg`,
      buffer,
    );
  }
}
