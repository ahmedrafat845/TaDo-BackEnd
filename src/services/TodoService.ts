import { inject, injectable } from "inversify";
import { ITodoRepository } from "../repositories/ITodoRepository";
import { Todo } from "../entities/Todo";

@injectable()
export class TodoService {
    constructor(
        @inject("ITodoRepository") private todoRepo: ITodoRepository
    ) {}

    create(todo: Partial<Todo>) {
        return this.todoRepo.create(todo);
    }

    findAll() {
        return this.todoRepo.findAll();
    }

    findOne(id: number) {
        return this.todoRepo.findOne(id);
    }

    update(id: number, data: Partial<Todo>) {
        return this.todoRepo.update(id, data);
    }

    delete(id: number) {
        return this.todoRepo.delete(id);
    }
}
