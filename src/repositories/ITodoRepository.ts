import { Todo } from "../entities/Todo";

export interface ITodoRepository {
    create(todo: Partial<Todo>): Promise<Todo>;
    findAll(): Promise<Todo[]>;
    findOne(id: number): Promise<Todo | null>;
    update(id: number, data: Partial<Todo>): Promise<void>;
    delete(id: number): Promise<void>;
}
