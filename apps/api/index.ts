import http from "http";
import express from "express";
import { prisma } from "db/client";
import { UserSchema, websiteSchema } from "./types";
import jwt from "jsonwebtoken";
import cors from "cors"
import dotenv from "dotenv";
import { authMiddleware } from "./middleware";
dotenv.config();

const app=express();
app.use(express.json());

app.use(cors({
    origin:"http://localhost:3000"
}))

app.post("/website",authMiddleware, async(req, res) => {
    const userId=req.userId;
    console.log(userId)
    if(!userId){
        return res.status(401).json({error: "User not authenticated"});
    }
   const {url}=req.body;
   const website=await prisma.website.create({
    data: {
        url: url,
        timeAdded: new Date(),
        userId: userId
    }
   });
   res.json(website);
});

app.get("/website/:websiteId",authMiddleware, async(req, res) => {
    const userId=req.userId;
    if(!userId){
        return res.status(401).json({error: "User not authenticated"});
    }
    const websiteId = Array.isArray(req.params.websiteId) ? req.params.websiteId[0] : req.params.websiteId;
    if(!websiteId){
        return res.status(400).json({error: "Website ID is required"});
    }
    try {
    const websites=await prisma.website.findFirst({
        where: {
            userId,
            id: websiteId
        },
        include: {
            ticks:{
                orderBy: {
                    id: "desc"
                },
                take:1
            }
        }
    })
    res.json(websites);
}catch (error) {
        res.status(500).json({error: "Internal server error"});
    }
});

app.post("/user/register", async(req, res) => {
    const data=UserSchema.safeParse(req.body);
    if(!data.success){
        return res.status(400).json({error: data.error});
    }

    const {username, password}=data.data;
    const user=await prisma.user.create({
        data: {
            username,
            password
        }
    });
   return res.json(user);
});

app.post("/user/login", async(req, res) => {
    const data=UserSchema.safeParse(req.body);
    if(!data.success){
        return res.status(400).json({error: data.error});
    }
    const {username, password}=data.data;
    const user=await prisma.user.findFirst({
        where: {
            username
        }
    });
    if(!user){
        return res.status(404).json({error: "User not found"});
    }
    if(user.password !== password){
        return res.status(400).json({error: "Invalid password"});
    }

    const token=jwt.sign({id: user.id, username: user.username}, process.env.JWT_SECRET || " ", {expiresIn: "1d"});

    return res.json({user, token});
});

app.get("/website",authMiddleware,async(req,res)=>{
    const websites=await prisma.website.findMany({
        where:{
            userId:req.userId
        },
        include: {
            ticks:{
                orderBy: {
                    id: "desc"
                },
            }
        }
    })
    res.json({
        websites
    })
})

app.listen(8000, () => {
    console.log("Server is running on port 8000");
});