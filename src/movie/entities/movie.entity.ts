/* eslint-disable prettier/prettier */
import { User } from 'src/user/entities/user.entity'
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm'

@Entity('movies')
export class Movie {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ type: 'varchar', length: 500 })
  name: string

  @Column({ type: 'enum', enum: ['Favourite', 'Watchlater'], default: 'Favourite' })
  category: 'Favourite' | 'Watchlater'

  @Column({ default: 'active' })
  status: string;

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date

  @ManyToOne(() => User, (user) => user.movies)
  user: User
}