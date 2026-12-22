import { Injectable } from '@nestjs/common';
import { Product } from './products.interface.js';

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


    getProductByID(id: number): Product | undefined {
        return this.products.find(product => product.id === id);

    }


    addProduct(productData: Omit<Product, 'id'>): Product {
        const newProduct: Product = {
            id: this.products.length + 1,
            ...productData
        };
        this.products.push(newProduct);

        return newProduct;
    }

    updateProduct(id: number, updateData: Partial<Product>): Product | undefined {
        const product = this.products.find(product => product.id === id);

        if (!product) {
            return undefined;
        }

        Object.assign(product, updateData);

        return product;
    }



    deleteProduct(id: number): Product | undefined {
        const index = this.products.findIndex(
            product => product.id === id
        );

        if (index === -1) {
            return undefined;
        }

        const deletedProduct = this.products.splice(index, 1);

        return deletedProduct[0];
    }

}

