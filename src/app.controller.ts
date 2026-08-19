import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiBody, ApiParam, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('dev')
@Controller('dev')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('test')
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('double/:number')
  @ApiParam({ name: 'number', type: Number, example: 21 })
  getDouble(@Param('number', ParseIntPipe) number: number): number {
    return this.appService.getDouble(number);
  }

  @Post('sum')
  @ApiBody({
    schema: {
      type: 'array',
      items: { type: 'number' },
      example: [2, 5, 8],
    },
  })
  sumNumbers(@Body() numbers: number[]): number {
    return this.appService.sumNumbers(numbers);
  }
}
