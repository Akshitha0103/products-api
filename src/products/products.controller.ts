import { Controller, Get, Post, Query, Param, Body, Patch, Delete } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { Product } from './products.interface.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-products.dto.js';


@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get()
    getAllProducts(@Query('category') category?: string) {
        return this.productsService.getAllProducts(category);
    }

    @Get(':id')
    getProductByID(@Param('id') id: string) {
        return this.productsService.getProductByID(Number(id));
    }

    @Post()
    addProduct(@Body() productData: CreateProductDto) {
        return this.productsService.addProduct(productData);
    }


    @Patch(':id')
    updateProduct(@Param('id') id: string, @Body() updateData: UpdateProductDto) {
        return this.productsService.updateProduct(Number(id), updateData);
    }

    @Delete(':id')
    deleteProduct(@Param('id') id: string) {
       return this.productsService.deleteProduct(Number(id));

        
    }
}

