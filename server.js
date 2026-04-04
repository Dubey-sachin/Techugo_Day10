require('dotenv').config();

const express=require('express');
const connectDB=require('./src/config/db.js')
const cookieParser = require('cookie-parser')
const router=require('./src/routes/userRoute.js')
const app=express();

app.use(express.json());
app.use(cookieParser())
app.use('/user',router);

connectDB()

app.listen(process.env.PORT,()=>{
    console.log("server is running on http://localhost/30");
})