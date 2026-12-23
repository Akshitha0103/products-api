import { Injectable, NotFoundException,ConflictException } from '@nestjs/common';
import { Product } from './products.interface.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-products.dto.js';

@Injectable()
export class ProductsService {
    private products: Product[] = [
        {
            id: 1,
            name: 'Laptop',
            price: 55000,
            stock: 10,
            category: 'Electronics',
            description: 'Gaming laptop'
        },
        {
            id: 2,
            name: 'Phone',
            price: 30000,
            stock: 10,
            category: 'Electronics',
            description: 'Android SmartPhone'
        },
        {
            id: 3,
            name: 'Chair',
            price: 3000,
            stock: 20,
            category: 'Furniture',
            description: 'Office chair'
        },
        {
            id: 4,
            name: 'Notebook',
            price: 100,
            stock: 50,
            category: 'Stationery',
            description: 'College notebook'
        }
    ];
    getAllProducts(category?: string): Product[] {
        if (category) {
            return this.products.filter(
                product => product.category.toLowerCase() === category.toLowerCase()
            );
        }
        return this.products;
    }


    getProductByID(id: number): Product {
        const product = this.products.find(product => product.id === id);

        if (!product) {
            throw new NotFoundException(`product ${id} is not found`);
        }
        return product;

    }


    addProduct(productData: CreateProductDto): Product {
        const existing= this.products.find (
            p => p.name.toLowerCase() === productData.name.toLowerCase(),
        );
        if (existing) {
            throw new ConflictException('Product already exist');
        }

        const newProduct:Product={
            id: this.products.length +1,
            ...productData,
        };
        this.products.push(newProduct);

        return newProduct;
    }

    updateProduct(id: number, updateData: UpdateProductDto): Product {
        const product = this.products.find(product => product.id === id);

        if (!product) {
            throw new NotFoundException(`Product ${id} not found`);
        }

        Object.assign(product, updateData);

        return product;
    }



    deleteProduct(id: number): Product{
        const index = this.products.findIndex(p => p.id === id);

        if (index === -1) {
            throw new NotFoundException(`Product ${id} not found`);
        }

        return this.products.splice(index,1)[0];
    }

}

