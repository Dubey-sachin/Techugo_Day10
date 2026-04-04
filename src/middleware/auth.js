const jwt =require("jsonwebtoken");
const User=require('../model/userModel');


const userAuth= async (req,res,next)=>{

    try {
        const {token}=req.cookies;
        if(!token)
        {
            throw new Error("Token is not valid!!!!!!")
        }

        const decodedM=await jwt.verify(token,"Sachin@786");

        const { _id}=decodedM;

        const user=await User.findById(_id);
        if(!user){
            throw new Error("user not found");
        }

        req.user=user;

        next();

    } catch (error) {
        console.log(error)
    }

}

module.exports={userAuth}