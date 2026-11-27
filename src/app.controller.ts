import { Controller, Delete, Get, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { Param } from '@nestjs/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }

  @Get('weather')
  getWeather() {
    return this.appService.weather()
  }

  @Get('weather/:id')
  getSingleWeather(@Param('id') id: string) {
    return this.appService.singleWeather(Number(id))
  }

  @Delete('weather/:id')
  deleteWeather(@Param('id') id: string) {
    return this.appService.deleteWeather(Number(id))
  }
}

