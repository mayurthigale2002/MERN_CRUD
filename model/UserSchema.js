const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    "userName":{
        type:String,
        required:true
    },
    "userEmail":{
        type:String,
        unique:true,
        required:true
    },
    "userPhone":String,
    "password":String,
    "userProfile":String,
    "createdAt":{
        type:Date,
        default:Date.now()
    }
})

module.exports = mongoose.model('user', userSchema)