import { BadRequestException, Controller, Post, Get, Req, Param } from '@nestjs/common';
import { MortgageService } from './mortgage.service';
import type { CreateMortgageRequest } from './dto/mortgage.dto';

@Controller('mortgage-profiles')
export class MortgageController {
  constructor(private readonly service: MortgageService) { }
    
  @Post() createProfile(@Req() req: CreateMortgageRequest) {
    if (req.matCapitalIncluded && req.matCapitalAmount === null) {
      throw new BadRequestException()
    }
    return this.service.createMortgage(req)
  }

  @Get('/:id') getCalculation(@Param() params: unknown) {
    if (!(typeof params === 'object' && params !== null && 'id' in params && typeof params['id'] ===  'string' && !Number.isNaN(Number(params['id'])))) {
      throw new BadRequestException();
    }
    const id = Number(params.id);
    this.service.getMortgage(id);
  }
}
