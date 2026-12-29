import {Schema, Prop, SchemaFactory} from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument=HydratedDocument<User>;

@Schema({timestamps:true})
export class User{
    @Prop({required:true, unique:true, lowercase:true, trim:true})
    email:string;

    @Prop({required:true, trim:true})
    name:string;

    @Prop({required:true})
    passwordHash:string;

    @Prop({default:'CUSTOMER'})
    role:string;
}

export const UsersSchema=SchemaFactory.createForClass(User);