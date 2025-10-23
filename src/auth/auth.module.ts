import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AutController } from 'src/aut/aut.controller';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from 'src/aut/jwt.strategy';

@Module({
  imports: [
    PassportModule,
    PrismaModule,
    JwtModule.register({
      secret: 'your-secret', //replace with your secret key
      signOptions: { expiresIn: '1h'}, //token expiration time
    }),
  ],
  providers: [AuthService],
  controllers: [AbortController] 
})
export class AuthModule {}
