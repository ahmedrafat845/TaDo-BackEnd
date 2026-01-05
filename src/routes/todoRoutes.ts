import { Router } from "express";
import { TodoController } from "../controllers/TodoController";
import container from "../di/container";

const router = Router();

// هنا بدل resolve استخدم get
const todoController = container.get(TodoController);

router.post("/todos", todoController.createTodo);
router.get("/todos", todoController.getTodos);
router.put("/todos/:id", todoController.updateTodo);
router.delete("/todos/:id", todoController.deleteTodo);

export default router;
