import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { DiariosModule } from './diarios/diarios.module';
import { ServeStaticModule } from '@nestjs/serve-static';

@Module({
  imports: [
    UsuariosModule,
    AuthModule,
    DiariosModule,
    ServeStaticModule.forRoot({
      rootPath: './archivos', // Mi archivo: ./archivos/nico/imagen.jpg
      serveRoot: '/imagenes', // Ruta pública de mi archivo: /imagenes/nico/imagen.jpg
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
