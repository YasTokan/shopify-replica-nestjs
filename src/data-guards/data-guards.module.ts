import { Module } from '@nestjs/common';
import { DataGuardsController } from './data-guards.controller';
import { DataGuardsService } from './data-guards.service';


@Module({
  controllers: [DataGuardsController],
  providers: [DataGuardsService]
})
export class DataGuardsModule { }
