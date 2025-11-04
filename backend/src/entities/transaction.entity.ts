import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  type: "income" | "expense";

  @Column("float")
  amount: number;

  @Column()
  category: string;

  @Column()
  description: string;

  @Column()
  date: string;

  @ManyToOne(() => User)
  user: User;
}
