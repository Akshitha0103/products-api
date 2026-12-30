import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument , Schema as MongooseSchema} from "mongoose";
import { Types } from "mongoose";

export type AddressDocument = HydratedDocument<Addresses>
@Schema({ timestamps: true })
export class Addresses {
    @Prop({ required: true })
    street: string;

    @Prop({ required: true })
    city: string;

    @Prop({ required: true })
    state: string;

    @Prop({ required: true })
    postalcode: string;

    @Prop({ required: true })
    country: string;

    @Prop({
        type: MongooseSchema.Types.ObjectId,
        required: true,
        index: true,
    })
    userId: Types.ObjectId;


}

export const AddressSchems=SchemaFactory.createForClass(Addresses);