import {
    Controller, Post, Get, Delete, Body, Param, UseGuards
} from '@nestjs/common';

import { AddressesService } from './addresses.service.js';
import { createAddressDto } from './schemas/dtos/create-address.dto.js';

import { Authguard } from '../auth/guards/auth.guard.js';
import { users } from '../auth/decorators/current-user.decorator.js';


@Controller('addresses')
@UseGuards(Authguard)
export class AddressesController {
    constructor(
        private readonly addressesService: AddressesService,
    ) { }

    @Post()

    createAddress(
        @users() user: any,
        @Body() dto: createAddressDto,
    ) {
        return this.addressesService.createAddress(user.id, dto);
    }

    @Get()
    getMyAddresses(@users() user: any) {
        return this.addressesService.viewAddress(user.id);
    }

    @Delete(':id')
    deleteMyAddress(
        @users() user: any,
        @Param('id') addressId: string,
    ) {
        return this.addressesService.removeAddress(
            user.id,
            addressId,
        );
    }
}