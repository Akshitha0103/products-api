import { IsString, IsNotEmpty,IsEmail, MinLength } from "class-validator";

export class RegisterDto{
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email:string;

    @IsString()
    @IsNotEmpty()
    name:string;

    @IsString()
    @MinLength(8)
    password: string;
}