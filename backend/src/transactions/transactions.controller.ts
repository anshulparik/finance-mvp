import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  Param,
  Put,
  Delete,
} from "@nestjs/common";
import { TransactionsService } from "./transactions.service";

@Controller("transactions")
export class TransactionsController {
  constructor(private svc: TransactionsService) {}

  @Post()
  create(@Body() payload: any) {
    return this.svc.create(payload);
  }

  @Get()
  find(@Query() q: any) {
    return this.svc.findForUser(Number(q.userId), q);
  }

  @Put(":id")
  update(@Param("id") id: string, @Body() payload: any) {
    return this.svc.update(Number(id), payload);
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.svc.delete(Number(id));
  }

  @Get("summary/:userId/:month")
  summary(@Param("userId") userId: string, @Param("month") month: string) {
    return this.svc.sumForMonth(Number(userId), month);
  }
}
