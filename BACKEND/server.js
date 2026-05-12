import exp from "express"
import {connect} from "mongoose"
import {commonApp} from "./APIs/commonApi.js"
import  cookieParser from 'cookie-parser'
import { postApp } from "./APIs/postApi.js"
import { likeApp } from "./APIs/likeApi.js"
import cors from 'cors'

const app=exp()
async function  connectDB(){
    try{
        await connect("mongodb://localhost:27017/SocialMediaPlatform")
        console.log("DB connected sucessfully")
        
        // start server
        app.listen(3000,()=>console.log("server on port 3000..."))
    }catch (err){
        console.log("Error in connection:",err)
    }
}
connectDB()

app.use(exp.json())
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:5174',
    credentials: true
}))
app.use("/auth",commonApp)
app.use("/posts",postApp)
app.use("/likes",likeApp)