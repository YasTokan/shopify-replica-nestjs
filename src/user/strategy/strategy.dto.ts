import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from "src/prisma/prisma.service";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        private prismaService: PrismaService
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: 'this is a secret key',
        });
    }

    async validate(payload: { sub: number, email: string }) {
        console.log('payload', payload);
        const user = await this.prismaService.user.findUnique({
            where: {
                id: payload.sub,
            }
        })
       
        console.log('user', user);
        return user;
    }
}

