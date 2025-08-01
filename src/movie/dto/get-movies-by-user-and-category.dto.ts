/* eslint-disable prettier/prettier */
import { IsUUID, IsEnum } from 'class-validator'

export class GetMoviesByUserAndCategoryDto {
  @IsUUID()
  userId: string

  @IsEnum(['Favourite', 'Watchlater'], {
    message: 'Category must be either Favourite or Watchlater',
  })
  category: 'Favourite' | 'Watchlater'
}