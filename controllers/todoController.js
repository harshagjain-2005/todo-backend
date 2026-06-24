const Todo = require("../models/Todo");
const asyncHandler = require("express-async-handler");

const getTodos = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.completed !== undefined) {
    filter.completed =
      req.query.completed === "true";
  }

  if (req.query.priority) {
    filter.priority = req.query.priority;
  }

  if (req.query.search) {
    filter.title = {
      $regex: req.query.search,
      $options: "i",
    };
  }

  const page =
    parseInt(req.query.page) || 1;

  const limit =
    parseInt(req.query.limit) || 5;

  const skip =
    (page - 1) * limit;

  let sort = {};

  if (req.query.sort) {
    sort.createdAt =
      req.query.sort === "asc"
        ? 1
        : -1;
  }

  const todos = await Todo.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limit);

  res.json(todos);
});

const getTodoById = asyncHandler(async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  res.json(todo);
});

const postToDoById = asyncHandler(async (req, res) => {
  const { title, description, priority } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

 const todo = await Todo.create({
  title,
  description,
  priority,
});

  res.status(201).json({
    message: "Todo created successfully",
    todo,
  });
});

const updateTodo = asyncHandler(async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  todo.completed = req.body.completed;

  await todo.save();

  res.json({
    message: "Todo updated successfully",
    todo,
  });
});

const deleteTodo = asyncHandler(async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  await Todo.findByIdAndDelete(req.params.id);

  res.json({
    message: "Todo deleted successfully",
  });
});

module.exports = {
  getTodos,
  getTodoById,
  postToDoById,
  updateTodo,
  deleteTodo,
};