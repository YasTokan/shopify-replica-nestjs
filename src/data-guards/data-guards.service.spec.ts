import { Test, TestingModule } from '@nestjs/testing';
import { DataGuardsService } from './data-guards.service';

describe('DataGuardsService', () => {
  let service: DataGuardsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DataGuardsService],
    }).compile();

    service = module.get<DataGuardsService>(DataGuardsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
