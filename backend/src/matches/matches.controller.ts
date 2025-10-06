import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { MatchesService } from './matches.service';
import { CreateFriendRequestDto } from './dto/create-friend-request.dto';
import { UpdateFriendRequestDto } from './dto/update-friend-request.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('matches')
@UseGuards(JwtAuthGuard)
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Post('friend-request')
  createFriendRequest(
    @CurrentUser() user: any,
    @Body() createFriendRequestDto: CreateFriendRequestDto,
  ) {
    return this.matchesService.createFriendRequest(user.id, createFriendRequestDto);
  }

  @Get('friend-requests/sent')
  findAllSentRequests(@CurrentUser() user: any) {
    return this.matchesService.findAllSent(user.id);
  }

  @Get('friend-requests/received')
  findAllReceivedRequests(@CurrentUser() user: any) {
    return this.matchesService.findAllReceived(user.id);
  }

  @Get('friend-requests/:id')
  findOneFriendRequest(@Param('id') id: string) {
    return this.matchesService.findOne(+id);
  }

  @Patch('friend-requests/:id')
  updateFriendRequest(
    @CurrentUser() user: any,
    @Param('id') id: string,
    @Body() updateFriendRequestDto: UpdateFriendRequestDto,
  ) {
    return this.matchesService.update(user.id, +id, updateFriendRequestDto);
  }

  @Delete('friend-requests/:id')
  removeFriendRequest(
    @CurrentUser() user: any,
    @Param('id') id: string,
  ) {
    return this.matchesService.remove(user.id, +id);
  }

  @Get('potential')
  getPotentialMatches(@CurrentUser() user: any) {
    return this.matchesService.getMatches(user.id);
  }

  @Get('friends')
  getFriends(@CurrentUser() user: any) {
    return this.matchesService.getFriends(user.id);
  }
}