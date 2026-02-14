import { Get, Injectable, Post } from '@nestjs/common';

@Injectable()
export class UserService {

    getUser(): { msg: string } {
        return { msg: 'get user ' };
    }

    createUser(): { msg: string } {
        return { msg: 'create user' };
    }

    loginUser(): { msg: string } {
        return { msg: 'login user' };
    }
}
