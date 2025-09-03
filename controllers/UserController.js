import asynchandler from "express-async-handler";
import prisma from "../prisma/client.js";



/**
 * get all user data
 * @method Get /api/v1/user
 */
export const getAllUser = asynchandler(async(req,res)=>{
    const users = await prisma.user.findMany();
    res.status(200).json(users);
});

/**
 * get all user data
 * @method Get /api/v1/user
 */
export const createUser = asynchandler(async(req,res)=>{
    const users = await prisma.user.create({
        data : req.body,
    });
    res.status(200).json(users);
});