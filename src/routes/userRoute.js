const express=require('express')
const {registerUser,userLogin}=require('../controller/userController')

const router=express.Router();

router.get('/',(req,res)=>{
    res.send("home page")
});

router.post('/register',registerUser);
router.post('/login',userLogin);


module.exports=router