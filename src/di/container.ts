import { Container } from "inversify";
import { ITodoRepository } from "../repositories/ITodoRepository";
import { TodoRepository } from "../repositories/TodoRepository";
import { TodoService } from "../services/TodoService";
import { TodoController } from "../controllers/TodoController";

const container = new Container();

// Bind Repository
container.bind<ITodoRepository>("ITodoRepository").to(TodoRepository);

// Bind Service
container.bind<TodoService>(TodoService).toSelf();

// Bind Controller
container.bind<TodoController>(TodoController).toSelf();

export default container;
