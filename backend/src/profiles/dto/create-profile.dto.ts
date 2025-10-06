import { IsEnum, IsOptional, IsArray, IsNumber, Min, Max } from 'class-validator';
import { PersonalityTrait, Gender } from '../../users/entities/user.entity';

export class CreateProfileDto {
  @IsOptional()
  @IsEnum(Gender)
  preferredGender?: Gender;

  @IsOptional()
  @IsArray()
  @IsEnum(PersonalityTrait, { each: true })
  preferredTraits?: PersonalityTrait[];

  @IsOptional()
  @IsNumber()
  @Min(18)
  ageRangeMin?: number;

  @IsOptional()
  @IsNumber()
  @Max(100)
  ageRangeMax?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  locationRadius?: number;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;
}