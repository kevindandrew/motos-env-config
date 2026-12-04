import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private configService: ConfigService) {}

  getInfo() {
    return {
      shop: this.configService.get<string>('SHOP_NAME'),
      currency: this.configService.get<string>('CURRENCY'),
      environment: this.configService.get<string>('NODE_ENV'),
      status: 'ok',
    };
  }
}
