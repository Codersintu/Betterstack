import http from "http";
import express from "express";
import { prisma } from "db/client";
const app=express();
app.use(express.json());

app.post("/website", (req, res) => {

});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});