import { Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {

    constructor(private readonly userService: UserService) { }


    @Get()
    getUser(): { msg: string } {
        return this.userService.getUser();
    }

    @Post()
    createUser() {
        return this.userService.createUser();
    }

    @Post('login')
    loginUser() {
        return this.userService.loginUser();
    }

}
