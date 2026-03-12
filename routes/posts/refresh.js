import jwt from 'jsonwebtoken';
 import "dotenv/config"

 const refresh =(req , res)=>{
    try {
        if (req.headers.authorization) {
            const {email} = req.body
            const token = req.headers.authorization.split(" ")[1]
            const decoded_token = jwt.verify(token , process.env.JWT_SECRET)
            const access_token = jwt.sign({email : email},process.env.JWT_SECRET, {expiresIn: 60})
    if (decoded_token) {
        res.send({status  : 200 ,  message: "Acesss token genrated succesfully" , access_token})
    }
    else{
        res.status(401).send({message : "Token Unauthorized"})
    }
        }else{
            res
        }
        
    } catch (error) {
        res.status(404).send({message : "Unauthoried"})
    }
 }
 export default refresh