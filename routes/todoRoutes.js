const express = require("express");

const router = express.Router();

const {
  getTodos,
  getTodoById,
  postToDoById,
  updateTodo,
  deleteTodo,
} = require("../controllers/todoController");

router.get("/", getTodos);
router.get("/:id", getTodoById);
router.post("/", postToDoById);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);

module.exports = router;