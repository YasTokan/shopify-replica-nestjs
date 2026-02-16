import { Module } from "@nestjs/common";
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { JwtModule } from "@nestjs/jwt";
import { JwtStrategy } from "./strategy";
import { JwtGuard } from "./guards/auth.guard";



@Module({
    imports: [
        JwtModule.register({
            secret: 'this is a secret key',
        })
    ],
    controllers: [UserController],
    providers: [UserService, JwtStrategy, JwtGuard],
    exports: [JwtStrategy]
})
export class UserModule { }