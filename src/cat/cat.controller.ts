import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service.js';

@Controller('cat')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Get()
  getHello(): string {
    return this.catService.getHello();
  }

  @Get('greet')
  getDetail(): string {
    return this.catService.introduce();
  }
}
