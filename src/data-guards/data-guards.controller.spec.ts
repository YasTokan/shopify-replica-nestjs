import { Test, TestingModule } from '@nestjs/testing';
import { DataGuardsController } from './data-guards.controller';

describe('DataGuardsController', () => {
  let controller: DataGuardsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DataGuardsController],
    }).compile();

    controller = module.get<DataGuardsController>(DataGuardsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
