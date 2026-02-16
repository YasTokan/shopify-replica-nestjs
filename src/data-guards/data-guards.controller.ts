import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JwtGuard } from 'src/user/guards/auth.guard';

@Controller('data-guards')
export class DataGuardsController {

    @UseGuards(JwtGuard)
    @Get('hello')
    getHello(@Req() req: any) {
        console.log('req.user', req.user);
        return { message: 'Hello World!' };
    }
}
