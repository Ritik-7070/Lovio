import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { User, PersonalityTrait, Gender } from '../../users/entities/user.entity';

@Entity('profiles')
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @OneToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({
    type: 'enum',
    enum: Gender,
    nullable: true,
  })
  preferredGender: Gender;

  @Column({
    type: 'simple-array',
    nullable: true,
  })
  preferredTraits: PersonalityTrait[];

  @Column({ nullable: true })
  ageRangeMin: number;

  @Column({ nullable: true })
  ageRangeMax: number;

  @Column({ nullable: true })
  locationRadius: number; // in km

  @Column({ nullable: true })
  latitude: number;

  @Column({ nullable: true })
  longitude: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}