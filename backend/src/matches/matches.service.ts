import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FriendRequest, RequestStatus } from './entities/friend-request.entity';
import { CreateFriendRequestDto } from './dto/create-friend-request.dto';
import { UpdateFriendRequestDto } from './dto/update-friend-request.dto';
import { User, Gender } from '../users/entities/user.entity';
import { ProfilesService } from '../profiles/profiles.service';

@Injectable()
export class MatchesService {
  constructor(
    @InjectRepository(FriendRequest)
    private friendRequestRepository: Repository<FriendRequest>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private profilesService: ProfilesService,
  ) {}

  async createFriendRequest(userId: number, createFriendRequestDto: CreateFriendRequestDto): Promise<FriendRequest> {
    // Check if users exist
    const sender = await this.userRepository.findOne({ where: { id: userId } });
    if (!sender) {
      throw new NotFoundException('Sender not found');
    }

    const receiver = await this.userRepository.findOne({ where: { id: createFriendRequestDto.receiverId } });
    if (!receiver) {
      throw new NotFoundException('Receiver not found');
    }

    // Check if they have compatible genders (if defined)
    if (sender.gender && receiver.gender) {
      // For a dating app, we'll enforce a heterosexual model as per requirements
      // In a real-world app, this would be more flexible
      if (sender.gender === receiver.gender) {
        throw new BadRequestException('Cannot send friend request to the same gender');
      }
    }

    // Check for existing request in either direction
    const existingRequest = await this.friendRequestRepository.findOne({
      where: [
        { senderId: userId, receiverId: createFriendRequestDto.receiverId },
        { senderId: createFriendRequestDto.receiverId, receiverId: userId }
      ]
    });

    if (existingRequest) {
      throw new BadRequestException('A friend request already exists between these users');
    }

    // Create and save the new request
    const friendRequest = this.friendRequestRepository.create({
      senderId: userId,
      receiverId: createFriendRequestDto.receiverId,
      message: createFriendRequestDto.message,
    });

    return this.friendRequestRepository.save(friendRequest);
  }

  async findAllSent(userId: number): Promise<FriendRequest[]> {
    return this.friendRequestRepository.find({
      where: { senderId: userId },
      relations: ['receiver'],
      order: { createdAt: 'DESC' },
    });
  }

  async findAllReceived(userId: number): Promise<FriendRequest[]> {
    return this.friendRequestRepository.find({
      where: { receiverId: userId },
      relations: ['sender'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<FriendRequest> {
    const request = await this.friendRequestRepository.findOne({
      where: { id },
      relations: ['sender', 'receiver'],
    });
    
    if (!request) {
      throw new NotFoundException('Friend request not found');
    }
    
    return request;
  }

  async update(userId: number, id: number, updateFriendRequestDto: UpdateFriendRequestDto): Promise<FriendRequest> {
    const request = await this.findOne(id);
    
    // Ensure the user is the receiver of the request
    if (request.receiverId !== userId) {
      throw new BadRequestException('Only the receiver can update a friend request');
    }
    
    // Update the request status
    await this.friendRequestRepository.update(id, {
      status: updateFriendRequestDto.status,
    });
    
    return this.findOne(id);
  }

  async remove(userId: number, id: number): Promise<void> {
    const request = await this.findOne(id);
    
    // Ensure the user is part of the request
    if (request.senderId !== userId && request.receiverId !== userId) {
      throw new BadRequestException('Only participants can delete a friend request');
    }
    
    await this.friendRequestRepository.delete(id);
  }

  async getMatches(userId: number): Promise<User[]> {
    // Get potential matches from profiles service
    const potentialMatches = await this.profilesService.findMatches(userId);
    
    // Filter out users that already have friend requests
    const existingRequests = await this.friendRequestRepository.find({
      where: [
        { senderId: userId },
        { receiverId: userId }
      ]
    });
    
    const existingUserIds = new Set([
      ...existingRequests.map(req => req.senderId),
      ...existingRequests.map(req => req.receiverId)
    ]);
    
    return potentialMatches.filter(user => !existingUserIds.has(user.id) && user.id !== userId);
  }

  async getFriends(userId: number): Promise<User[]> {
    // Find accepted friend requests where the user is either sender or receiver
    const acceptedRequests = await this.friendRequestRepository.find({
      where: [
        { senderId: userId, status: RequestStatus.ACCEPTED },
        { receiverId: userId, status: RequestStatus.ACCEPTED }
      ],
      relations: ['sender', 'receiver']
    });
    
    // Extract the friend from each request
    return acceptedRequests.map(request => {
      return request.senderId === userId ? request.receiver : request.sender;
    });
  }
}