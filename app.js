const express = require('express')
const router = express()

router.use('/user', require('./Routes/userroute'))
router.use('/quiz', require('./Routes/quizRouter'))
<<<<<<< HEAD
router.use('/leaderBoard', require('./Routes/leaderBoard'))
router.use('/topic', require('./Routes/topic'))
=======
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3

module.exports = router