import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export enum PersonalityTrait {
  ADVENTUROUS = 'adventurous',
  CREATIVE = 'creative',
  INTELLECTUAL = 'intellectual',
  ATHLETIC = 'athletic',
  AMBITIOUS = 'ambitious',
  SPIRITUAL = 'spiritual',
  OUTGOING = 'outgoing',
  INTROVERTED = 'introverted',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({
    type: 'enum',
    enum: Gender,
    nullable: true,
  })
  gender: Gender;

  @Column({ nullable: true })
  dateOfBirth: Date;

  @Column({ nullable: true })
  bio: string;

  @Column({ nullable: true })
  profileImage: string;

  @Column({
    type: 'simple-array',
    nullable: true,
  })
  personalityTraits: PersonalityTrait[];

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}