const { default: mongoose } = require('mongoose')
const mangoose = require('mongoose')

const UserSchema = new mangoose.Schema ( {
   name : {type:String,require:true},
   email : {type:String,require:true,unique:true},
   password : {type:String,require:true}
})

module.exports = mongoose.model("User",UserSchema)