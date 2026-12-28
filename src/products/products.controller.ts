import { Controller, Get, Post, Query, Param, Body, Patch, Delete } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { Product } from './products.interface.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-products.dto.js';
import { QueryProductsDto } from './dto/query-products.dto.js';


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
    addProduct(@Body() productData: CreateProductDto) {
        return this.productsService.addProduct(productData);
    }


    @Patch(':id')
    updateProduct(@Param('id') id: string, @Body() updateData: UpdateProductDto) {
        return this.productsService.updateProduct(id, updateData);
    }

    @Delete(':id')
    deleteProduct(@Param('id') id: string) {
       return this.productsService.deleteProduct(id);
        
    }
}

