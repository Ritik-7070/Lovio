import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { User, Gender } from '../users/entities/user.entity';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(userId: number, createProfileDto: CreateProfileDto): Promise<Profile> {
    const existingProfile = await this.findByUserId(userId);
    if (existingProfile) {
      const updatedProfile = await this.update(existingProfile.id, createProfileDto);
      if (!updatedProfile) {
        throw new Error('Failed to update profile');
      }
      return updatedProfile;
    }
    
    const profile = this.profileRepository.create({
      userId,
      ...createProfileDto,
    });
    
    return this.profileRepository.save(profile);
  }

  async findAll(): Promise<Profile[]> {
    return this.profileRepository.find({ relations: ['user'] });
  }

  async findOne(id: number): Promise<Profile | null> {
    return this.profileRepository.findOne({ 
      where: { id },
      relations: ['user']
    });
  }

  async findByUserId(userId: number): Promise<Profile | null> {
    return this.profileRepository.findOne({ 
      where: { userId },
      relations: ['user']
    });
  }

  async update(id: number, updateProfileDto: UpdateProfileDto): Promise<Profile | null> {
    await this.profileRepository.update(id, updateProfileDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.profileRepository.delete(id);
  }

  async findMatches(userId: number): Promise<User[]> {
    const userProfile = await this.findByUserId(userId);
    if (!userProfile) {
      return [];
    }

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user || !user.gender) {
      return [];
    }

    // Find users with the opposite gender based on user's preferences
    const preferredGender = userProfile.preferredGender || 
      (user.gender === Gender.MALE ? Gender.FEMALE : Gender.MALE);

    let query = this.userRepository
      .createQueryBuilder('user')
      .leftJoin('profiles', 'profile', 'profile.userId = user.id')
      .where('user.id != :userId', { userId })
      .andWhere('user.gender = :preferredGender', { preferredGender });

    // Add personality traits filter if specified
    if (userProfile.preferredTraits && userProfile.preferredTraits.length > 0) {
      // This is a simple filter, in real-world you'd need a more complex algorithm
      query = query.andWhere('user.personalityTraits && :traits', { 
        traits: userProfile.preferredTraits 
      });
    }

    // Add age range filter if specified
    if (userProfile.ageRangeMin) {
      // In a real app, you'd calculate age from dateOfBirth
      query = query.andWhere('user.dateOfBirth <= :minDate', { 
        minDate: new Date(new Date().setFullYear(new Date().getFullYear() - userProfile.ageRangeMin))
      });
    }

    if (userProfile.ageRangeMax) {
      query = query.andWhere('user.dateOfBirth >= :maxDate', { 
        maxDate: new Date(new Date().setFullYear(new Date().getFullYear() - userProfile.ageRangeMax))
      });
    }

    // Location-based matching would require more complex calculations
    // This is just a placeholder for the concept

    return query.getMany();
  }
}