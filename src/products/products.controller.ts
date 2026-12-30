import { Controller, Get, Post, Query, Param, Body, Patch, Delete } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { Product } from './products.interface.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-products.dto.js';
import { QueryProductsDto } from './dto/query-products.dto.js';
import { Authguard } from '../auth/guards/auth.guard.js';
import { Rolesguard } from '../auth/guards/roles.guard.js';
import { UseGuards } from '@nestjs/common';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get()
    getAllProducts(@Query() query: QueryProductsDto) {
        return this.productsService.getAllProducts(query);
    }

    @Get(':id')
    getProductByID(@Param('id') id: string) {
        return this.productsService.getProductByID(id);
    }

    @Post()
    @UseGuards(Authguard, Rolesguard)
    @Roles('ADMIN')
    addProduct(@Body() productData: CreateProductDto) {
        return this.productsService.addProduct(productData);
    }


    @Patch(':id')
    @UseGuards(Authguard, Rolesguard)
    @Roles('ADMIN')
    updateProduct(@Param('id') id: string, @Body() updateData: UpdateProductDto) {
        return this.productsService.updateProduct(id, updateData);
    }

    @Delete(':id')
    @UseGuards(Authguard, Rolesguard)
    @Roles('ADMIN')
    deleteProduct(@Param('id') id: string) {
        return this.productsService.deleteProduct(id);
    }
}

