/* eslint-disable prettier/prettier */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { User } from '../user/entities/user.entity';
import { SignupDto } from './dto/Signup.dto';
import { LoginDto } from './dto/Login.dto';
import { Role } from 'src/roles/entities/role.entity';
import { v4 as uuidv4 } from 'uuid';
import { sendResetPasswordEmail } from 'src/utils/mailer';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';



@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    private jwtService: JwtService,
  ) { }

  async signup(signupDto: SignupDto) {

    const { email, password, name, roleId } = signupDto;

    const existingUser = await this.userRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new UnauthorizedException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let role: Role | undefined;
    if (roleId) {
      role = await this.roleRepository.findOne({ where: { id: roleId, status: 'active' } });
      if (!role) {
        throw new UnauthorizedException('Invalid or inactive role');
      }
    }

    const user = this.userRepository.create({
      email,
      name,
      password: hashedPassword,
      role,
      status: 'active',
    });

    await this.userRepository.save(user);

    return {
      message: 'Signup successful',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: role?.name ?? null,
      },
    };
  }

  async login(loginDto: LoginDto) {

    const { email, password } = loginDto;

    const user = await this.userRepository.findOne({
      where: { email, status: 'active' },
      relations: ['role'], // ✅ Load role relation
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { userId: user.id, email: user.email, role: user.role?.name };
    const token = this.jwtService.sign(payload);

    // ✅ Optionally store the token in the DB
    user.token = token;
    await this.userRepository.save(user);

    return {
      accessToken: token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
          ? {
            id: user.role.id,
            name: user.role.name,
          }
          : null,
      },
    };
  }

  async logout(token: string) {
    const user = await this.userRepository.findOne({
      where: { token },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid token');
    }

    user.token = null;
    await this.userRepository.save(user);

    return { message: 'Logout successful' };
  }


  async forgotPassword({ email }: ForgotPasswordDto) {
    const user = await this.userRepository.findOne({ where: { email, status: 'active' } });
    if (!user) {
      throw new UnauthorizedException('Email not found');
    }

    const token = uuidv4();
    const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    user.resetPasswordToken = token;
    user.resetPasswordExpires = expires;

    await this.userRepository.save(user);
    await sendResetPasswordEmail(email, token);

    return { message: 'Reset password link sent to your email' };
  }

  async resetPassword({ token, newPassword }: ResetPasswordDto) {
    const user = await this.userRepository.findOne({
      where: {
        resetPasswordToken: token,
        resetPasswordExpires: MoreThan(new Date()),
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid or expired token');
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await this.userRepository.save(user);

    return { message: 'Password reset successful' };
  }





}
