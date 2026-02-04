import { Controller, Get, UseGuards } from "@nestjs/common";
import { JwtGuard } from "../auth/guard/jwt.guard";
import { GetUser } from "../auth/decorator/get-user.decorator";

@Controller('users')
export class UserController {
    @UseGuards(JwtGuard)
    @Get('me')
    getMe(@GetUser() user: { sub: string; email: string }) {
        return {
            user_id: user.sub,
            email: user.email,
        };
    }
}
