import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "../entities/user.entity";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class AuthService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async loginOrCreate(username: string): Promise<User> {
    let user = await this.repo.findOne({ where: { username } });
    if (!user) {
      user = this.repo.create({ username });
      await this.repo.save(user);
    }
    return user;
  }
}
