import { IsString, IsNotEmpty, IsNumber, IsPositive, IsInt, Min, IsOptional, IsMongoId } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";


export class CreateProductDto {
    @ApiProperty({ example: 'Laptop' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 60000 })
    @IsNumber()
    @IsPositive()
    price: number;

    @IsString()
    @IsNotEmpty()
    sku: string;
    
    @ApiProperty({ example: 5 })
    @IsInt()
    @Min(0)
    stock: number;

    @ApiProperty({ example: 'Electronics' })
    @IsString()
    @IsMongoId()
    @IsNotEmpty()
    categoryId: string;

    @ApiPropertyOptional({ example: 'Gaming Laptop' })
    @IsOptional()
    @IsString()
    description?: string;

}