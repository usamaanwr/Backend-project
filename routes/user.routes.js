import express from "express";
import User from "../models/user.models.js";

const router = express.Router();

router.post('/create' ,async (req ,res)=>{
    try {
        const newUser = await User.create(req.body);
        res.status(201).json({message: "User saved!" , data : newUser})
    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

router.get('/all', async (req , res)=>{
    try {
        const users = await User.find()
        res.status(200).json({data : users})
    } catch (error) {
              res.status(500).json({message : error.message})
    }
})
router.put('/update/:id', async(req , res)=>{
    try {
        const updated = await User.findByIdAndUpdate(req.params.id , req.body)
          res.status(200).json({ message: "User updated!", data: updated });
    } catch (error) {
          res.status(500).json({ message: error.message });
    }

})

router.delete('/delete/:id', async(req , res)=>{
    try {
const deleted = await User.findByIdAndDelete(req.params.id , req.body)
res.status(200).json({message: "User delete successfully" , date: deleted})
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

export default router