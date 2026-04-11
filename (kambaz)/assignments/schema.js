import mongoose from "mongoose";
import moduleSchema from "../modules/schema.js";

const assignmentsSchema = new mongoose.Schema({
    _id: String,
    title: String,
    description: String,
    course: { type: String, ref: "CourseModel" },
    points: Number,
    dueDate: String,
    availableDate: String,
  },
  { collection: "assignments" }
);

export default assignmentsSchema;