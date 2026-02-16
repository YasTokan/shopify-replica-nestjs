import { PrismaService } from 'src/prisma/prisma.service';
import { AuthDto } from './dtos';
import { ResponseDto } from './dtos/response.dto';
import { JwtService } from '@nestjs/jwt';
export declare class UserService {
    private prismaService;
    private jwtService;
    constructor(prismaService: PrismaService, jwtService: JwtService);
    getUser(): {
        msg: string;
    };
    createUser(dto: AuthDto): Promise<{
        responseDto: ResponseDto;
    }>;
    loginUser(authDto: AuthDto): Promise<{
        responseDto: ResponseDto;
    }>;
    signToken(userId: number, email: string): Promise<{
        accessToken: string;
    }>;
}
