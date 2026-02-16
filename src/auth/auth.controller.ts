import { Controller } from '@nestjs/common';

@Controller('auth')
export class AuthController {

    getHello(): string {
        return 'Hello World!';
    }

}
