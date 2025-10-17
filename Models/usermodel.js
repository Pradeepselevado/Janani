const mongoose = require('mongoose')
const { Schema, model } = mongoose

const userSchema = new Schema({
    username: { type: String },
    password: { type: String },
    phoneno: { type: Number },
    email: { type: String },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other']
    },
<<<<<<< HEAD
    age: { type: Number },
    occupation: { type: String }
=======
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3
})

module.exports = model('user', userSchema)