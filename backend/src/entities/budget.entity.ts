import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Budget {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  month: string; // YYYY-MM

  @Column()
  category: string;

  @Column("float")
  limit: number;
}
