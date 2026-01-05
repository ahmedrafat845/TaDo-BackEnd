import { Request, Response } from "express";
import { inject, injectable } from "inversify";
import { TodoService } from "../services/TodoService";

@injectable()
export class TodoController {
  constructor(@inject(TodoService) private todoService: TodoService) {}

  createTodo = async (req: Request, res: Response) => {
    const todo = await this.todoService.create(req.body);
    res.json(todo);
  };

  getTodos = async (_req: Request, res: Response) => {
    const todos = await this.todoService.findAll();
    res.json(todos);
  };

  updateTodo = async (req: Request, res: Response) => {
    const idStr = req.params.id;
    if (!idStr) return res.status(400).json({ error: "ID is required" });

    const id = parseInt(idStr, 10);
    await this.todoService.update(id, req.body);
    const updated = await this.todoService.findOne(id);
    res.json(updated);
  };

  deleteTodo = async (req: Request, res: Response) => {
    const idStr = req.params.id;
    if (!idStr) return res.status(400).json({ error: "ID is required" });

    const id = parseInt(idStr, 10);
    await this.todoService.delete(id);
    res.json({ message: "Deleted successfully" });
  };
}
