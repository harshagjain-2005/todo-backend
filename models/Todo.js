const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    title: {
  type: String,
  required: true,
  trim: true,
  minlength: 3,
  maxlength: 100,
},

    description: {
  type: String,
  default: "",
  maxlength: 500,
},

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },

    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Todo", todoSchema);