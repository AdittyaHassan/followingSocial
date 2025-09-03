import express from "express";
import dotenv from "dotenv";
import colors from "colors";

//env vars
dotenv.config();

const PORT = process.env.PORT ||9090;

//init app
const app = express();

//supports
app.use(express.json());
app.use(express.urlencoded({extended: false}));

//server listen
app.listen(PORT, ()=>{
    console.log(`server is running on ${PORT}`.bgCyan.black);
    
});

