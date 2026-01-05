import { injectable } from "inversify";
import { AppDataSource } from "../data-source";
import { Todo } from "../entities/Todo";
import { ITodoRepository } from "./ITodoRepository";

@injectable()
export class TodoRepository implements ITodoRepository {
    private repo = AppDataSource.getRepository(Todo);

    async create(todo: Partial<Todo>): Promise<Todo> {
        const newTodo = this.repo.create(todo);
        return this.repo.save(newTodo);
    }

    async findAll(): Promise<Todo[]> {
        return this.repo.find();
    }

    async findOne(id: number): Promise<Todo | null> {
        return this.repo.findOneBy({ id });
    }

    async update(id: number, data: Partial<Todo>): Promise<void> {
        await this.repo.update(id, data);
    }

    async delete(id: number): Promise<void> {
        await this.repo.delete(id);
    }
}
