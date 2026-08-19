import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('POST /dev/sum', () => {
  let controller: AppController;

  beforeEach(() => {
    controller = new AppController(new AppService());
  });

  it('sums all received numbers and adds 1', () => {
    expect(controller.sumNumbers([2, 5, 8])).toBe(16);
  });
});
