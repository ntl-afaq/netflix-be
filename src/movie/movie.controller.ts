/* eslint-disable prettier/prettier */
// src/movie/movie.controller.ts
import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { MovieService } from './movie.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth-guard';
import { Request } from 'express';

@Controller('movies')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateMovieDto, @Req() req: Request) {
    dto.userId = Number((req as any).user.userId); // Inject userId securely
    return this.movieService.create(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('by-user-category')
  getByUserAndCategory(
    @Query('category') category: 'Favourite' | 'Watchlater',
    @Req() req: Request,
  ) {
    const userId = Number((req as any).user.userId);
    return this.movieService.findByUserAndCategory(userId, category);
  }
}
