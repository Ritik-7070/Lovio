import { IsEmail, IsString, MinLength, IsOptional, IsDateString, IsEnum, IsArray } from 'class-validator';
import { Gender, PersonalityTrait } from '../entities/user.entity';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsArray()
  @IsEnum(PersonalityTrait, { each: true })
  personalityTraits?: PersonalityTrait[];
}