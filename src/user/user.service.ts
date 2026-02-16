import { ForbiddenException, Get, Injectable, Post } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import *  as argon from 'argon2';
import { AuthDto } from './dtos';
import { ResponseDto } from './dtos/response.dto';
import { PrismaClientInitializationError, PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {

    constructor(private prismaService: PrismaService, private jwtService: JwtService) {

    }

    getUser(): { msg: string } {
        return { msg: 'get user ' };
    }

    async createUser(dto: AuthDto): Promise<{ responseDto: ResponseDto; }> {

        //hash password
        const hashedPassword = await argon.hash(dto.password)
        console.log('hashed password', hashedPassword);
        try {
            const savedUser = await this.prismaService.user.create({
                data: {
                    email: dto.email,
                    password: hashedPassword,
                },
                select: {
                    id: true,
                    email: true,
                    name: true,
                    createdAt: true,
                    updatedAt: true,
                }
            })
            // delete savedUser.password;

            const responseDto = new ResponseDto();
            responseDto.msg = 'create user';
            responseDto.data = [savedUser];
            responseDto.error = false;


            return { responseDto };
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
                const responseDto = new ResponseDto();
                responseDto.msg = 'email already exists';
                responseDto.error = true;
                return { responseDto };
            }
        }
        const responseDto = new ResponseDto();
        responseDto.msg = 'Error creating user';
        responseDto.error = true;
        return { responseDto };

        //save

    }

    async loginUser(authDto: AuthDto): Promise<{ responseDto: ResponseDto; }> {

        console.log("authDto.email ", authDto.email)
        const user = await this.prismaService.user.findUnique({ where: { email: authDto.email } });


        if (!user) {
            throw new ForbiddenException("Wrong Credinitional")
        }

        const isMatched = await argon.verify(user.password ? user.password : "", authDto.password);
        console.log("user.email ", user?.email ?? "")
        if (!isMatched) {
            throw new ForbiddenException("Wrong Credinitional")
        }

        // if (user.password)
        //     delete user.password;


        const responseDto = new ResponseDto();
        responseDto.msg = 'You have singed in';
        responseDto.error = false;
        responseDto.data = [];
        responseDto.data.push(user)
        return { responseDto, ... await this.signToken(user.id, user.email) };
    }



    async signToken(userId: number, email: string): Promise<{ accessToken: string }> {
        const payload = {
            sub: userId,
            email,
        };
        return { accessToken: await this.jwtService.signAsync(payload) };
    }

}
