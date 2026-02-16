import { AuthDto } from './dtos/';
import { UserService } from './user.service';
import { ResponseDto } from './dtos/response.dto';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    getUser(): {
        msg: string;
    };
    createUser(body: AuthDto): Promise<{
        responseDto: ResponseDto;
    }>;
    loginUser(body: AuthDto): Promise<{
        responseDto: ResponseDto;
    }>;
}
