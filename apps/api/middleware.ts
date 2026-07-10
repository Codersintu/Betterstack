import type { NextFunction, Request, Response } from "express";
import * as jwt from "jsonwebtoken";

declare global{
    namespace Express {
    interface Request {
        userId?: string;
    }
}
}

export function authMiddleware(req:Request, res:Response, next:NextFunction) {
    const header=req.headers.authorization;
    if(!header){
        return res.status(401).json({error: "Authorization header is missing"});
    }
    try {
        const decode=jwt.verify(header, process.env.JWT_SECRET || " ") as { id: string };
        req.userId=decode.id;
        next();
    } catch (error) {
        return res.status(401).json({error: "Invalid authorization token"});
    }

}