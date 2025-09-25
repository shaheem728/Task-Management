const Task = require('../models/Task')
const user = require('../models/User')

//Create a new task 
// POST /api/tasks/
//access Public
const createTask = async (req, res) => {
    try{
   const {title,description,color,status} = req.body
   const task = await Task.create({
        title,
        description,
        color,
        status,
        createdBy: req.user._id 
        });
    res.status(201).json({ message: "Task created successfully", task });
    }catch(err){
     return res.status(500).json({ message: 'Server Error', error: err.message });
    }
}

//GET Task 
//GET /api/tasks/
//access Private
// Get all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ createdBy: req.user._id }).populate("createdBy", "name email");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//Update task detail
//PUT /api/tasks/:id
//access Private
const updateTaskStatus = async (req, res) => {
    try{
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found'})
        task.status = req.body.status || task.status   
        await task.save();
        res.json({ message: 'Task status updated successfully',task });
    }catch(err){
        return res.status(500).json({ message: 'Server Error', error: err.message });
    }
}


module.exports = {createTask,getTasks,updateTaskStatus}