const mongoose = require("mongoose");
const use = require("../models/taskModel");

// CREATE
const createTask = async (req, res) => {
  try {
    const { title, status, user, description } = req.body;

    const task = await use.create({
      title,
      status,
      user,
      description,
    });

    res.status(201).json({
      message: "Task  successfully",
      task,
    });
  } catch (error) {
    console.log(error);
    
  }
};

// GET ALL
const getTask = async (req, res) => {
  try {
    const task = await use.find().populate("user");

    res.status(200).json({
      message: "Task fetched successfully",
      task,
    });
  } catch (error) {
    console.log(error);
   
  }
};

// GET BY ID
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await use.findById(id).populate("user");

    res.status(200).json(task);
  } catch (error) {
    console.log(error);
  }
};

// UPDATE
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await use.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
    });

    res.status(200).json({
      message: "Task  successfully",
      task,
    });
  } catch (error) {
    console.log(error);
  }
};

// DELETE
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await use.findByIdAndDelete(id);

    res.status(200).json({
      message: "Task deleted ",
    });
  } catch (error) {
    console.log(error);
  }
};

// SEARCH
const searchTask = async (req, res) => {
  try {
    const title = req.query.title?.trim() || "";

    const tasks = await use.find({
      title: { $regex: title, $options: "i" },
    }).populate("user");

    res.status(200).json({
      message: "Task search ]",
      tasks,
    });
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  createTask,
  getTask,
  getTaskById,
  updateTask,
  deleteTask,
  searchTask,
};
