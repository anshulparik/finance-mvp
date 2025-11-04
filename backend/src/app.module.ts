import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Transaction } from "./entities/transaction.entity";
import { Budget } from "./entities/budget.entity";
import { User } from "./entities/user.entity";
import { TransactionsController } from "./transactions/transactions.controller";
import { TransactionsService } from "./transactions/transactions.service";
import { BudgetsController } from "./budgets/budgets.controller";
import { BudgetsService } from "./budgets/budgets.service";
import { AuthController } from "./auth/auth.controller";
import { AuthService } from "./auth/auth.service";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "sqlite",
      database: "finance.db",
      entities: [User, Transaction, Budget],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([User, Transaction, Budget]),
  ],
  controllers: [TransactionsController, BudgetsController, AuthController],
  providers: [TransactionsService, BudgetsService, AuthService],
})
export class AppModule {}
