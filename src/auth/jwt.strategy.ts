/* eslint-disable prettier/prettier */
// auth/jwt.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET, // Or use ConfigService
    });
  }

  async validate(payload: any) {
    // req.user will be set to this
    return {
      userId: payload.user,
      email: payload.email,
      role: payload.role,
    };
  }
}
