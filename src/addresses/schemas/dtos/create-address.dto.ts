import { IsString, IsNotEmpty } from "class-validator";

export class createAddressDto{
    @IsString()
    @IsNotEmpty()
    street:string;

    @IsString()
    @IsNotEmpty()
    city:string;

    @IsString()
    @IsNotEmpty()
    state:string;

    @IsString()
    @IsNotEmpty()
    postalcode:string;

    @IsString()
    @IsNotEmpty()
    country:string;
}