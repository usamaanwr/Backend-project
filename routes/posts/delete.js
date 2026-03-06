import User from "../../models/user.models.js";

const deleteByUser = async (req , res) => {
    
    try {
        const deleteUser = await User.findByIdAndDelete(req.params.id)
        res.send({status : 201 ,message : "User SuccesFully delete", user: deleteUser})
    } catch (error) {
          res.status(500).send({ error: error })
    }
}

export default deleteByUser