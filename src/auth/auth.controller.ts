import {
  Controller,
  Post,
  Body,
  Req,
  Get,
  Res,
} from '@nestjs/common';

import type { Request } from 'express';
import type { Response as ExpressResponse } from 'express';

import { AuthService } from './auth.service.js';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';

import { UseGuards } from '@nestjs/common';
import { ThrottlerGuard, Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) { }

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @UseGuards(ThrottlerGuard)
  @Throttle({
    default: { limit: 5, ttl: 6000 }
  })
  login(
    @Body() loginDto: LoginDto,
    @Req() req: Request,
  ) {
    return this.authService.login(loginDto, req);
  }

  @Get('me')
  me(@Req() req: Request) {
    return this.authService.me(req);
  }

  @Post('logout')
  logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: ExpressResponse,
  ) {
    return this.authService.logout(req, res);
  }
}