const mongoose = require('mongoose')
const { Schema, model } = mongoose
const quizSchema = new Schema({
<<<<<<< HEAD
    topicId: { type: mongoose.Types.ObjectId, ref: "topic" },
=======
    topicId: { type: mongoose.Types.ObjectId, ref: "topics" },
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3
    quiz: [{
        question: { type: String, required: true },
        options: [{ type: String, required: true }],
        answer: { type: String, required: true }
    }],

})



module.exports = model('quiz', quizSchema)
