import { Injectable, NotFoundException,ConflictException } from '@nestjs/common';
// import { Product } from './products.interface.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-products.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema.js';

@Injectable()
export class ProductsService {
    constructor(
        @InjectModel(Product.name)
        private productModel: Model <ProductDocument>,
    ){}
    //CREATE
    async addProduct(createProductDto: CreateProductDto){
        const sku=`PROD-${Date.now()}`;

        return this.productModel.create({
            ...createProductDto,
            sku,    
        });
    }


    //FindAll
    async getAllProducts(){
        // if(category){
        //     return this.productModel.find({category}).exec();
        // }
        return this.productModel.find().exec();
    }


    //FIND BY ID
    async getProductByID(id:string){
        const product=await this.productModel.findById(id).exec();


        if(!product){
            throw new NotFoundException('Product not found');
        }
        return product;
    }

    //findByIdAndUpdate
    async updateProduct(id:string, updateProductDto:UpdateProductDto){
        const product=await this.productModel.findByIdAndUpdate(
            id,
            updateProductDto,
            {
                new:true,
                runValidators:true,
            },
        ).exec();


        if(!product){
            throw new NotFoundException('Product not Found');
        }

        return product;
    }

    //findByIdAndDelete
    async deleteProduct(id:string){
        const product=await this.productModel.findByIdAndDelete(id).exec();

        if(!product){
            throw new NotFoundException('Product not Found');
        }

        return product;
    }

}

