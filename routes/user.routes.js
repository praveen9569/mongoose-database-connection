import express from "express";
import 'dotenv/config';

import { Router } from "express";
import User from '../models/user.model.js';
import { randomBytes,createHmac}  from 'crypto'

const router  = express.Router();

router.post('/signup',async (req,res)=>{
    const  {email,password,name} = req.body;

    const existingUser = await User.findOne({
        email,
    });
    if(existingUser)
    {
        return res.status(400).json({error:`User with email ${email} already exists`});
    }
    const salt = randomBytes(256).toString('hex');
    const hash = createHmac('sha256',salt)
    .update(password)
    .digest('hex');

    const user = new User({
        name,
        email,
        password:hash
    });
    await user.save();
    return res.status(201).json({status:"success",data:{userId:user._id}});



})



export default router;