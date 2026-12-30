import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {Addresses, AddressSchems } from './schemas/create-address.schema.js';
import { AddressesController } from './addresses.controller.js';
import { AddressesService } from './addresses.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Addresses.name,
        schema: AddressSchems,
      },
    ]),
  ],
  controllers: [AddressesController],
  providers: [AddressesService],
})
export class AddressesModule {}