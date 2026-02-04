import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports: [JwtModule.register({
        global: true,
        secret: process.env.JWT_SECRET,
    })],
    controllers: [AuthController],
    providers: [AuthService],
})
export class AuthModule {}
