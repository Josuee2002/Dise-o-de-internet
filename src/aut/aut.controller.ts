import { Body, HttpException, HttpStatus, Post } from '@nestjs/common';
import { LoginDto } from './Login.dto';
import { AuthService } from 'src/auth/auth.service'; 
import { Controller } from '@nestjs/common';

@Controller('aut')
export class AutController {

    constructor(private authService: AuthService){}

    @Post('login')
    async login(
        @Body() data: LoginDto
    ){
        const usertoken = await this.authService.validateUser(data);

        if (!usertoken) throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);

        return usertoken;
        //login logic
    }
}
