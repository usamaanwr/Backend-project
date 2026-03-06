import User from "../../models/user.models.js";

const getUser = async(req , res)=>{
    try {
     const users = await User.find()
       res.send({ status: 200, message: "User data received successfully", user: users })
    } catch (error) {
              res.status(500).send({ error: error })
    }
}
const userById = async (req , res)=>{
    try {
        const oneUser = await User.findById(req.params.id)
        res.send({status :  200 , message : "id by user" , user: oneUser})
    } catch (error) {
          res.status(500).send({ error: error })
    }
}
export {getUser , userById}