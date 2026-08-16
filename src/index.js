import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import {} from "dotenv/config";
import connectDB from "./db/index.js";
import { app } from "./app.js";

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running at port : ${process.env.PORT}`);
    })
})
.catch((err) => {
    console.log("MONGODB connection failed !!! ",err );
})





/*
import express from 'express';
const app = express()

(async() => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}`)
        app.on("errror", (error) => {
            console.log("ERRR: ", error);
            throw error
        })

        app.listen(process.env.PORT, () => {
            console.log(`App is listening on ${process.env.PORT}`);
            
        })
    } catch (error) {
        console.error("ERROR: ", error);
        throw error
    }
})()
*/