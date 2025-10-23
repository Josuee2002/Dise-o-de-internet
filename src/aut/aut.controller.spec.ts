import { Test, TestingModule } from '@nestjs/testing';
import { AutController } from './aut.controller';
import { AuthService } from 'src/auth/auth.service';
import { Controller } from '@nestjs/common';

@Controller('Auth', () => {
  let controller: AutController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AutController],
    }).compile();

    controller = module.get<AutController>(AutController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
