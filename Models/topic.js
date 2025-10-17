const mongoose = require('mongoose')
const { Schema, model } = mongoose

const topicSchema = new Schema({
<<<<<<< HEAD
    topicName: { type: String},
    formula: { type: String },
=======
    topicName: { type: String, required: true, unique: true },
    formula: { type: String, required: true },
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3
})

module.exports = model('topic', topicSchema)


