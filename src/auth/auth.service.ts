
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';

import { hash, verify } from '@node-rs/argon2';

import type { Request } from 'express';
import type { Response as ExpressResponse } from 'express';

import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  // REGISTER
  async register(registerDto: RegisterDto) {
    const email = registerDto.email.trim().toLowerCase();

    const existingUser = await this.usersService.findByEmail(email);

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await hash(registerDto.password);

    const user = await this.usersService.createUser(
      email,
      registerDto.name,
      passwordHash,
    );

    const { passwordHash: removedHash, ...safeUser } = user.toObject();

    return safeUser;
  }

  // LOGIN
  async login(loginDto: LoginDto, req: Request) {
    const email = loginDto.email.trim().toLowerCase();

    const user = await this.usersService.findByEmail(email);

    if (!user || !(await verify(user.passwordHash, loginDto.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Regenerate session ID
    await new Promise<void>((resolve, reject) => {
      req.session.regenerate((err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // Store user information in session
    req.session.userId = user._id.toString();
    req.session.role = user.role;

    // Save session
    await new Promise<void>((resolve, reject) => {
      req.session.save((err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    const { passwordHash: removedHash, ...safeUser } = user.toObject();

    return safeUser;
  }

  // GET CURRENT USER
  async me(req: Request) {
    const userId = req.session.userId;

    if (!userId) {
      throw new UnauthorizedException('Not logged in');
    }

    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new UnauthorizedException('Not logged in');
    }

    const { passwordHash: removedHash, ...safeUser } = user.toObject();

    return safeUser;
  }

  // LOGOUT
  async logout(req: Request, res: ExpressResponse) {
    await new Promise<void>((resolve, reject) => {
      req.session.destroy((err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    res.clearCookie('connect.sid', {
      path: '/',
    });

    return {
      message: 'Logged out successfully',
    };
  }
}
