import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateFriendRequestDto {
  @IsNumber()
  receiverId: number;

  @IsOptional()
  @IsString()
  message?: string;
}