
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-products.dto.js';
import { QueryProductsDto } from './dto/query-products.dto.js';

import {
  Category,
  CategoryDocument,
} from '../categories/schemas/category.schema.js';

import {
  Product,
  ProductDocument,
} from './schemas/product.schema.js';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,

    @InjectModel(Category.name)
    private readonly categoryModel: Model<CategoryDocument>,
  ) {}

  // VALIDATE MONGODB OBJECT ID
  private validateObjectId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid product ID');
    }
  }

  // VALIDATE CATEGORY
  private async validateCategory(categoryId: string) {
    if (!Types.ObjectId.isValid(categoryId)) {
      throw new BadRequestException('Invalid category ID');
    }

    const category = await this.categoryModel
      .findById(categoryId)
      .exec();

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  // CREATE PRODUCT
  async addProduct(createProductDto: CreateProductDto) {
    await this.validateCategory(createProductDto.categoryId);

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

  // FIND ALL PRODUCTS WITH FILTERS, SORTING AND PAGINATION
  async getAllProducts(query: QueryProductsDto) {
    const filter: any = {
      isArchived:false,
    };

    this.logger.log('Fetching products');

    // SEARCH BY NAME
    if (query.search) {
      filter.name = {
        $regex: query.search,
        $options: 'i',
      };
    }

    // FILTER BY CATEGORY
    if (query.categoryId) {
      if (!Types.ObjectId.isValid(query.categoryId)) {
        throw new BadRequestException('Invalid category ID');
      }

      filter.categoryId = query.categoryId;
    }

    // FILTER BY PRICE
    if (
      query.minPrice !== undefined ||
      query.maxPrice !== undefined
    ) {
      filter.price = {};

      if (query.minPrice !== undefined) {
        filter.price.$gte = query.minPrice;
      }

      if (query.maxPrice !== undefined) {
        filter.price.$lte = query.maxPrice;
      }
    }

    // PAGINATION
    const page = query.page ?? 1;
    const limit = query.limit ?? 5;
    const skip = (page - 1) * limit;

    // ALLOWLISTED SORTING
    const allowedSortFields = ['price', 'createdAt'];

    const sortBy = allowedSortFields.includes(query.sortBy ?? '')
      ? query.sortBy!
      : 'createdAt';

    const order = query.order === 'asc' ? 1 : -1;

    const sort: Record<string, 1 | -1> = {
      [sortBy]: order,
    };

    this.logger.log('Product filter and pagination prepared');

    const [data, total] = await Promise.all([
      this.productModel
        .find(filter)
        .populate('categoryId', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .exec(),

      this.productModel
        .countDocuments(filter)
        .exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
    };
  }

  // FIND PRODUCT BY ID
  async getProductByID(id: string) {
    this.validateObjectId(id);

    const product = await this.productModel
      .findById(id)
      .populate('categoryId', 'name slug')
      .exec();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  // UPDATE PRODUCT
  async updateProduct(
    id: string,
    updateProductDto: UpdateProductDto,
  ) {
    this.validateObjectId(id);

    // Validate category if user is changing it
    if (updateProductDto.categoryId) {
      await this.validateCategory(updateProductDto.categoryId);
    }

    const product = await this.productModel
      .findByIdAndUpdate(
        id,
        updateProductDto,
        {
          new: true,
          runValidators: true,
        },
      )
      .populate('categoryId', 'name slug')
      .exec();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    this.logger.log('Product updated successfully');

    return product;
  }

  // DELETE PRODUCT
  async deleteProduct(id: string) {
    this.validateObjectId(id);

    const product = await this.productModel
      .findByIdAndDelete(id)
      .exec();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    product.isArchived=true;
    await product.save();

    this.logger.log('Product deleted successfully');

    return product;
  }
}
