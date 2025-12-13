import { Module } from '@nestjs/common';
import { DiariosController } from './diarios.controller';
import { DiariosService } from './diarios.service';

@Module({
  controllers: [DiariosController],
  providers: [DiariosService],
})
export class DiariosModule {}
