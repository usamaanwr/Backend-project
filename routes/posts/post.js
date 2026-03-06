import User from "../../models/user.models.js";
import bcrypt from "bcrypt";
import "dotenv/config";

const postUser = async (req, res) => {
  try {
    const password = bcrypt.hashSync(req.body.password, 10);
    console.log(password);
    const newUser = await User.create({
      ...req.body,
      password
    });
    const data = newUser.toObject();
    delete data.password
    res.send({status : 200 , message: "User succesfully added" , data})
  } catch (error) {
    res.status(500).send({ error: error });
  }
};

export default postUser