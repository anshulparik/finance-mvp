import { Controller, Post, Body } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post("login")
  async login(@Body() payload: { username: string }) {
    const user = await this.auth.loginOrCreate(payload.username);
    // For demo, return user id as "session"
    return { userId: user.id, username: user.username };
  }
}
