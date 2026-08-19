import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getDouble(number: number): number {
    return number * 2;
  }

  sumNumbers(numbers: number[]): number {
    return numbers.reduce((sum, number) => sum + number, 0) + 1;
  }
}
