const express=require('express')
const {registerUser,userLogin, userProfile}=require('../controller/userController')
const userAuth=require('../middleware/auth')

const router=express.Router();

router.get('/',(req,res)=>{
    res.send("home page")
});

router.post('/register',registerUser);
router.post('/login',userLogin);
router.get('/profile',userAuth, userProfile);


module.exports=router