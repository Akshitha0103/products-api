import { Controller, Get, Post, Query, Param, Body, NotFoundException, Patch, Delete } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { Product } from './products.interface.js';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get()
    getAllProducts(@Query('category') category?: string) {
        return this.productsService.getAllProducts(category);
    }

    @Get(':id')
    getProductByID(@Param('id') id: string) {
        const product = this.productsService.getProductByID(Number(id));

        if (!product) {
            throw new NotFoundException('Product not found');
        }

        return product;
    }

    @Post()
    addProduct(@Body() productData: Omit<Product, 'id'>) {
        return this.productsService.addProduct(productData);
    }


    @Patch(':id')
    updateProduct(
        @Param('id') id: string,
        @Body() updateData: Partial<Product>
    ) {
        const product = this.productsService.updateProduct(Number(id), updateData);

        if (!product) {
            throw new NotFoundException('Product not found');
        }

        return product;
    }

    @Delete(':id')
    deleteProduct(@Param('id') id: string) {
        const product = this.productsService.deleteProduct(Number(id));

        if (!product) {
            throw new NotFoundException('Product not found');
        }

        return {
            message: 'Product deleted successfully',
            product
        };
    }
}

