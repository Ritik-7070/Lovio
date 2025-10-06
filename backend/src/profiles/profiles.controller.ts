import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('profiles')
@UseGuards(JwtAuthGuard)
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Post()
  create(
    @CurrentUser() user: any,
    @Body() createProfileDto: CreateProfileDto,
  ) {
    return this.profilesService.create(user.id, createProfileDto);
  }

  @Get()
  findAll() {
    return this.profilesService.findAll();
  }

  @Get('me')
  findMyProfile(@CurrentUser() user: any) {
    return this.profilesService.findByUserId(user.id);
  }

  @Get('matches')
  findMatches(@CurrentUser() user: any) {
    return this.profilesService.findMatches(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.profilesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: any,
    @Param('id') id: string, 
    @Body() updateProfileDto: UpdateProfileDto
  ) {
    // In a real application, add authorization checks here
    return this.profilesService.update(+id, updateProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profilesService.remove(+id);
  }
}