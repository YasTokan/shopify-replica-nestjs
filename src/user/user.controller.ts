import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthDto } from './dtos/';
import { UserService } from './user.service';
import { ResponseDto } from './dtos/response.dto';
import { JwtService } from '@nestjs/jwt';

@Controller('user')
export class UserController {

    constructor(private readonly userService: UserService) { }


    @Get()
    getUser(): { msg: string } {
        return this.userService.getUser();
    }

    @Post()
    async createUser(@Body() body: AuthDto): Promise<{ responseDto: ResponseDto }> {
        //return
        return await this.userService.createUser(body);
    }

    @Post('login')
    loginUser(@Body() body: AuthDto) {
        return this.userService.loginUser(body);
    }

    
   

}
