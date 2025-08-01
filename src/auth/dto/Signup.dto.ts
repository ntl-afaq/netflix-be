/* eslint-disable prettier/prettier */
import { IsEmail, IsNotEmpty, IsString, IsOptional, IsInt } from 'class-validator';
import { Transform } from 'class-transformer';

export class SignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  password: string;

  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsOptional()
  @IsInt({ message: 'Role ID must be an integer' })
  @Transform(({ value }) => value === undefined ? 1 : parseInt(value, 10))
  roleId?: number = 1; // Optional, can assign default if not provided
}