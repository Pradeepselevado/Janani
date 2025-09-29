const mongoose = require('mongoose')
const { Schema, model } = mongoose
const quizSchema = new Schema({
    topicId: { type: mongoose.Types.ObjectId, ref: "topics" },
    quiz: [{
        question: { type: String, required: true },
        options: [{ type: String, required: true }],
        answer: { type: String, required: true }
    }],

})



module.exports = model('quiz', quizSchema)
