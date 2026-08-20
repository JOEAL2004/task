import mongoose from "mongoose";

const Taskschema= new mongoose.Schema({
  title:{
    type:String,
    required:true,
  },
  description:{
    type:String,
    default:"",
  },
  status:{
    type:String,
    enum:["pending","missed","completed"],
    default:"pending",
  },
  points:{
    type:Number,
    default:0,
  },
  startTime:{
    type:Date,
  },
  dueTime:{
    type:Date,
  },
  duration:{
    type:Number,
  }

},
{
  timestamps:true,
}
);
const Task=mongoose.model("Task",Taskschema);
export default Task;