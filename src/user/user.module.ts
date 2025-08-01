/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { Role } from 'src/roles/entities/role.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Movie } from 'src/movie/entities/movie.entity';


@Module({
  imports:[TypeOrmModule.forFeature([Role, User, Movie])],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
