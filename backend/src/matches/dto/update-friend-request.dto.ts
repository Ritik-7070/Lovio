import { IsEnum } from 'class-validator';
import { RequestStatus } from '../entities/friend-request.entity';

export class UpdateFriendRequestDto {
  @IsEnum(RequestStatus)
  status: RequestStatus;
}