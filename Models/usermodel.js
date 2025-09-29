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
})

module.exports = model('user', userSchema)