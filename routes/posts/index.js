import express from "express"
import postUser from "../posts/post.js"
import {getUser ,userById}  from "../posts/get.js";
import deleteByUser from "./delete.js";
import {ubdateByUser, userChangeOneFeild} from "./update.js";
import loginUser from "./login.js";
import refresh from "./refresh.js";
import tokenVerification from "../../confiq/tokenVerification.js";
import accessVerification from "./accessVerification.js";

const userRouter = express.Router();

userRouter.post('/create', postUser)
userRouter.post('/login', loginUser)
userRouter.post('/refresh', refresh)

userRouter.get('/all', tokenVerification , getUser)
userRouter.get('/:id', userById )
userRouter.delete('/:id', deleteByUser )
userRouter.put('/:id', ubdateByUser )
userRouter.post('/token-verify', tokenVerification , accessVerification)
userRouter.patch('/:id', userChangeOneFeild )

export default userRouter