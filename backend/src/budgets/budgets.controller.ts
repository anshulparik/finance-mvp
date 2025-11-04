import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  Put,
  Delete,
  Param,
} from "@nestjs/common";
import { BudgetsService } from "./budgets.service";

@Controller("budgets")
export class BudgetsController {
  constructor(private svc: BudgetsService) {}

  @Post()
  create(@Body() payload: any) {
    return this.svc.create(payload);
  }

  @Get()
  find(@Query() q: any) {
    return this.svc.findForUser(Number(q.userId), q.month);
  }

  @Put(":id")
  update(@Param("id") id: string, @Body() payload: any) {
    return this.svc.update(Number(id), payload);
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.svc.delete(Number(id));
  }
}
