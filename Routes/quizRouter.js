const express = require('express')
const router = express.Router()
<<<<<<< HEAD
const { getall, create, getbyTopicid, updateQuiz,remove ,removeQuiz } = require('../Controllers/quizControllers')
router.get('/getall', getall)
router.post('/create', create)
router.post('/getbyTopicid', getbyTopicid)
=======
const { getall, create, getbyTopicid, updateQuiz, remove, removeQuiz } = require('../Controllers/quizControllers')
router.get('/getall', getall)
router.post('/create', create)
router.post('/getbyid', getbyTopicid)
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3
router.post('/update', updateQuiz)
router.post('/remove', remove)
router.post('/removeQuiz', removeQuiz)

module.exports = router