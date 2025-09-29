const mongoose = require('mongoose')
const { Schema, model } = mongoose

const topicSchema = new Schema({
    topicName: { type: String, required: true, unique: true },
    formula: { type: String, required: true },
})

module.exports = model('topic', topicSchema)


