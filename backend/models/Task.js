const  mongoose = require('mongoose')

const TaskShema = new mongoose.Schema({
    title:{type:String,require:true},
    description:{type:String},
    color:{type:String,default:'#EDEAEA'},
    status:{type:Boolean,default:false},
    createdBy:{type:mongoose.Schema.Types.ObjectId, ref:"User"}
})

module.exports = mongoose.model("Tasks",TaskShema)