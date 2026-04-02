
const mongoose=require('mongoose');


const connectDB= async ()=>{

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("database connnected");
    } catch (error) {
       console.log(error); 
    }

}

module.exports=connectDB;