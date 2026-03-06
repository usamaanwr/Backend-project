import express from "express"
import postUser from "../posts/post.js"
import {getUser ,userById}  from "../posts/get.js";
import deleteByUser from "./delete.js";
import {ubdateByUser, userChangeOneFeild} from "./update.js";

const userRouter = express.Router();

userRouter.post('/create', postUser)
userRouter.get('/all', getUser)
userRouter.get('/:id', userById )
userRouter.delete('/:id', deleteByUser )
userRouter.put('/:id', ubdateByUser )
userRouter.patch('/:id', userChangeOneFeild )

export default userRouter