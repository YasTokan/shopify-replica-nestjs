import { IsEmail, IsEmpty, IsNotEmpty, isNotEmpty } from "class-validator";


export class AuthDto {
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    password: string;

    @IsEmpty()
    name?: string;
}