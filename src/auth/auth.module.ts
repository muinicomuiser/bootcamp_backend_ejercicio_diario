import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsuariosModule } from 'src/usuarios/usuarios.module';
import { JwtModule } from '@nestjs/jwt';
import * as dotenv from 'dotenv';
dotenv.config({});

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [
    UsuariosModule,
    JwtModule.register({
      global: true,
      secret: process.env.CLAVE_PARA_FIRMAR ?? 'clavesecreta',
      signOptions: { expiresIn: '10h' },
    }),
  ],
})
export class AuthModule {}
