const bcrypt=require('bcrypt')
const User=require('../model/userModel');
const jwt=require('jsonwebtoken');


// const registerUser=async (req,res)=>{
//     try {
//         const user=new   User(req.body);
//         await user.save();
//     } catch (error) {
//         if(error.code===11000)
//         {
//             console.log("user already exists")
//         }
//         else{
//             res.status(500).send(error.message);
//         }
//     }
// }

const registerUser=async (req,res)=>{
    try {
       const {name, email,password}=req.body;

    const existingUser=await User.findOne({email});
    if(existingUser){
        return res.status(400).json({message:"User already exist"});
    }

    const hashedPassword=await bcrypt.hash(password,10);

    const user=await User.create({name,email,password:hashedPassword});

    res.status(201).json({
        message:"User created successfully",
        name:  user.name,
        email:user.email
    }); 
    } catch (error) {
        res.status(500).json({message:error.message})
    }

}

const userLogin= async (req,res)=>{
    try {
        const {email,password}=req.body;
        const user= await User.findOne({email})

        if(!user){
          return  res.json({message:"Invalid email or password"});
        }
        const isMatch=await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.json({message:"Invalid email or password"})
        }

        const token =await jwt.sign({_id: user._id},"Sachin@786");

        res.cookie('token',token);

        res.json({message:"Successful",
            name:user.name,
            email:user.email
        })

    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

const userProfile= async (req,res)=>{

    try {
       const user=req.user;

       res.send(user);

    res.send(user);
    } catch (error) {

        res.status(400).send("Error" + error.message);
        
    }


}

module.exports={registerUser,userLogin, userProfile};