// import express from "express";
// import User from "../models/user.models.js";
// import bcrypt from "bcrypt";

// const router = express.Router();

// router.post('/create' ,async (req ,res)=>{
//     try {
//         const password = bcrypt.hashSync(req.body.password , 10)
//         console.log(password);
         
//         const newUser = await User.create({
//             ...req.body,
//             password
//         });
//         const data = newUser.toObject();
//         delete data.password
//         res.status(200).json({message: "User saved!" , newUser : data})
//     } catch (error) {
//         res.status(500).json({message : error.message})
//     }
// })

// router.get('/all', async (req , res)=>{
//     try {
//         const users = await User.find()
//         res.status(200).json({data : users})
//     } catch (error) {
//               res.status(500).json({message : error.message})
//     }
// })
// router.put('/update/:id', async(req , res)=>{
//     try {
//         const updated = await User.findByIdAndUpdate(req.params.id , req.body,{new : ture})
//           res.status(200).json({ message: "User updated!", data: updated });
//     } catch (error) {
//           res.status(500).json({ message: error.message });
//     }

// })

// router.delete('/delete/:id', async(req , res)=>{
//     try {
// const deleted = await User.findByIdAndDelete(req.params.id , req.body)
// res.status(200).json({message: "User delete successfully" , date: deleted})
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// })

// export default router