import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { Types } from "mongoose";

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
    @Prop({ type: String, required: true, trim: true })
    name: string;

    @Prop({ type: String, required: true, unique: true, trim: true })
    sku: string;

    @Prop({ type: Number, required: true })
    price: number;

    @Prop({ type: Number, required: true, default: 0 })
    stock: number;

    @Prop({
        type: Types.ObjectId,
        ref: 'Category',
        required: true,
    })
    categoryId: Types.ObjectId;

    @Prop({ type: String })
    description?: string;

    @Prop({ type: Boolean, default: false })
    isArchived: boolean;
}

export const ProductSchema = SchemaFactory.createForClass(Product);