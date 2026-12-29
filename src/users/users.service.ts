import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

import { User, UserDocument } from './schemas/users.schema.js';
import { Model } from 'mongoose';


@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name)
        private userModel: Model<UserDocument>,
    ) { }


    async createUser(
        email: string,
        name: string,
        passwordHash: string,
    ): Promise<UserDocument> {
        const normalizeEmail = email.trim().toLowerCase();

        const User = new this.userModel({
            email: normalizeEmail,
            name: name.trim(),
            passwordHash,
        });

        return User.save();
    }


    async findByEmail(email: string): Promise<UserDocument | null> {
        const NormalizedEmail = email.trim().toLowerCase();

        return this.userModel.findOne({ email: NormalizedEmail }).exec();
    }

    async findById(id: string): Promise<UserDocument | null> {
        return this.userModel.findById(id).exec();
    }
}
