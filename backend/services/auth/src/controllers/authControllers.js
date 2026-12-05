


const User = require("../models/authModle")



const createUser = async (req, res) => {

    try {
        const newuser = new User(req.body)
        const saveduser = await newuser.save()

        res.status(200).json({
            sucsees: true,
            message: "user created successfully",
            saveduser
        });

    } catch (error) {

        res.status(500).json({
            sucsees: false,
            message: "internal server error",
            error: error.message

        })

    }

}

module.exports = {
    createUser
}