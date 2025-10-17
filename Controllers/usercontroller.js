const UserModel = require('../Models/usermodel')

exports.getall = async (req, res) => {
    const Users = await UserModel.find({})
    if (!Users) {
<<<<<<< HEAD
        return res.json({ 'Message': 'Requested user not found' })
    }
    return res.json({ 'Message': 'Users found successfully', Users })
}

exports.create = async (req, res) => {
    try {
        const { username, password, phoneno, email, gender, age, occupation } = req.body
        const User = new UserModel({ username, password, phoneno, email, gender, age, occupation })
        await User.save()
        return res.json({ 'Message': 'User saved successfully', User })
    }
    catch (err) {
        return res.json({ 'Message': 'Something went wrong', Error: err.message })
=======
        return res.json({ success:false,'Message': 'Requested user not found' })
    }
    return res.json({success:true, 'Message': 'Users found successfully', Users })
}
exports.create = async (req, res) => {
    try {
        const { username, password, phoneno, email, gender } = req.body
        const User = new UserModel({ username, password, phoneno, email, gender })
        await User.save()
        return res.json({ success:true,'Message': 'User saved successfully', User })
    }
    catch (err) {
        return res.json({ success:false,'Message': 'Something went wrong', Error: err.message })
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3
    }
}

exports.getbyid = async (req, res) => {
    try {
        const { id } = req.body
        const User = await UserModel.findById(id)
        if (!User) {
<<<<<<< HEAD
            return res.json({ 'Message': 'Requested user not found' })
        }
        return res.json({ 'Message': 'User found successfully', User })
    }
    catch (err) {
        return res.json({ 'Message': 'Something went wrong', Error: err.message })
=======
            return res.json({success:false, 'Message': 'Requested user not found' })
        }
        return res.json({ success:true,'Message': 'User found successfully', User })
    }
    catch (err) {
        return res.json({success:false, 'Message': 'Something went wrong', Error: err.message })
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.body
        const { username, password, phoneno } = req.body
        const updateObj = {}
        if (username) updateObj.username = username
        if (password) updateObj.password = password
        if (phoneno) updateObj.phoneno = phoneno
        if (email) updateObj.email = email
        if (gender) updateObj.gender = gender
<<<<<<< HEAD
        if (age) updateObj.age = age
        if (occupation) updateObj.occupation = occupation
        const User = await UserModel.findByIdAndUpdate(id, updateObj, { new: true })
        if (!User) {
            return res.json({ 'Message': 'Requested user not found' })
        }
        return res.json({ 'Message': 'User updated successfully', User })
    }
    catch (err) {
        return res.json({ 'Message': 'Something went wrong', Error: err.message })
=======
        const User = await UserModel.findByIdAndUpdate(id, updateObj, { new: true })
        if (!User) {
            return res.json({ success:false,'Message': 'Requested user not found' })
        }
        return res.json({ success:true,'Message': 'User updated successfully', User })
    }
    catch (err) {
        return res.json({success:false, 'Message': 'Something went wrong', Error: err.message })
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3
    }
}

exports.remove = async (req, res) => {
    try {
        const { id } = req.body
        const User = await UserModel.findByIdAndDelete(id)
<<<<<<< HEAD
        return res.json({ 'Message': 'User deleted successfully', User })
    }
    catch (err) {
        return res.json({ 'Message': 'Something went wrong', Error: err.message })
=======
        return res.json({ success:true,'Message': 'User deleted successfully', User })
    }
    catch (err) {
        return res.json({success:false, 'Message': 'Something went wrong', Error: err.message })
>>>>>>> ae8140e6cd1944bd568f6407935c142b10f88ec3
    }
}

exports.signup = async (req, res) => {
    try {
        const { username, password, phoneno } = req.body

        // check if user already exists
        const existingUser = await UserModel.findOne({ phoneno })
        if (existingUser) {
            return res.json({success:false, 'Message': 'User already exists' })
        }

        // save new user
        const newUser = new UserModel({
            username,
            password,   // ⚠️ storing plain password (not secure)
            phoneno
        })

        await newUser.save()
        return res.json({ success:true,'Message': 'Signup successful', User: newUser })
    }
    catch (err) {
        return res.json({ success:false,'Message': 'Something went wrong', Error: err.message })
    }
}

exports.login = async (req, res) => {
    try {
        const { phoneno, password } = req.body

        console.log(phoneno, password)

        // check user
        const user = await UserModel.findOne({ phoneno,password })
        console.log("user", user)
        if (!user) {
            return res.json({ success: false, 'Message': 'Invalid phoneno or password' })
        }
        // if (user.password !== password) {
            
        //     return res.json({ success: false, 'Message': 'Invalid phoneno or password' })
        // }

        return res.json({ success: true, 'Message': 'Login successful', User: user })
    }
    catch (err) {
        return res.json({ success:false,'Message': 'Something went wrong', Error: err.message })
    }
}




