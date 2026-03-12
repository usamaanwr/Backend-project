import User from "../../models/user.models.js";
 import bcrypt from "bcrypt"
 import jwt from "jsonwebtoken";
 import "dotenv/config"

 const loginUser = async (req , res)=>{
    try {
        const {email , password} = req.body
        const user = await User.findOne({email})
        if (user) {
            const checkPassword= bcrypt.compareSync(password , user.password);
            if (checkPassword) {
                const access_token = jwt.sign({email: user.email}, process.env.JWT_SECRET, {expiresIn: 60})
                const refresh_token = jwt.sign({email: user.email}, process.env.JWT_SECRET, {expiresIn: "1h"})
                res.send({status : 200 , message: "User logged in succesfully", access_token , refresh_token})
            }else{
                res.send({status: 401 ,message: "incorrect password"})
            }
        }else{
            res.send({status: 401 , message : "User not password"})
        }
    } catch (error) {
          res.status(500).send({ error: "login error " , error })
    }
 }

 export default loginUser