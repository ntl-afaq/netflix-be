/* eslint-disable prettier/prettier */
// src/movie/dto/create-movie.dto.ts
import { IsEnum, IsOptional, IsString, Length, IsNumber } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @Length(1, 500)
  name: string;

  @IsEnum(['Favourite', 'Watchlater'], {
    message: 'Category must be either Favourite or Watchlater',
  })
  category: 'Favourite' | 'Watchlater';

  @IsOptional()
  @IsString()
  status?: string;

  @IsNumber()
  userId: number;
}
