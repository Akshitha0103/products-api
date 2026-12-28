
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-products.dto.js';
import { QueryProductsDto } from './dto/query-products.dto.js';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Product, ProductDocument } from './schemas/product.schema.js';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(
    @InjectModel(Product.name)
    private productModel: Model<ProductDocument>,
  ) {}

  // Validate MongoDB ObjectId
  private validateObjectId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid product ID');
    }
  }

  // CREATE
  async addProduct(createProductDto: CreateProductDto) {
    try {
      const product = await this.productModel.create(createProductDto);

      this.logger.log('Product created successfully');

      return product;
    } catch (error) {
      if ((error as any)?.code === 11000) {
        this.logger.warn('Duplicate SKU detected');

        throw new ConflictException('SKU already exists');
      }

      this.logger.error('Failed to create product');

      throw error;
    }
  }

  // FIND ALL WITH FILTERS, SORTING AND PAGINATION
  async getAllProducts(query: QueryProductsDto) {
    const filter: any = {};

    this.logger.log('Fetching products');

    // Search by name
    if (query.search) {
      filter.name = {
        $regex: query.search,
        $options: 'i',
      };
    }

    // Filter by category
    if (query.category) {
      filter.category = query.category;
    }

    // Filter by price
    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      filter.price = {};

      if (query.minPrice !== undefined) {
        filter.price.$gte = query.minPrice;
      }

      if (query.maxPrice !== undefined) {
        filter.price.$lte = query.maxPrice;
      }
    }

    // Pagination
    const page = query.page ?? 1;
    const limit = query.limit ?? 5;
    const skip = (page - 1) * limit;

    // Allowlisted sorting
    const sortBy = query.sortBy ?? 'createdAt';
    const order = query.order === 'asc' ? 1 : -1;

    const sort: Record<string, 1 | -1> = {
      [sortBy]: order,
    };

    this.logger.log('Product filter and pagination prepared');

    const [data, total] = await Promise.all([
      this.productModel
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .exec(),

      this.productModel.countDocuments(filter).exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
    };
  }

  // FIND BY ID
  async getProductByID(id: string) {
    this.validateObjectId(id);

    const product = await this.productModel.findById(id).exec();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  // UPDATE
  async updateProduct(
    id: string,
    updateProductDto: UpdateProductDto,
  ) {
    this.validateObjectId(id);

    try {
      const product = await this.productModel
        .findByIdAndUpdate(
          id,
          updateProductDto,
          {
            new: true,
            runValidators: true,
          },
        )
        .exec();

      if (!product) {
        throw new NotFoundException('Product not found');
      }

      this.logger.log('Product updated successfully');

      return product;
    } catch (error) {
      this.logger.error('Failed to update product');

      throw error;
    }
  }

  // DELETE
  async deleteProduct(id: string) {
    this.validateObjectId(id);

    const product = await this.productModel.findByIdAndDelete(id).exec();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }
}
