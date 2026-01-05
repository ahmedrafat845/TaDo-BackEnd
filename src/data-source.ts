import "reflect-metadata";
import { DataSource } from "typeorm";
import { Todo } from "./entities/Todo";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",   // اسم المستخدم الصح
    password: "09871",      // الباسورد اللي انت فاكره
    database: "todoapp",
    synchronize: true,
    logging: true,
    entities: [Todo],
});
