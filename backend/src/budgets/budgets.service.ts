import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Budget } from "../entities/budget.entity";
import { Repository } from "typeorm";

@Injectable()
export class BudgetsService {
  constructor(@InjectRepository(Budget) private repo: Repository<Budget>) {}

  create(b: any) {
    return this.repo.save(b);
  }
  findForUser(userId: number, month: string) {
    return this.repo.find({ where: { userId, month } });
  }
  update(id: any, payload: any) {
    return this.repo.update(id, payload);
  }
  delete(id: any) {
    return this.repo.delete(id);
  }
}
