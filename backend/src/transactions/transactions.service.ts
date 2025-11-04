import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Transaction } from "../entities/transaction.entity";
import { Repository } from "typeorm";

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction) private repo: Repository<Transaction>
  ) {}

  create(tx: any) {
    return this.repo.save(tx);
  }

  findForUser(userId: number, q?: any) {
    const qb = this.repo
      .createQueryBuilder("t")
      .where("t.userId = :userId", { userId });
    if (q?.category) qb.andWhere("t.category = :cat", { cat: q.category });
    if (q?.from && q?.to)
      qb.andWhere("t.date BETWEEN :from AND :to", { from: q.from, to: q.to });
    if (q?.search) qb.andWhere("t.description LIKE :s", { s: `%${q.search}%` });
    qb.orderBy("t.date", "DESC");
    return qb.getMany();
  }

  update(id: any, payload: any) {
    return this.repo.update(id, payload);
  }

  delete(id: any) {
    return this.repo.delete(id);
  }

  async sumForMonth(userId: number, month: string) {
    // month format YYYY-MM
    const start = `${month}-01`;
    const end = `${month}-31`;
    const incomes = await this.repo
      .createQueryBuilder("t")
      .select("SUM(t.amount)", "sum")
      .where("t.userId = :userId", { userId })
      .andWhere("t.type = :type", { type: "income" })
      .andWhere("t.date BETWEEN :start AND :end", { start, end })
      .getRawOne();
    const expenses = await this.repo
      .createQueryBuilder("t")
      .select("SUM(t.amount)", "sum")
      .where("t.userId = :userId", { userId })
      .andWhere("t.type = :type", { type: "expense" })
      .andWhere("t.date BETWEEN :start AND :end", { start, end })
      .getRawOne();
    return {
      incomes: Number(incomes.sum || 0),
      expenses: Number(expenses.sum || 0),
    };
  }
}
