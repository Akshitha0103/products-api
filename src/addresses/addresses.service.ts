import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { createAddressDto } from './schemas/dtos/create-address.dto.js';
import { Addresses, AddressDocument } from './schemas/create-address.schema.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Logger } from '@nestjs/common';

@Injectable()
export class AddressesService {
    private readonly logger = new Logger(AddressesService.name);

    constructor(
        @InjectModel(Addresses.name)
        private readonly AddressModel: Model<AddressDocument>,

    ) { }

    async createAddress(userId: string, dto: createAddressDto) {
        try {
            const address = await this.AddressModel.create({
                ...dto,
                userId: new Types.ObjectId(userId),
            });

            return address;
        } catch (error) {
            if ((error as any).name === 'ValidationError') {
                throw new BadRequestException('Invalid Address Data');
            }

            if ((error as any).code === 11000) {
                throw new ConflictException('Address already exixts');
            }
            throw error;
        } finally {
            this.logger.log('Address Creation Completed');
        }
    }
    async viewAddress(userId: string) {
        return this.AddressModel.find({
            userId: new Types.ObjectId(userId),
        });
    }

    async removeAddress(userId: string, addressId: string) {
        const address = await this.AddressModel.findOneAndDelete({
            _id: new Types.ObjectId(addressId),
            userId: new Types.ObjectId(userId),
        });

        if (!address) {
            throw new NotFoundException('Address not found');
        }

        return {
            message: 'Address deleted successfully',
        };
    }
}
