const express = require('express')
const router = express()

router.use('/user', require('./Routes/userroute'))
router.use('/quiz', require('./Routes/quizRouter'))

module.exports = router