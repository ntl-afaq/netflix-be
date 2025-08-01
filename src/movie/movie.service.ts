/* eslint-disable prettier/prettier */
// src/movie/movie.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './entities/movie.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class MovieService {
  constructor(
    @InjectRepository(Movie)
    private readonly movieRepository: Repository<Movie>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: CreateMovieDto): Promise<Movie> {
    const user = await this.userRepository.findOne({ where: { id: dto.userId } });
    if (!user) throw new NotFoundException('User not found');

    const movie = this.movieRepository.create({
      name: dto.name,
      category: dto.category,
      status: dto.status || 'active',
      user,
    });

    return this.movieRepository.save(movie);
  }

  async findByUserAndCategory(userId: number, category: 'Favourite' | 'Watchlater'): Promise<Movie[]> {
    return this.movieRepository.find({
      where: {
        user: { id: userId },
        category,
      },
      relations: ['user'],
    });
  }
}
