import User from "../../models/user.models.js";

const ubdateByUser = async (req , res) => {
    try {
        const ubdateUser = await User.findByIdAndUpdate(req.params.id, {new: true})
        res.send({status: 201 , message : "user succesfully update", user: ubdateUser})
        
    } catch (error) {
            res.status(500).send({ error: error });
    }

}
const userChangeOneFeild = async (req , res) => {
    const changeFeid = await User.findByIdAndUpdate(req.params.id,{email: req.body.email, username: req.body.username
    }, {new: true})
       res.send({status: 201 , message : "user succesfully update", user: changeFeid})
}

export { ubdateByUser , userChangeOneFeild}